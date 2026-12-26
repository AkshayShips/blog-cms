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
import { looksLikeArticlePaste, parseArticlePaste, type PasteFieldKey, type PasteResult } from "@/lib/article-paste";
import { composeCover } from "@/lib/cover-compose";
import {
  imageMarkdown,
  parseImageSlots,
  parseMarkdownImages,
  replaceSlot,
  setImageAlt,
  slotPositions,
  slotsForPreview,
  updateSlot,
} from "@/lib/image-slots";
import { SITE_NAME } from "@/lib/site";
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

// An alt text box that keeps what you type (including trailing spaces) and reports each change.
function AltField({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  const [v, setV] = useState(value);
  return (
    <label className="block text-sm">
      <span className="font-medium">{label}</span>
      <input
        value={v}
        maxLength={200}
        onChange={(e) => {
          setV(e.target.value);
          onChange(e.target.value);
        }}
        className={`${inputClass} mt-1`}
        placeholder="Describe the picture in one sentence"
      />
      {v.trim() === "" && <span className="mt-1 block text-xs text-emergency">Alt text is empty. Add a short description.</span>}
    </label>
  );
}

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
  const [pasteVersion, setPasteVersion] = useState(0);
  const [coverOverlay, setCoverOverlay] = useState(true);
  const [pasteResult, setPasteResult] = useState<
    (PasteResult & { notes: string[] }) | null
  >(null);

  const origin = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com").replace(/\/+$/, "");
  const seo = useMemo(
    () => scorePost({ ...form, siteHost: origin.replace(/^https?:\/\//, "") }),
    [form, origin],
  );

  const slots = useMemo(() => parseImageSlots(form.content), [form.content]);
  const positions = useMemo(() => slotPositions(form.content), [form.content]);
  const placed = useMemo(() => parseMarkdownImages(form.content), [form.content]);

  function set<K extends keyof PostFormInitial>(key: K, value: PostFormInitial[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  // Reads a whole pasted article and fills the matching fields. Nothing is saved
  // until the author presses Save draft or Publish.
  function applyPaste(pasted: string) {
    const result = parseArticlePaste(pasted);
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
    setPasteVersion((v) => v + 1);
    if (f.slug) setSlugTouched(true);
    setPreview(false);
    setMessage(null);
    setPasteResult({ ...result, notes });
  }

  // Pasting a whole article file into the body fills every field and keeps the picture slots.
  function onBodyPaste(e: React.ClipboardEvent<HTMLTextAreaElement>) {
    const text = e.clipboardData.getData("text");
    if (!looksLikeArticlePaste(text)) return;
    e.preventDefault();
    applyPaste(text);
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

  // The cover gets the article title and a small white watermark drawn on it (when the box is ticked).
  async function prepareCover(file: File): Promise<File | null> {
    if (!coverOverlay) return file;
    if (!form.title.trim()) {
      setMessage({ kind: "error", text: "Fill in the title first, so it can be added to the cover." });
      return null;
    }
    try {
      return await composeCover(file, form.title, SITE_NAME);
    } catch (err) {
      setMessage({ kind: "error", text: err instanceof Error ? err.message : "Could not add the title to the cover." });
      return null;
    }
  }

  async function onCoverFile(file: File | undefined) {
    if (!file) return;
    const ready = await prepareCover(file);
    if (!ready) return;
    const url = await uploadImage(ready);
    if (url) set("coverImageUrl", url);
  }

  // Fills one picture slot from the Pictures box: the cover goes to the banner, other pictures replace their slot in the text.
  async function onSlotFile(slot: { id: string; alt: string; caption: string }, file: File | undefined) {
    if (!file) return;
    if (slot.id === "cover") {
      const ready = await prepareCover(file);
      if (!ready) return;
      const url = await uploadImage(ready);
      if (!url) return;
      setForm((prev) => ({
        ...prev,
        coverImageUrl: url,
        coverImageAlt: prev.coverImageAlt || slot.alt,
        content: replaceSlot(prev.content, "cover", ""),
      }));
      return;
    }
    const url = await uploadImage(file);
    if (!url) return;
    setForm((prev) => ({ ...prev, content: replaceSlot(prev.content, slot.id, imageMarkdown(slot.alt, url, slot.caption)) }));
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
      slots.length > 0 &&
      !window.confirm(`${slots.length} picture${slots.length === 1 ? " is" : "s are"} still empty. Publish without ${slots.length === 1 ? "it" : "them"}?`)
    ) {
      return;
    }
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
      {pasteResult && (
        <div className="space-y-3 rounded-2xl border border-line bg-mist p-4 text-sm" role="status">
          {pasteResult.detected.length > 0 ? (
            <>
              <p className="font-semibold">Article read. These fields were filled for you:</p>
              <ul className="grid gap-x-6 gap-y-1 sm:grid-cols-2">
                {pasteResult.detected.map((d) => (
                  <li key={d.field} className="flex gap-2">
                    <span className="text-sage" aria-hidden="true">✓</span>
                    <span>{FIELD_NAMES[d.field]}</span>
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <p className="text-emergency">Nothing could be recognised. Paste the whole article file, starting with the “Title:” line.</p>
          )}
          {[...pasteResult.notes, ...pasteResult.warnings].length > 0 && (
            <ul className="list-disc space-y-1 pl-5 text-foreground/85">
              {[...pasteResult.notes, ...pasteResult.warnings].map((w) => (
                <li key={w}>{w}</li>
              ))}
            </ul>
          )}
          {pasteResult.imagePrompts.length > 0 && (
            <p>
              <strong>{pasteResult.imagePrompts.length} pictures to add.</strong> Their prompts are in the Pictures box
              below the article text: copy a prompt, make the image, upload it there.
            </p>
          )}
          <p className={hintClass}>Check each field, then press Save draft. Nothing is saved yet.</p>
          <button type="button" onClick={() => setPasteResult(null)} className="text-sm text-muted hover:text-foreground">
            Dismiss
          </button>
        </div>
      )}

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
              <Markdown>{slotsForPreview(form.content)}</Markdown>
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
            onPaste={onBodyPaste}
            rows={22}
            className={`${inputClass} font-mono leading-relaxed`}
            placeholder={"Paste the whole article file here. The title, slug, category, tags, focus keyword, meta description, excerpt, cover alt text and picture prompts fill themselves.\n\nOr write in Markdown…"}
          />
        )}
      </div>

      {(slots.length > 0 || placed.length > 0) && (
        <section className="space-y-4" aria-labelledby="pictures-heading">
          <div>
            <h2 id="pictures-heading" className="text-sm font-semibold">
              Pictures
              {slots.length > 0 && <span className="ml-2 font-normal text-muted">{slots.length} still to add</span>}
            </h2>
            <p className={hintClass}>
              For each empty slot: copy the prompt, make the image, then upload it here. It goes into the article where the slot is. Every picture needs alt text.
            </p>
          </div>
          {slots.map((slot) => (
            <div key={`${slot.id}-${pasteVersion}`} className="space-y-3 rounded-2xl border-2 border-amber bg-sun-soft p-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="text-sm font-semibold">
                  {slot.id === "cover" ? "Cover banner and thumbnail" : `Picture “${slot.id}”`}
                  <span className="ml-2 font-normal text-muted">
                    {slot.id === "cover"
                      ? "top of the article"
                      : positions[slot.id]
                        ? `after “${positions[slot.id]}”`
                        : "near the top"}
                  </span>
                </p>
                {slot.file && <p className="text-xs text-muted">Save as {slot.file}</p>}
              </div>
              <div className="rounded-xl bg-surface p-3 text-sm leading-relaxed">
                <p className="mb-1 text-xs font-medium uppercase tracking-wide text-muted">Image prompt</p>
                <p>{slot.prompt || "No prompt was given for this picture."}</p>
                {slot.prompt && (
                  <p className="mt-2 text-sm">
                    <CopyButton text={slot.prompt} label="Copy prompt" />
                  </p>
                )}
              </div>
              <AltField
                label="Alt text"
                value={slot.alt}
                onChange={(v) => {
                  setForm((prev) => ({
                    ...prev,
                    content: updateSlot(prev.content, slot.id, { alt: v }),
                    coverImageAlt: slot.id === "cover" ? v : prev.coverImageAlt,
                  }));
                }}
              />
              {slot.id === "cover" && (
                <label className="flex items-start gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={coverOverlay}
                    onChange={(e) => setCoverOverlay(e.target.checked)}
                    className="mt-1"
                  />
                  <span>
                    Add the article title and a small white “{SITE_NAME}” watermark (bottom right) when I upload.
                    <span className="block text-xs text-muted">Untick if the picture already has them.</span>
                  </span>
                </label>
              )}
              <label className={`${secondaryBtn} inline-block cursor-pointer`}>
                {uploading ? "Uploading…" : "Upload this picture"}
                <input
                  type="file"
                  accept="image/png,image/jpeg,image/webp,image/gif"
                  className="sr-only"
                  disabled={uploading}
                  onChange={(e) => {
                    void onSlotFile(slot, e.target.files?.[0]);
                    e.target.value = "";
                  }}
                />
              </label>
            </div>
          ))}
          {placed.length > 0 && (
            <ul className="space-y-3">
              {placed.map((img, i) => (
                <li key={`${img.url}-${i}-${pasteVersion}`} className="flex gap-3 rounded-2xl border border-line p-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={img.url} alt="" className="h-16 w-28 shrink-0 rounded-lg border border-line object-cover" />
                  <div className="min-w-0 flex-1">
                    <AltField
                      label={`Picture ${i + 1} alt text`}
                      value={img.alt}
                      onChange={(v) => setForm((prev) => ({ ...prev, content: setImageAlt(prev.content, i, v) }))}
                    />
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      )}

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
        <label className="mt-3 flex items-start gap-2 text-sm">
          <input
            type="checkbox"
            checked={coverOverlay}
            onChange={(e) => setCoverOverlay(e.target.checked)}
            className="mt-1"
          />
          <span>
            Add the article title and a small white “{SITE_NAME}” watermark (bottom right) to a cover I upload.
            <span className="block text-xs text-muted">Untick if the picture already has them.</span>
          </span>
        </label>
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
                className={`h-full w-full object-cover ${form.coverImageUrl ? "object-bottom" : ""}`}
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
                className={`h-full w-full object-cover ${form.coverImageUrl ? "object-bottom" : ""}`}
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
