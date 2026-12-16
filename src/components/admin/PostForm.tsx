"use client";
// The post editor: used for both "new post" and "edit post".
// Images upload straight from the browser to the Supabase "blog-images" bucket
// (so large files don't pass through a server action). The bucket's security
// rules only allow admins to upload.
import { useMemo, useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { savePost, type SavePostInput } from "@/app/admin/actions";
import { Markdown } from "@/components/Markdown";
import {
  hintClass,
  inputClass,
  labelClass,
  primaryBtn,
  secondaryBtn,
} from "@/components/admin/ui";
import { CopyButton } from "@/components/admin/CopyButton";
import { SeoPanel } from "@/components/admin/SeoPanel";
import { SerpPreview } from "@/components/admin/SerpPreview";
import { parseArticlePaste, type PasteFieldKey, type PasteResult } from "@/lib/article-paste";
import { scorePost } from "@/lib/seo/score";
import { slugify } from "@/lib/slug";
import { createClient } from "@/lib/supabase/client";

export type PostFormInitial = Omit<SavePostInput, "id"> & { id?: string };

const FIELD_NAMES: Record<PasteFieldKey, string> = {
  title: "Title",
  seoTitle: "SEO title",
  seoDescription: "Meta description",
  slug: "URL slug",
  focusKeyword: "Focus keyword",
  excerpt: "Excerpt",
  categoryName: "Category",
  tags: "Tags",
  coverImageAlt: "Banner alt text",
  content: "Article body",
};

const MAX_IMAGE_BYTES = 5 * 1024 * 1024;
// SVG is deliberately excluded: SVG files can carry scripts.
const IMAGE_TYPES: Record<string, string> = {
  "image/png": "png",
  "image/jpeg": "jpg",
  "image/webp": "webp",
  "image/gif": "gif",
};

function Meter({ value, min, max, label }: { value: number; min: number; max: number; label: string }) {
  const tone = value === 0 ? "text-muted" : value >= min && value <= max ? "text-sage" : "text-foreground";
  return (
    <p className={`mt-1 text-xs ${tone}`}>
      {value} characters. {label}
    </p>
  );
}

export function PostForm({
  initial,
  categoryNames,
  tagNames,
  authors = [],
}: {
  initial: PostFormInitial;
  authors?: { id: string; name: string; role: string }[];
  categoryNames: string[];
  tagNames: string[];
}) {
  const router = useRouter();
  const [form, setForm] = useState<PostFormInitial>(initial);
  // Auto-fill the slug from the title until the author edits the slug by hand.
  const [slugTouched, setSlugTouched] = useState(Boolean(initial.id));
  const [preview, setPreview] = useState(false);
  const [message, setMessage] = useState<
    { kind: "ok" | "error"; text: string } | null
  >(null);
  const [uploading, setUploading] = useState(false);
  const [saving, startSaving] = useTransition();
  const contentRef = useRef<HTMLTextAreaElement>(null);
  const [pasteText, setPasteText] = useState("");
  const [pasteResult, setPasteResult] = useState<
    (PasteResult & { notes: string[] }) | null
  >(null);

  const origin = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com").replace(/\/+$/, "");
  const seo = useMemo(
    () => scorePost({ ...form, siteHost: origin.replace(/^https?:\/\//, "") }),
    [form, origin],
  );

  function set<K extends keyof PostFormInitial>(key: K, value: PostFormInitial[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  // Reads a whole pasted article and fills the matching fields. Nothing is saved
  // until the author presses Save draft or Publish.
  function applyPaste() {
    const result = parseArticlePaste(pasteText);
    const notes: string[] = [];
    const f = { ...result.fields };

    if (f.categoryName) {
      const match = categoryNames.find((n) => n.toLowerCase() === f.categoryName!.toLowerCase());
      if (match) f.categoryName = match;
      else notes.push(`Category “${f.categoryName}” does not exist yet. Saving would create it. Pick an existing one if that is not what you want.`);
    }
    if (f.tags) {
      const known = new Map(tagNames.map((n) => [n.toLowerCase(), n]));
      const out: string[] = [];
      const fresh: string[] = [];
      for (const t of f.tags.split(",").map((x) => x.trim()).filter(Boolean)) {
        const hit = known.get(t.toLowerCase());
        if (hit) out.push(hit);
        else {
          out.push(t);
          fresh.push(t);
        }
      }
      f.tags = out.join(", ");
      if (fresh.length) notes.push(`New tags that will be created: ${fresh.join(", ")}.`);
    }

    const keys = Object.keys(f) as PasteFieldKey[];
    if (keys.length === 0) {
      setPasteResult({ ...result, notes });
      return;
    }
    const hasWork = form.content.trim().length > 200 || (form.title.trim() && Boolean(form.id));
    if (hasWork && !window.confirm("This replaces the fields found in your paste, including the article body. Continue?")) {
      return;
    }
    setForm((prev) => ({ ...prev, ...f }));
    if (f.slug) setSlugTouched(true);
    setPreview(false);
    setMessage(null);
    setPasteResult({ ...result, notes });
  }

  function onTitleChange(title: string) {
    setForm((prev) => ({
      ...prev,
      title,
      slug: slugTouched ? prev.slug : slugify(title),
    }));
  }

  async function uploadImage(file: File): Promise<string | null> {
    const ext = IMAGE_TYPES[file.type];
    if (!ext) {
      setMessage({ kind: "error", text: "Use a PNG, JPG, WebP or GIF image." });
      return null;
    }
    if (file.size > MAX_IMAGE_BYTES) {
      setMessage({ kind: "error", text: "Image is too large (max 5 MB)." });
      return null;
    }

    setUploading(true);
    setMessage(null);
    const supabase = createClient();
    const now = new Date();
    const month = String(now.getUTCMonth() + 1).padStart(2, "0");
    const path = `${now.getUTCFullYear()}/${month}/${crypto.randomUUID()}.${ext}`;

    const { error } = await supabase.storage
      .from("blog-images")
      .upload(path, file, { contentType: file.type, cacheControl: "31536000" });
    setUploading(false);

    if (error) {
      setMessage({ kind: "error", text: `Upload failed: ${error.message}` });
      return null;
    }
    return supabase.storage.from("blog-images").getPublicUrl(path).data.publicUrl;
  }

  async function onCoverFile(file: File | undefined) {
    if (!file) return;
    const url = await uploadImage(file);
    if (url) set("coverImageUrl", url);
  }

  async function onInlineImage(file: File | undefined) {
    if (!file) return;
    const url = await uploadImage(file);
    if (!url) return;

    const alt = file.name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ");
    const snippet = `![${alt}](${url})`;
    const el = contentRef.current;
    const start = el?.selectionStart ?? form.content.length;
    const end = el?.selectionEnd ?? form.content.length;
    set("content", form.content.slice(0, start) + snippet + form.content.slice(end));
  }

  function submit(status: "draft" | "published") {
    setMessage(null);
    if (
      status === "published" &&
      seo.score < 70 &&
      !window.confirm(`SEO score is ${seo.score}/100 (${seo.grade}). Publish anyway?`)
    ) {
      return;
    }
    startSaving(async () => {
      const result = await savePost({ ...form, status });
      if (result.error) {
        setMessage({ kind: "error", text: result.error });
        return;
      }
      setForm((prev) => ({ ...prev, status, id: result.id }));
      setMessage({
        kind: "ok",
        text: status === "published" ? "Published." : "Saved as draft.",
      });
      // A brand-new post moves to its edit URL so the next save updates it.
      if (!initial.id && result.id) router.replace(`/admin/posts/${result.id}`);
    });
  }

  const busy = saving || uploading;
  const isPublished = form.status === "published";

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        submit(isPublished ? "published" : "draft");
      }}
      className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_23rem]"
    >
      <div className="min-w-0 space-y-6">
      <details
        open={!initial.id}
        className="rounded-2xl border border-line bg-mist p-4"
      >
        <summary className="cursor-pointer text-sm font-semibold">
          Paste a full article
          <span className="ml-2 font-normal text-muted">fills the title, meta description, slug and body for you</span>
        </summary>
        <div className="mt-3 space-y-3">
          <textarea
            id="pasteArticle"
            aria-label="Paste the full article here"
            value={pasteText}
            onChange={(e) => setPasteText(e.target.value)}
            rows={8}
            className={`${inputClass} font-mono leading-relaxed`}
            placeholder={"Title: …\nMeta description: …\nSlug: …\nFocus keyword: …\n---\nArticle text in Markdown…"}
          />
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={applyPaste}
              disabled={!pasteText.trim()}
              className={primaryBtn}
            >
              Fill the form
            </button>
            {pasteText && (
              <button
                type="button"
                onClick={() => {
                  setPasteText("");
                  setPasteResult(null);
                }}
                className="text-sm text-muted hover:text-foreground"
              >
                Clear
              </button>
            )}
            <p className={`${hintClass} m-0`}>
              Labels such as “Title:”, “Meta description:” and “Slug:” are recognised. A first # heading becomes the title. Author and reviewer lines are ignored.
            </p>
          </div>

          {pasteResult && (
            <div className="space-y-3 rounded-xl border border-line bg-surface p-3 text-sm" role="status">
              {pasteResult.detected.length > 0 ? (
                <ul className="grid gap-x-6 gap-y-1 sm:grid-cols-2">
                  {pasteResult.detected.map((d) => (
                    <li key={d.field} className="flex gap-2">
                      <span className="text-sage" aria-hidden="true">✓</span>
                      <span>
                        {FIELD_NAMES[d.field]}
                        <span className="text-muted">
                          {" "}
                          {d.field === "content" ? "(the rest of the text)" : d.source === "label" ? "(from its label)" : `(${d.source})`}
                        </span>
                      </span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-emergency">Nothing could be recognised. Add a “Title:” line and a blank line before the article.</p>
              )}
              {[...pasteResult.notes, ...pasteResult.warnings].length > 0 && (
                <ul className="list-disc space-y-1 pl-5 text-foreground/85">
                  {[...pasteResult.notes, ...pasteResult.warnings].map((w) => (
                    <li key={w}>{w}</li>
                  ))}
                </ul>
              )}
              {pasteResult.imagePrompts.length > 0 && (
                <div>
                  <p className="font-medium">Image prompts found (not saved with the post)</p>
                  <ul className="mt-1 space-y-2">
                    {pasteResult.imagePrompts.map((p, idx) => (
                      <li key={`${p.id}-${idx}`} className="rounded-xl bg-sunken p-2.5">
                        <p className="text-xs font-medium uppercase tracking-wide text-muted">{p.id}</p>
                        <p className="mt-0.5">{p.prompt}</p>
                        <p className="mt-1 text-xs"><CopyButton text={p.prompt} label="Copy prompt" /></p>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              <p className={hintClass}>Review each field below, then press Save draft. Nothing is saved yet.</p>
            </div>
          )}
        </div>
      </details>

      <div>
        <label htmlFor="title" className={labelClass}>
          Title
        </label>
        <input
          id="title"
          value={form.title}
          onChange={(e) => onTitleChange(e.target.value)}
          maxLength={200}
          required
          className={`${inputClass} text-lg`}
        />
      </div>

      <div>
        <label htmlFor="focusKeyword" className={labelClass}>
          Focus keyword
        </label>
        <input
          id="focusKeyword"
          value={form.focusKeyword}
          onChange={(e) => set("focusKeyword", e.target.value)}
          maxLength={100}
          className={inputClass}
          placeholder="e.g. how often to vaccinate a dog"
        />
        <p className={hintClass}>
          The one phrase this article should rank for. Think about what a worried owner would type into Google.
        </p>
      </div>

      <div>
        <label htmlFor="slug" className={labelClass}>
          URL slug
        </label>
        <input
          id="slug"
          value={form.slug}
          onChange={(e) => {
            setSlugTouched(true);
            set("slug", e.target.value);
          }}
          required
          className={inputClass}
        />
        <p className={hintClass}>
          The post lives at /blog/{form.slug || "your-slug"}. Changing the slug
          of a published post breaks links to its old address.
        </p>
      </div>

      <div>
        <div className="mb-1 flex items-center justify-between">
          <label htmlFor="content" className="text-sm font-medium">
            Content (Markdown) <span className="font-normal text-muted">· {seo.stats.words} words</span>
          </label>
          <div className="flex items-center gap-3 text-sm">
            <label className="cursor-pointer text-muted hover:text-foreground">
              Insert image
              <input
                type="file"
                accept="image/png,image/jpeg,image/webp,image/gif"
                className="sr-only"
                onChange={(e) => {
                  void onInlineImage(e.target.files?.[0]);
                  e.target.value = "";
                }}
              />
            </label>
            <button
              type="button"
              onClick={() => setPreview((p) => !p)}
              className="text-muted hover:text-foreground"
            >
              {preview ? "Edit" : "Preview"}
            </button>
          </div>
        </div>
        {preview ? (
          <div className="min-h-[24rem] rounded-xl border border-line p-4">
            {form.content.trim() ? (
              <Markdown>{form.content}</Markdown>
            ) : (
              <p className="text-muted">Nothing to preview yet.</p>
            )}
          </div>
        ) : (
          <textarea
            id="content"
            ref={contentRef}
            value={form.content}
            onChange={(e) => set("content", e.target.value)}
            rows={22}
            className={`${inputClass} font-mono leading-relaxed`}
            placeholder={"# Heading\n\nWrite your post in Markdown…"}
          />
        )}
      </div>

      <div>
        <label htmlFor="excerpt" className={labelClass}>
          Excerpt
        </label>
        <textarea
          id="excerpt"
          value={form.excerpt}
          onChange={(e) => set("excerpt", e.target.value)}
          rows={2}
          maxLength={500}
          className={inputClass}
        />
        <p className={hintClass}>Shown on the home page and in post lists.</p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="category" className={labelClass}>
            Category
          </label>
          <input
            id="category"
            list="category-options"
            value={form.categoryName}
            onChange={(e) => set("categoryName", e.target.value)}
            className={inputClass}
            placeholder="Pick one or type a new one"
          />
          <datalist id="category-options">
            {categoryNames.map((name) => (
              <option key={name} value={name} />
            ))}
          </datalist>
        </div>
        <div>
          <label htmlFor="tags" className={labelClass}>
            Tags
          </label>
          <input
            id="tags"
            value={form.tags}
            onChange={(e) => set("tags", e.target.value)}
            className={inputClass}
            placeholder="comma, separated, tags"
          />
          {tagNames.length > 0 && (
            <p className={hintClass}>Existing: {tagNames.join(", ")}</p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="cover" className={labelClass}>
          Banner and thumbnail image
        </label>
        <p className={`${hintClass} mb-2`}>
          One image does both jobs: the wide banner at the top of the article and the thumbnail on cards. Use 1600 ×
          900 px (16:9) with the subject in the middle. Leave it empty and an automatic banner is generated, so no guide
          is ever published without one.
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <input
            id="cover"
            value={form.coverImageUrl}
            onChange={(e) => set("coverImageUrl", e.target.value)}
            className={`${inputClass} flex-1`}
            placeholder="https://… or upload"
          />
          <label className={`${secondaryBtn} cursor-pointer`}>
            Upload
            <input
              type="file"
              accept="image/png,image/jpeg,image/webp,image/gif"
              className="sr-only"
              onChange={(e) => {
                void onCoverFile(e.target.files?.[0]);
                e.target.value = "";
              }}
            />
          </label>
        </div>
        <label htmlFor="coverAlt" className={`${labelClass} mt-3`}>
          Banner image alt text
        </label>
        <input
          id="coverAlt"
          value={form.coverImageAlt}
          onChange={(e) => set("coverImageAlt", e.target.value)}
          maxLength={200}
          className={inputClass}
          placeholder="Describe the picture in one sentence"
        />
        <div className="mt-3 grid gap-3 sm:grid-cols-[2fr_1fr]">
          <div>
            <p className={hintClass}>Article banner</p>
            <div className="mt-1 aspect-[21/9] overflow-hidden rounded-2xl border border-line bg-mist">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={form.coverImageUrl || (form.slug ? `/covers/${form.slug}` : "")}
                alt=""
                className="h-full w-full object-cover"
              />
            </div>
          </div>
          <div>
            <p className={hintClass}>Card thumbnail</p>
            <div className="mt-1 aspect-[16/9] overflow-hidden rounded-xl border border-line bg-mist">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={form.coverImageUrl || (form.slug ? `/covers/${form.slug}` : "")}
                alt=""
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      <fieldset className="space-y-4 rounded-xl border border-line p-4">
        <legend className="px-1 text-sm font-medium">Search engine (SEO)</legend>
        <SerpPreview
          title={form.seoTitle || form.title}
          description={form.seoDescription || form.excerpt}
          slug={form.slug}
          origin={origin}
        />
        <div>
          <label htmlFor="seoTitle" className={labelClass}>
            SEO title
          </label>
          <input
            id="seoTitle"
            value={form.seoTitle}
            onChange={(e) => set("seoTitle", e.target.value)}
            maxLength={120}
            className={inputClass}
            placeholder="Defaults to the post title"
          />
          <Meter value={(form.seoTitle || form.title).length} min={30} max={60} label="Best: 30 to 60. Google cuts off longer titles." />
        </div>
        <div>
          <label htmlFor="seoDescription" className={labelClass}>
            Meta description
          </label>
          <textarea
            id="seoDescription"
            value={form.seoDescription}
            onChange={(e) => set("seoDescription", e.target.value)}
            rows={3}
            maxLength={320}
            className={inputClass}
            placeholder="Defaults to the excerpt"
          />
          <Meter value={(form.seoDescription || form.excerpt).length} min={120} max={160} label="Best: 120 to 160. Google may rewrite it to match the search." />
        </div>
      </fieldset>

      <fieldset className="space-y-4 rounded-xl border border-line p-4">
        <legend className="px-1 text-sm font-medium">Trust (health content)</legend>
        <div>
          <label htmlFor="reviewedBy" className={labelClass}>
            Reviewed by
          </label>
          <input
            id="reviewedBy"
            value={form.reviewedBy}
            onChange={(e) => set("reviewedBy", e.target.value)}
            maxLength={200}
            className={inputClass}
            placeholder="e.g. Dr Jane Doe, DVM"
          />
          <p className={hintClass}>
            Only fill this in if a licensed veterinarian has really reviewed the article. It is shown to readers and in structured data.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="bylineId" className={labelClass}>Author</label>
            <select id="bylineId" value={form.bylineId} onChange={(e) => set("bylineId", e.target.value)} className={inputClass}>
              <option value="">No author shown</option>
              {authors.filter((a) => a.role !== "vet_reviewer").map((a) => <option key={a.id} value={a.id}>{a.name}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="reviewerId" className={labelClass}>Veterinary reviewer profile</label>
            <select id="reviewerId" value={form.reviewerId} onChange={(e) => set("reviewerId", e.target.value)} className={inputClass}>
              <option value="">None</option>
              {authors.filter((a) => a.role === "vet_reviewer").map((a) => <option key={a.id} value={a.id}>{a.name}</option>)}
            </select>
          </div>
          <p className={`${hintClass} sm:col-span-2`}>Manage people under Authors in the sidebar.</p>
        </div>
      </fieldset>

      {message && (
        <p
          role={message.kind === "error" ? "alert" : "status"}
          className={
            message.kind === "error" ? "text-sm text-emergency" : "text-sm text-sage"
          }
        >
          {message.text}
        </p>
      )}

      <div className="flex flex-wrap items-center gap-3 border-t border-line pt-5">
        {isPublished ? (
          <>
            <button type="submit" disabled={busy} className={primaryBtn}>
              {saving ? "Saving…" : "Save changes"}
            </button>
            <button
              type="button"
              disabled={busy}
              onClick={() => submit("draft")}
              className={secondaryBtn}
            >
              Unpublish
            </button>
          </>
        ) : (
          <>
            <button
              type="button"
              disabled={busy}
              onClick={() => submit("published")}
              className={primaryBtn}
            >
              {saving ? "Saving…" : "Publish"}
            </button>
            <button type="submit" disabled={busy} className={secondaryBtn}>
              Save draft
            </button>
          </>
        )}
        {uploading && <span className="text-sm text-muted">Uploading image…</span>}
        {form.id && isPublished && form.slug && (
          <a
            href={`/blog/${form.slug}`}
            target="_blank"
            rel="noreferrer"
            className="ml-auto text-sm text-muted hover:underline"
          >
            View post ↗
          </a>
        )}
      </div>
      </div>

      <aside className="lg:sticky lg:top-4 lg:max-h-[calc(100vh-2rem)] lg:self-start lg:overflow-y-auto">
        <SeoPanel result={seo} />
      </aside>
    </form>
  );
}
