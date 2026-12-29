// Keeps the Media page in step with the pictures used in published articles.
// The editor uploads into the "blog-images" bucket; this records those that a
// published article really uses (cover or in the text). Their media.path is
// "blog-images/<file>". Records are added and removed here; files never are.
// Pictures uploaded on the Media page ("media" bucket) are left alone.
import type { SupabaseClient } from "@supabase/supabase-js";
import { parseMarkdownImages, stripImageSlots } from "./image-slots";

const BUCKET = "blog-images";

type Post = { title: string; content: string; cover_image_url: string | null; cover_image_alt: string | null };
export type UsedImage = { url: string; alt: string; posts: string[] };

/** Every picture used by these posts, keyed by address (without the #size suffix). */
export function imagesInPosts(posts: Post[]): Map<string, UsedImage> {
  const out = new Map<string, UsedImage>();
  for (const post of posts) {
    const found = [
      { url: post.cover_image_url ?? "", alt: post.cover_image_alt ?? "" },
      ...parseMarkdownImages(post.content),
      // Pictures inside centred or right-aligned paragraphs are saved as HTML.
      ...[...stripImageSlots(post.content).matchAll(/<img\s[^>]*?src="([^"]+)"(?:[^>]*?alt="([^"]*)")?/gi)].map((m) => ({ url: m[1], alt: m[2] ?? "" })),
    ];
    for (const img of found) {
      const url = img.url.split("#")[0];
      if (!url) continue;
      const entry = out.get(url) ?? { url, alt: "", posts: [] };
      entry.alt ||= img.alt.trim().slice(0, 200);
      if (!entry.posts.includes(post.title)) entry.posts.push(post.title);
      out.set(url, entry);
    }
  }
  return out;
}

export async function publishedImages(supabase: SupabaseClient) {
  const { data, error } = await supabase
    .from("posts")
    .select("title, content, cover_image_url, cover_image_alt")
    .eq("status", "published");
  // Never treat a failed read as "nothing is published".
  if (error || !data) return null;
  return imagesInPosts(data);
}

export async function syncPublishedImages(supabase: SupabaseClient): Promise<void> {
  const used = await publishedImages(supabase);
  if (!used) return;
  const base = supabase.storage.from(BUCKET).getPublicUrl("").data.publicUrl.replace(/\/*$/, "/");
  const wanted = new Map(
    [...used.values()].filter((i) => i.url.startsWith(base)).map((i) => [`${BUCKET}/${i.url.slice(base.length)}`, i]),
  );

  const { data: rows, error } = await supabase.from("media").select("id, path, alt").like("path", `${BUCKET}/%`);
  if (error || !rows) return;

  const stale = rows.filter((r) => !wanted.has(r.path)).map((r) => r.id);
  if (stale.length) await supabase.from("media").delete().in("id", stale);

  const have = new Map(rows.map((r) => [r.path as string, r]));
  for (const [path, img] of wanted) {
    const row = have.get(path);
    if (row) {
      if (!row.alt && img.alt) await supabase.from("media").update({ alt: img.alt }).eq("id", row.id);
      continue;
    }
    const { data: info } = await supabase.storage.from(BUCKET).info(path.slice(BUCKET.length + 1));
    await supabase.from("media").upsert(
      { path, url: img.url, alt: img.alt || null, mime: info?.contentType ?? null, size_bytes: info?.size ?? null },
      { onConflict: "path", ignoreDuplicates: true },
    );
  }
}
