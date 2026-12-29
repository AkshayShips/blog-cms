import { deleteMedia, saveAlt } from "./actions";
import { CopyButton } from "@/components/admin/CopyButton";
import { Flash } from "@/components/admin/Flash";
import { MediaUploader } from "@/components/admin/MediaUploader";
import { inputClass, secondaryBtn } from "@/components/admin/ui";
import { publishedImages } from "@/lib/media-library";
import { createClient } from "@/lib/supabase/server";

export default async function MediaPage(props: PageProps<"/admin/media">) {
  const sp = await props.searchParams;
  const supabase = await createClient();
  const { data } = await supabase.from("media").select("*").order("created_at", { ascending: false });
  const used = await publishedImages(supabase);
  const missingAlt = (data ?? []).filter((m) => !m.alt).length;

  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-8">
      <h1 className="font-display text-3xl">Media</h1>
      <p className="mb-6 mt-1 text-sm text-muted">
        Pictures from your published articles appear here by themselves, along with anything you upload. Alt text saved
        here does not change the alt text inside an article.{missingAlt > 0 && ` ${missingAlt} still need alt text.`}
      </p>
      <Flash ok={typeof sp.ok === "string" ? sp.ok : undefined} error={typeof sp.error === "string" ? sp.error : undefined} />
      <MediaUploader />

      {(data ?? []).length === 0 ? (
        <p className="text-sm text-muted">No images yet.</p>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {(data ?? []).map((m) => (
            <li key={m.id} className="overflow-hidden rounded-2xl border border-line bg-surface">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={m.url} alt={m.alt ?? ""} className="aspect-[4/3] w-full bg-sunken object-cover" loading="lazy" />
              <div className="space-y-2 p-3 text-xs text-muted">
                <p>{m.width && m.height ? `${m.width}×${m.height} · ` : ""}{m.size_bytes ? `${Math.round(m.size_bytes / 1024)} KB` : ""}</p>
                {used?.has(m.url) && <p className="text-foreground">Used in: {used.get(m.url)!.posts.join(", ")}</p>}
                <form action={saveAlt} className="flex gap-2">
                  <input type="hidden" name="id" value={m.id} />
                  <input name="alt" defaultValue={m.alt ?? ""} placeholder="Alt text" aria-label="Alt text" className={inputClass} />
                  <button className={secondaryBtn}>Save</button>
                </form>
                <div className="flex items-center justify-between">
                  <CopyButton text={m.url} label="Copy URL" />
                  <CopyButton text={`![${m.alt ?? ""}](${m.url})`} label="Copy Markdown" />
                  {!used?.has(m.url) && (
                    <form action={deleteMedia}>
                      <input type="hidden" name="id" value={m.id} />
                      <button className="text-emergency hover:underline">Delete</button>
                    </form>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
