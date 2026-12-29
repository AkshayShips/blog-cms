"use server";
// Server actions for the admin dashboard. Every action starts with
// requireAdmin(), and the database's Row Level Security checks the same rule
// again, so a forged request from a non-admin is rejected twice.
import { updateTag } from "next/cache";
import { requireAdmin } from "@/lib/auth";
import { syncPublishedImages } from "@/lib/media-library";
import { pingIndexNow } from "@/lib/seo/indexnow";
import { slugify } from "@/lib/slug";

export type SavePostInput = {
  id?: string;
  title: string;
  slug: string;
  content: string;
  excerpt: string;
  coverImageUrl: string;
  seoTitle: string;
  seoDescription: string;
  focusKeyword: string;
  coverImageAlt: string;
  reviewedBy: string;
  bylineId: string;
  reviewerId: string;
  status: "draft" | "published";
  categoryName: string; // existing name, or a new one to create
  tags: string; // comma-separated names; new ones are created
};

export type SaveResult = { error?: string; id?: string };

const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function validate(input: SavePostInput): string | null {
  if (!input.title.trim()) return "Title is required.";
  if (input.title.length > 200) return "Title is too long (max 200 characters).";
  if (!SLUG_RE.test(input.slug))
    return "Slug can only use lowercase letters, numbers and single hyphens.";
  if (input.content.length > 200_000) return "Content is too long.";
  if (input.excerpt.length > 500) return "Excerpt is too long (max 500).";
  if (input.seoTitle.length > 120) return "SEO title is too long (max 120).";
  if (input.seoDescription.length > 320)
    return "SEO description is too long (max 320).";
  if (input.focusKeyword.length > 100) return "Focus keyword is too long (max 100).";
  if (input.coverImageAlt.length > 200) return "Cover image alt text is too long (max 200).";
  if (input.reviewedBy.length > 200) return "Reviewed by is too long (max 200).";
  if (input.status !== "draft" && input.status !== "published")
    return "Invalid status.";
  if (input.coverImageUrl.trim() && !input.coverImageUrl.trim().startsWith("/")) {
    try {
      const url = new URL(input.coverImageUrl.trim());
      if (url.protocol !== "https:" && url.protocol !== "http:")
        return "Cover image must be an http(s) URL.";
    } catch {
      return "Cover image must be a valid URL.";
    }
  }
  return null;
}

