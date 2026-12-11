// All public read queries live here.
//
// Every function is wrapped in "use cache", so results are stored and the pages
// that use them are prerendered (fast, and good for SEO). They refresh on their
// own every few minutes (cacheLife "minutes"). The admin dashboard (next step)
// will also call revalidateTag("posts") after saving so changes appear at once.
//
// Errors are thrown rather than swallowed, so a failed query is never cached
// and a broken build fails loudly instead of shipping an empty blog.
import { cacheLife, cacheTag } from "next/cache";
import { createPublicClient } from "@/lib/supabase/public";
import type { Category, PostDetail, PostSummary, Tag } from "@/lib/types";

const SUMMARY_COLUMNS =
  "id, title, slug, excerpt, cover_image_url, published_at, categories(name, slug)";

export function isSupabaseConfigured(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
  );
}

/** Latest published posts, newest first. */
export async function getPublishedPosts(): Promise<PostSummary[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("posts");

  const { data, error } = await createPublicClient()
    .from("posts")
    .select(SUMMARY_COLUMNS)
    .eq("status", "published")
    .order("published_at", { ascending: false })
    .returns<PostSummary[]>();
  if (error) throw new Error(`getPublishedPosts: ${error.message}`);
  return data ?? [];
}

/** Slugs of every published post (used to prebuild post pages). */
export async function getPublishedSlugs(): Promise<string[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("posts");

  const { data, error } = await createPublicClient()
    .from("posts")
    .select("slug")
    .eq("status", "published")
    .returns<{ slug: string }[]>();
  if (error) throw new Error(`getPublishedSlugs: ${error.message}`);
  return (data ?? []).map((row) => row.slug);
}

/** One published post with its category and tags, or null if not found. */
export async function getPostBySlug(slug: string): Promise<PostDetail | null> {
  "use cache";
  cacheLife("minutes");
  cacheTag("posts", `post:${slug}`);

  const { data, error } = await createPublicClient()
    .from("posts")
    .select("*, categories(name, slug), post_tags(tags(name, slug)), byline:authors!posts_byline_id_fkey(name, credentials), reviewer:authors!posts_reviewer_id_fkey(name, credentials)")
    .eq("slug", slug)
    .eq("status", "published")
    .limit(1)
    .returns<PostDetail[]>();
  if (error) throw new Error(`getPostBySlug: ${error.message}`);
  return data?.[0] ?? null;
}

export async function getCategories(): Promise<Category[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("categories");

  const { data, error } = await createPublicClient()
    .from("categories")
    .select("id, name, slug, description")
    .order("name")
    .returns<Category[]>();
  if (error) throw new Error(`getCategories: ${error.message}`);
  return data ?? [];
}

export async function getCategoryBySlug(slug: string): Promise<Category | null> {
  "use cache";
  cacheLife("minutes");
  cacheTag("categories");

  const { data, error } = await createPublicClient()
    .from("categories")
    .select("id, name, slug, description")
    .eq("slug", slug)
    .limit(1)
    .returns<Category[]>();
  if (error) throw new Error(`getCategoryBySlug: ${error.message}`);
  return data?.[0] ?? null;
}

export async function getPostsByCategory(
  categoryId: string,
): Promise<PostSummary[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("posts");

  const { data, error } = await createPublicClient()
    .from("posts")
    .select(SUMMARY_COLUMNS)
    .eq("status", "published")
    .eq("category_id", categoryId)
    .order("published_at", { ascending: false })
    .returns<PostSummary[]>();
  if (error) throw new Error(`getPostsByCategory: ${error.message}`);
  return data ?? [];
}

export async function getTags(): Promise<Tag[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("tags");

  const { data, error } = await createPublicClient()
    .from("tags")
    .select("id, name, slug")
    .order("name")
    .returns<Tag[]>();
  if (error) throw new Error(`getTags: ${error.message}`);
  return data ?? [];
}

export async function getTagBySlug(slug: string): Promise<Tag | null> {
  "use cache";
  cacheLife("minutes");
  cacheTag("tags");

  const { data, error } = await createPublicClient()
    .from("tags")
    .select("id, name, slug")
    .eq("slug", slug)
    .limit(1)
    .returns<Tag[]>();
  if (error) throw new Error(`getTagBySlug: ${error.message}`);
  return data?.[0] ?? null;
}

export async function getPostsByTag(tagId: string): Promise<PostSummary[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("posts", "tags");

  // "!inner" keeps only posts that have this tag (an inner join on post_tags).
  const { data, error } = await createPublicClient()
    .from("posts")
    .select(`${SUMMARY_COLUMNS}, post_tags!inner(tag_id)`)
    .eq("status", "published")
    .eq("post_tags.tag_id", tagId)
    .order("published_at", { ascending: false })
    .returns<PostSummary[]>();
  if (error) throw new Error(`getPostsByTag: ${error.message}`);
  return data ?? [];
}

/** Slug + last-modified time of every published post (for the sitemap). */
export async function getSitemapPosts(): Promise<
  { slug: string; updated_at: string }[]
> {
  "use cache";
  cacheLife("minutes");
  cacheTag("posts");

  const { data, error } = await createPublicClient()
    .from("posts")
    .select("slug, updated_at")
    .eq("status", "published")
    .order("published_at", { ascending: false })
    .returns<{ slug: string; updated_at: string }[]>();
  if (error) throw new Error(`getSitemapPosts: ${error.message}`);
  return data ?? [];
}
