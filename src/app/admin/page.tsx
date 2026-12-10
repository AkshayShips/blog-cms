// Admin home: stats, then every post (drafts included) with its SEO score.
// This uses the signed-in admin's own client (not the public cached one), so
// Row Level Security lets drafts through.
import Link from "next/link";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { scoreTone } from "@/components/admin/SeoPanel";
import { primaryBtn } from "@/components/admin/ui";
import { formatDate } from "@/lib/format";
import { auditSite } from "@/lib/seo/audit";
import { scorePost } from "@/lib/seo/score";
import { createClient } from "@/lib/supabase/server";
import type { Post } from "@/lib/types";

type Row = Post & {
  categories: { name: string } | null;
  post_tags: { tags: { name: string } | null }[];
};

export default async function AdminHome() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("posts")
    .select("*, categories(name), post_tags(tags(name))")
    .order("updated_at", { ascending: false })
    .returns<Row[]>();

  const host = (process.env.NEXT_PUBLIC_SITE_URL ?? "").replace(/^https?:\/\//, "");
  const rows = (data ?? []).map((post) => ({
    post,
    seo: scorePost({
      title: post.title,
      slug: post.slug,
      content: post.content,
      excerpt: post.excerpt ?? "",
      seoTitle: post.seo_title ?? "",
      seoDescription: post.seo_description ?? "",
      focusKeyword: post.focus_keyword ?? "",
      coverImageUrl: post.cover_image_url ?? "",
      coverImageAlt: post.cover_image_alt ?? "",
      categoryName: post.categories?.name ?? "",
      tags: post.post_tags.map((l) => l.tags?.name).filter(Boolean).join(", "),
      reviewedBy: post.reviewed_by ?? "",
      siteHost: host,
    }),
  }));

  const published = rows.filter((r) => r.post.status === "published");
  const avg = published.length
    ? Math.round(published.reduce((s, r) => s + r.seo.score, 0) / published.length)
    : null;
  const needWork = published.filter((r) => r.seo.score < 90).length;
  const auditIssues = auditSite(
    published.map(({ post }) => ({
      id: post.id, title: post.title, slug: post.slug, content: post.content, excerpt: post.excerpt ?? "",
      seoTitle: post.seo_title ?? "", seoDescription: post.seo_description ?? "",
      focusKeyword: post.focus_keyword ?? "", updatedAt: post.updated_at,
    })),
    host,
  );
  const urgent = auditIssues.filter((i) => i.severity === "high").length;

  const stats: [string, string][] = [
    ["Published", String(published.length)],
    ["Drafts", String(rows.length - published.length)],
    ["Average SEO score", avg === null ? "n/a" : `${avg}/100`],
    ["Published posts under 90", String(needWork)],
  ];


  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-8">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-semibold tracking-tight">Posts</h1>
        <Link href="/admin/posts/new" className={primaryBtn}>
          New post
        </Link>
      </div>

      <dl className="mb-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {stats.map(([k, v]) => (
          <div key={k} className="rounded-xl border border-foreground/10 bg-surface p-4">
            <dd className="text-2xl font-semibold">{v}</dd>
            <dt className="mt-0.5 text-sm text-foreground/60">{k}</dt>
          </div>
        ))}
      </dl>

      {auditIssues.length > 0 && (
        <Link
          href="/admin/seo"
          className="mb-6 flex items-center justify-between gap-3 rounded-xl border border-foreground/10 bg-surface px-4 py-3 text-sm hover:border-accent"
        >
          <span>
            <strong>{auditIssues.length}</strong> site-wide SEO {auditIssues.length === 1 ? "issue" : "issues"} to review
            {urgent > 0 && <span className="ml-2 rounded-full bg-red-500/15 px-2 py-0.5 text-xs font-medium text-red-700 dark:text-red-400">{urgent} urgent</span>}
          </span>
          <span className="text-accent">Open SEO health</span>
        </Link>
      )}

      {error && (
        <p role="alert" className="text-red-600">
          Couldn&apos;t load posts: {error.message}
        </p>
      )}

      {rows.length === 0 && !error && (
        <p className="text-foreground/60">No posts yet. Write your first one.</p>
      )}

      {rows.length > 0 && (
        <ul className="divide-y divide-foreground/10 overflow-hidden rounded-xl border border-foreground/10 bg-surface">
          {rows.map(({ post, seo }) => {
            const tone = scoreTone(seo.score);
            return (
              <li key={post.id} className="flex flex-wrap items-center gap-x-4 gap-y-1 px-4 py-3">
                <span
                  title={`${seo.grade}. ${seo.plan.length} fixes left.`}
                  className={`w-14 rounded-md py-1 text-center text-sm font-semibold ${tone.bg} ${tone.text}`}
                >
                  {seo.score}
                </span>
                <span
                  className={
                    post.status === "published"
                      ? "rounded-full bg-emerald-500/15 px-2 py-0.5 text-xs font-medium text-emerald-700 dark:text-emerald-400"
                      : "rounded-full bg-foreground/10 px-2 py-0.5 text-xs font-medium text-foreground/70"
                  }
                >
                  {post.status}
                </span>
                <Link
                  href={`/admin/posts/${post.id}`}
                  className="min-w-0 flex-1 truncate font-medium hover:underline"
                >
                  {post.title}
                </Link>
                <span className="text-xs text-foreground/50">
                  {post.published_at
                    ? formatDate(post.published_at)
                    : `Edited ${formatDate(post.updated_at)}`}
                </span>
                <span className="flex items-center gap-3">
                  {post.status === "published" && (
                    <Link href={`/blog/${post.slug}`} className="text-sm text-foreground/60 hover:underline">
                      View
                    </Link>
                  )}
                  <Link href={`/admin/posts/${post.id}`} className="text-sm hover:underline">
                    Edit
                  </Link>
                  <DeleteButton id={post.id} title={post.title} />
                </span>
              </li>
            );
          })}
        </ul>
      )}
    </main>
  );
}
