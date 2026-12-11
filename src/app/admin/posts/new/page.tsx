// /admin/posts/new: an empty editor.
import { PostForm } from "@/components/admin/PostForm";
import { getCategories, getTags } from "@/lib/posts";
import { createClient } from "@/lib/supabase/server";

export default async function NewPostPage(props: PageProps<"/admin/posts/new">) {
  const sp = await props.searchParams;
  const pre = (k: string) => (typeof sp[k] === "string" ? (sp[k] as string).slice(0, 200) : "");
  const [categories, tags, { data: authors }] = await Promise.all([
    getCategories(),
    getTags(),
    (await createClient()).from("authors").select("id, name, role").order("name"),
  ]);

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-8">
      <h1 className="mb-6 text-2xl font-semibold tracking-tight">New post</h1>
      <PostForm
        initial={{
          title: pre("title"),
          slug: pre("title").toLowerCase().replace(/[^a-z0-9\s-]/g, "").trim().replace(/\s+/g, "-"),
          content: "",
          excerpt: "",
          coverImageUrl: "",
          seoTitle: "",
          seoDescription: "",
          focusKeyword: pre("keyword"),
          coverImageAlt: "",
          reviewedBy: "",
          bylineId: "",
          reviewerId: "",
          status: "draft",
          categoryName: "",
          tags: "",
        }}
        categoryNames={categories.map((c) => c.name)}
        tagNames={tags.map((t) => t.name)}
        authors={authors ?? []}
      />
    </main>
  );
}
