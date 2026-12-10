// All published posts in one category at /category/[slug].
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PostList } from "@/components/PostList";
import {
  getCategories,
  getCategoryBySlug,
  getPostsByCategory,
} from "@/lib/posts";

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

  const count = (await getPostsByCategory(category.id)).length;
  return {
    title: `${category.name} for Dogs and Cats`,
    description: category.description ?? `Guides about ${category.name.toLowerCase()} for dogs and cats.`,
    alternates: { canonical: `/category/${category.slug}` },
    robots: count === 0 ? { index: false, follow: true } : undefined,
  };
}

export default async function CategoryPage({
  params,
}: PageProps<"/category/[slug]">) {
  const { slug } = await params;
  const category = await getCategoryBySlug(slug);
  if (!category) notFound();

  const posts = await getPostsByCategory(category.id);

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-10">
      <p className="text-sm font-medium text-accent">
        Category
      </p>
      <h1 className="mt-1 text-3xl font-extrabold tracking-tight">{category.name}</h1>
      {category.description && (
        <p className="mt-2 text-foreground/70">{category.description}</p>
      )}
      <div className="mt-6">
        <PostList posts={posts} />
      </div>
    </main>
  );
}
