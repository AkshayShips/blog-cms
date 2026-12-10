// Site-wide SEO health: setup checks, the weakest published posts with their top
// fixes, and a Search Console checklist.
import Link from "next/link";
import { scoreTone } from "@/components/admin/SeoPanel";
import { scorePost } from "@/lib/seo/score";
import { ADSENSE_CLIENT, CONTACT_EMAIL, siteUrl } from "@/lib/site";
import { createClient } from "@/lib/supabase/server";
import type { Post } from "@/lib/types";

type Row = Post & {
  categories: { name: string } | null;
  post_tags: { tags: { name: string } | null }[];
};

export default async function SeoHealthPage() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("posts")
    .select("*, categories(name), post_tags(tags(name))")
    .eq("status", "published")
    .returns<Row[]>();
  const posts = data ?? [];

  const origin = siteUrl();
  const host = origin.replace(/^https?:\/\//, "");
  const customDomain = !host.includes("localhost") && !host.endsWith(".vercel.app");
  const reviewed = posts.filter((p) => p.reviewed_by).length;

  const scored = posts
    .map((post) => ({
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
    }))
    .sort((a, b) => a.seo.score - b.seo.score);

  const checks: { ok: boolean; label: string; fix: string }[] = [
    {
      ok: customDomain,
      label: "Custom domain connected",
      fix: "You are on a .vercel.app address, which is sent with a noindex header. Buy a domain, add it in Vercel, then set NEXT_PUBLIC_SITE_URL to it.",
    },
    { ok: true, label: "sitemap.xml published", fix: "" },
    { ok: true, label: "robots.txt published (admin and login blocked)", fix: "" },
    { ok: true, label: "RSS feed published", fix: "" },
    { ok: true, label: "About, Contact, Privacy, Terms, Editorial policy and Medical disclaimer pages", fix: "" },
    {
      ok: Boolean(CONTACT_EMAIL),
      label: "Contact email set",
      fix: "Add NEXT_PUBLIC_CONTACT_EMAIL in Vercel. Readers, Google and AdSense reviewers look for a way to reach you.",
    },
    {
      ok: posts.length >= 15,
      label: `At least 15 published articles (you have ${posts.length})`,
      fix: "There is no official minimum, but a site with only a handful of posts rarely earns trust or AdSense approval. Publish original, useful articles steadily.",
    },
    {
      ok: posts.length > 0 && reviewed === posts.length,
      label: `Every published article has a named reviewer (${reviewed}/${posts.length})`,
      fix: "Pet health is a YMYL-style topic. Arrange for a licensed veterinarian to review your articles, and fill in Reviewed by only when that is true.",
    },
    {
      ok: Boolean(ADSENSE_CLIENT),
      label: "AdSense connected (optional, apply after the items above)",
      fix: "Set NEXT_PUBLIC_ADSENSE_CLIENT and NEXT_PUBLIC_ADSENSE_SLOT once Google approves the site.",
    },
  ];

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-8">
      <h1 className="text-2xl font-semibold tracking-tight">SEO health</h1>
      <p className="mt-1 text-sm text-foreground/60">
        Setup checks for the whole site, and the published articles that need the most work.
      </p>

      <section className="mt-6 rounded-xl border border-foreground/10 bg-surface">
        <h2 className="border-b border-foreground/10 px-4 py-3 font-semibold">Site setup</h2>
        <ul className="divide-y divide-foreground/10">
          {checks.map((c) => (
            <li key={c.label} className="flex gap-3 px-4 py-3">
              <span
                className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${
                  c.ok ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400" : "bg-amber-500/15 text-amber-600 dark:text-amber-400"
                }`}
              >
                {c.ok ? "✓" : "!"}
              </span>
              <div>
                <p className="text-sm font-medium">{c.label}</p>
                {!c.ok && <p className="mt-0.5 text-sm text-foreground/65">{c.fix}</p>}
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-6 rounded-xl border border-foreground/10 bg-surface">
        <h2 className="border-b border-foreground/10 px-4 py-3 font-semibold">Articles that need work</h2>
        {scored.length === 0 ? (
          <p className="px-4 py-4 text-sm text-foreground/60">No published articles yet.</p>
        ) : (
          <ul className="divide-y divide-foreground/10">
            {scored.map(({ post, seo }) => {
              const tone = scoreTone(seo.score);
              return (
                <li key={post.id} className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <span className={`w-12 rounded-md py-1 text-center text-sm font-semibold ${tone.bg} ${tone.text}`}>
                      {seo.score}
                    </span>
                    <Link href={`/admin/posts/${post.id}`} className="font-medium hover:underline">
                      {post.title}
                    </Link>
                  </div>
                  {seo.plan.length > 0 && (
                    <ul className="ml-[3.75rem] mt-2 list-disc space-y-1 pl-4 text-sm text-foreground/70">
                      {seo.plan.slice(0, 3).map((c) => (
                        <li key={c.id}>
                          <span className="font-medium text-foreground">{c.label}.</span> {c.fix}
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </section>

      <section className="mt-6 rounded-xl border border-foreground/10 bg-surface p-4">
        <h2 className="font-semibold">Google Search Console (do this once you have a domain)</h2>
        <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm text-foreground/75">
          <li>Open Search Console and add your domain as a Domain property. Verify it with the DNS record it gives you.</li>
          <li>Under Sitemaps, submit <code>{origin}/sitemap.xml</code>.</li>
          <li>Use URL Inspection on each new article and choose Request indexing.</li>
          <li>Check the Pages report weekly for &quot;Crawled, currently not indexed&quot; and fix thin or duplicate pages.</li>
          <li>Also add the site to Bing Webmaster Tools. Bing feeds Copilot and several other AI search tools.</li>
        </ol>
      </section>
    </main>
  );
}
