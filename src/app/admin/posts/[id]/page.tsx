// /admin/posts/[id]: edit an existing post (draft or published).
// Reads with the admin's own client so drafts are visible (see RLS policies).
import { notFound } from "next/navigation";
import { PostForm } from "@/components/admin/PostForm";
import { getCategories, getTags } from "@/lib/posts";
import { createClient } from "@/lib/supabase/server";
import type { Post } from "@/lib/types";

type EditRow = Post & {
  categories: { name: string } | null;
  post_tags: { tags: { name: string } | null }[];
};

export default async function EditPostPage({
  params,
}: PageProps<"/admin/posts/[id]">) {
  const { id } = await params;

  const supabase = await createClient();
  const { data } = await supabase
    .from("posts")
    .select("*, categories(name), post_tags(tags(name))")
    .eq("id", id)
    .limit(1)
    .returns<EditRow[]>();

  // A malformed id makes the query error out; treat that the same as "missing".
  const post = data?.[0];
  if (!post) notFound();

  const [categories, tags, { data: authors }] = await Promise.all([
    getCategories(),
    getTags(),
    (await createClient()).from("authors").select("id, name, role").order("name"),
  ]);

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-8">
      <h1 className="mb-6 text-2xl font-semibold tracking-tight">Edit post</h1>
      <PostForm
        // Remount when switching posts so the form state resets.
        key={post.id}
        initial={{
          id: post.id,
          title: post.title,
          slug: post.slug,
          content: post.content,
          excerpt: post.excerpt ?? "",
          coverImageUrl: post.cover_image_url ?? "",
          seoTitle: post.seo_title ?? "",
          seoDescription: post.seo_description ?? "",
          focusKeyword: post.focus_keyword ?? "",
          coverImageAlt: post.cover_image_alt ?? "",
          reviewedBy: post.reviewed_by ?? "",
          bylineId: post.byline_id ?? "",
          reviewerId: post.reviewer_id ?? "",
          status: post.status,
          categoryName: post.categories?.name ?? "",
          tags: post.post_tags
            .map((link) => link.tags?.name)
            .filter((name): name is string => Boolean(name))
            .join(", "),
        }}
        categoryNames={categories.map((c) => c.name)}
        tagNames={tags.map((t) => t.name)}
        authors={authors ?? []}
      />
    </main>
  );
}
