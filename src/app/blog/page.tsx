import type { Metadata } from "next";
import Link from "next/link";
import { groupTopics, topicStyle } from "@/lib/categories";
import { PostCard } from "@/components/PostCard";
import { getCategories, getPublishedPosts, isSupabaseConfigured } from "@/lib/posts";
import { SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: "All Dog and Cat Health Guides",
  description: `Every ${SITE_NAME} guide on dog and cat health, food, vaccines, parasites, behavior and emergencies, with sources.`,
  alternates: { canonical: "/blog" },
};

export default async function BlogIndexPage() {
  const [posts, categories] = isSupabaseConfigured()
    ? await Promise.all([getPublishedPosts(), getCategories()])
    : [[], []];
  const live = groupTopics(categories, posts).filter((t) => t.count > 0);

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-12">
      <h1 className="font-display text-[clamp(2.25rem,5vw,3.25rem)] font-bold leading-[1.1] tracking-tight">
        All guides
      </h1>
      <p className="mt-3 max-w-2xl text-lg text-muted">
        Plain-language health and care guides for dogs and cats, each with a &ldquo;When to see a vet&rdquo; section and
        a list of sources.
      </p>
      {live.length > 0 && (
        <ul className="mt-6 flex flex-wrap gap-2">
          {live.map(({ name, primary, count }) => (
            <li key={name}>
              <Link
                href={`/category/${primary.slug}`}
                className={`inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-sm font-medium text-foreground hover:brightness-95 ${topicStyle(name).solid}`}
              >
                {name} <span className="rounded-full bg-surface px-2 text-xs font-semibold">{count}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
      <div className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((p) => (
          <PostCard key={p.id} post={p} />
        ))}
      </div>
      {posts.length === 0 && <p className="mt-10 text-muted">No guides yet.</p>}
    </main>
  );
}
