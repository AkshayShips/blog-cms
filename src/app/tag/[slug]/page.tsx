// All published posts with one tag at /tag/[slug].
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PostList } from "@/components/PostList";
import { getPostsByTag, getTagBySlug, getTags } from "@/lib/posts";

export async function generateStaticParams() {
  const tags = await getTags();
  return tags.map((tag) => ({ slug: tag.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/tag/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const tag = await getTagBySlug(slug);
  if (!tag) return {};

  const count = (await getPostsByTag(tag.id)).length;
  const hub = tag.slug === "dogs" || tag.slug === "cats";
  return {
    title: `${tag.name}: guides and articles`,
    description: `Health and care guides tagged ${tag.name}.`,
    // Dogs and cats have dedicated hub pages; thin tag pages stay out of search.
    alternates: { canonical: hub ? `/${tag.slug}` : `/tag/${tag.slug}` },
    robots: hub || count < 2 ? { index: false, follow: true } : undefined,
  };
}

export default async function TagPage({ params }: PageProps<"/tag/[slug]">) {
  const { slug } = await params;
  const tag = await getTagBySlug(slug);
  if (!tag) notFound();

  const posts = await getPostsByTag(tag.id);

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-10">
      <p className="text-sm font-semibold text-accent">Tag</p>
      <h1 className="mt-1 text-3xl font-extrabold tracking-tight">{tag.name}</h1>
      <div className="mt-6">
        <PostList posts={posts} />
      </div>
    </main>
  );
}
