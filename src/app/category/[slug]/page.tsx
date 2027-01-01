// All published posts in one category at /category/[slug].
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { groupTopics, topicStyle } from "@/lib/categories";
import { PostList } from "@/components/PostList";
import {
  getCategories,
  getCategoryBySlug,
  getPostsByCategory,
} from "@/lib/posts";

/** Posts from every category row that shares this name, newest first. */
async function getTopicPosts(name: string) {
  const rows = (await getCategories()).filter((c) => c.name === name);
  const lists = await Promise.all(rows.map((c) => getPostsByCategory(c.id)));
  return {
    rows,
    posts: lists.flat().sort((a, b) => (b.published_at ?? "").localeCompare(a.published_at ?? "")),
  };
}

export async function generateStaticParams() {
  const categories = await getCategories();
  return categories.map((category) => ({ slug: category.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/category/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const category = await getCategoryBySlug(slug);
  if (!category) return {};

  const { rows, posts } = await getTopicPosts(category.name);
  // Two rows can share a name; search engines get only the one that holds the guides.
  const primary = groupTopics(rows, posts)[0]?.primary ?? category;
  const count = posts.length;
  return {
    title: `${category.name} for Dogs and Cats`,
    description: primary.description ?? rows.find((r) => r.description)?.description ?? `Guides about ${category.name.toLowerCase()} for dogs and cats.`,
    alternates: { canonical: `/category/${primary.slug}` },
    robots: count === 0 ? { index: false, follow: true } : undefined,
  };
}

export default async function CategoryPage({
  params,
}: PageProps<"/category/[slug]">) {
  const { slug } = await params;
  const category = await getCategoryBySlug(slug);
  if (!category) notFound();

  const { rows, posts } = await getTopicPosts(category.name);
  const description = category.description ?? rows.find((r) => r.description)?.description;

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-10">
      <header className={`rounded-3xl p-7 sm:p-10 ${topicStyle(category.name).solid}`}>
        <p className="text-sm font-medium">
          {posts.length} {posts.length === 1 ? "guide" : "guides"}
        </p>
        <h1 className="mt-1 text-3xl font-medium tracking-tight sm:text-4xl">{category.name}</h1>
        {description && <p className="mt-2 max-w-2xl text-foreground/85">{description}</p>}
      </header>
      <div className="mt-8">
        <PostList posts={posts} />
      </div>
    </main>
  );
}