export async function savePost(input: SavePostInput): Promise<SaveResult> {
  let ctx: Awaited<ReturnType<typeof requireAdmin>>;
  try {
    ctx = await requireAdmin();
  } catch {
    return { error: "You are not signed in as an admin." };
  }
  const { supabase, user } = ctx;

  const invalid = validate(input);
  if (invalid) return { error: invalid };

  // --- Category: reuse by slug or create ---------------------------------
  let categoryId: string | null = null;
  const categoryName = input.categoryName.trim();
  if (categoryName) {
    const categorySlug = slugify(categoryName);
    if (!categorySlug) return { error: "Category name needs letters or numbers." };
    const { data: found, error: findError } = await supabase
      .from("categories")
      .select("id")
      .eq("slug", categorySlug)
      .limit(1);
    if (findError) return { error: `Category lookup failed: ${findError.message}` };
    if (found && found.length > 0) {
      categoryId = found[0].id;
    } else {
      const { data: created, error: createError } = await supabase
        .from("categories")
        .insert({ name: categoryName, slug: categorySlug })
        .select("id")
        .single();
      if (createError)
        return { error: `Could not create category: ${createError.message}` };
      categoryId = created.id;
    }
  }

  // --- Tags: parse, dedupe by slug, reuse or create ----------------------
  const wanted = new Map<string, string>(); // slug -> display name
  for (const raw of input.tags.split(",")) {
    const name = raw.trim().replace(/^#/, "");
    const tagSlug = slugify(name);
    if (name && tagSlug && !wanted.has(tagSlug)) wanted.set(tagSlug, name);
  }
  if (wanted.size > 15) return { error: "Use at most 15 tags." };

  const tagIds: string[] = [];
  if (wanted.size > 0) {
    const slugs = [...wanted.keys()];
    const { data: existing, error: tagFindError } = await supabase
      .from("tags")
      .select("id, slug")
      .in("slug", slugs);
    if (tagFindError) return { error: `Tag lookup failed: ${tagFindError.message}` };

    const have = new Set((existing ?? []).map((t) => t.slug));
    tagIds.push(...(existing ?? []).map((t) => t.id));

    const missing = slugs
      .filter((s) => !have.has(s))
      .map((s) => ({ slug: s, name: wanted.get(s)! }));
    if (missing.length > 0) {
      const { data: createdTags, error: tagCreateError } = await supabase
        .from("tags")
        .insert(missing)
        .select("id");
      if (tagCreateError)
        return { error: `Could not create tags: ${tagCreateError.message}` };
      tagIds.push(...(createdTags ?? []).map((t) => t.id));
    }
  }

  // --- Post: insert or update --------------------------------------------
  // published_at is set the first time a post is published and then kept, so
  // unpublishing and republishing doesn't change the post's date.
  let existingPublishedAt: string | null = null;
  if (input.id) {
    const { data: current, error: currentError } = await supabase
      .from("posts")
      .select("published_at")
      .eq("id", input.id)
      .single();
    if (currentError) return { error: "Post not found." };
    existingPublishedAt = current.published_at;
  }

  const row = {
    title: input.title.trim(),
    slug: input.slug,
    content: input.content,
    excerpt: input.excerpt.trim() || null,
    cover_image_url: input.coverImageUrl.trim() || null,
    seo_title: input.seoTitle.trim() || null,
    seo_description: input.seoDescription.trim() || null,
    focus_keyword: input.focusKeyword.trim() || null,
    cover_image_alt: input.coverImageAlt.trim() || null,
    reviewed_by: input.reviewedBy.trim() || null,
    byline_id: input.bylineId || null,
    reviewer_id: input.reviewerId || null,
    status: input.status,
    category_id: categoryId,
    published_at:
      input.status === "published"
        ? (existingPublishedAt ?? new Date().toISOString())
        : existingPublishedAt,
  };

  let postId = input.id;
  if (postId) {
    const { error } = await supabase.from("posts").update(row).eq("id", postId);
    if (error) return { error: friendlyPostError(error) };
  } else {
    const { data, error } = await supabase
      .from("posts")
      .insert({ ...row, author_id: user.id })
      .select("id")
      .single();
    if (error) return { error: friendlyPostError(error) };
    postId = data.id;
  }

  // --- Sync post_tags: remove stale links, add missing ones ---------------
  const { data: links, error: linksError } = await supabase
    .from("post_tags")
    .select("tag_id")
    .eq("post_id", postId);
  if (linksError) return { error: `Saved, but tags failed: ${linksError.message}` };

  const current = new Set((links ?? []).map((l) => l.tag_id));
  const desired = new Set(tagIds);
  const toRemove = [...current].filter((id) => !desired.has(id));
  const toAdd = [...desired].filter((id) => !current.has(id));

  if (toRemove.length > 0) {
    const { error } = await supabase
      .from("post_tags")
      .delete()
      .eq("post_id", postId)
      .in("tag_id", toRemove);
    if (error) return { error: `Saved, but tags failed: ${error.message}` };
  }
  if (toAdd.length > 0) {
    const { error } = await supabase
      .from("post_tags")
      .insert(toAdd.map((tag_id) => ({ post_id: postId!, tag_id })));
    if (error) return { error: `Saved, but tags failed: ${error.message}` };
  }

  // List the pictures of published articles on the Media page. A problem here
  // must not report a saved post as failed.
  await syncPublishedImages(supabase).catch((e) => console.error("Media sync failed", e));

  // Make the public site show the change right away.
  updateTag("posts");
  updateTag("categories");
  updateTag("tags");

  // Tell Bing and other IndexNow search engines about the new or changed page.
  if (input.status === "published") await pingIndexNow([`/blog/${input.slug}`]);

  return { id: postId };
}

function friendlyPostError(error: { code?: string; message: string }): string {
  if (error.code === "23505") return "That slug is already used by another post.";
  return `Could not save: ${error.message}`;
}

export async function deletePost(id: string): Promise<{ error?: string }> {
  let ctx: Awaited<ReturnType<typeof requireAdmin>>;
  try {
    ctx = await requireAdmin();
  } catch {
    return { error: "You are not signed in as an admin." };
  }

  const { error } = await ctx.supabase.from("posts").delete().eq("id", id);
  if (error) return { error: `Could not delete: ${error.message}` };

  await syncPublishedImages(ctx.supabase).catch((e) => console.error("Media sync failed", e));

  updateTag("posts");
  return {};
}
