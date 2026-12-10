// /admin/posts/new: an empty editor.
import { PostForm } from "@/components/admin/PostForm";
import { getCategories, getTags } from "@/lib/posts";

export default async function NewPostPage() {
  const [categories, tags] = await Promise.all([getCategories(), getTags()]);

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-8">
      <h1 className="mb-6 text-2xl font-semibold tracking-tight">New post</h1>
      <PostForm
        initial={{
          title: "",
          slug: "",
          content: "",
          excerpt: "",
          coverImageUrl: "",
          seoTitle: "",
          seoDescription: "",
          focusKeyword: "",
          coverImageAlt: "",
          reviewedBy: "",
          status: "draft",
          categoryName: "",
          tags: "",
        }}
        categoryNames={categories.map((c) => c.name)}
        tagNames={tags.map((t) => t.name)}
      />
    </main>
  );
}
