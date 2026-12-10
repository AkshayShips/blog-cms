// /feed.xml: RSS 2.0 feed of the 30 latest published posts.
import { getPublishedPosts, isSupabaseConfigured } from "@/lib/posts";
import { SITE_DESCRIPTION, SITE_NAME, siteUrl } from "@/lib/site";

function esc(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export async function GET() {
  const base = siteUrl();
  const posts = isSupabaseConfigured()
    ? (await getPublishedPosts()).slice(0, 30)
    : [];

  const items = posts
    .map((p) => {
      const url = `${base}/blog/${p.slug}`;
      return `<item>
<title>${esc(p.title)}</title>
<link>${url}</link>
<guid isPermaLink="true">${url}</guid>
${p.published_at ? `<pubDate>${new Date(p.published_at).toUTCString()}</pubDate>` : ""}
${p.categories ? `<category>${esc(p.categories.name)}</category>` : ""}
<description>${esc(p.excerpt ?? "")}</description>
</item>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
<title>${esc(SITE_NAME)}</title>
<link>${base}</link>
<description>${esc(SITE_DESCRIPTION)}</description>
<language>en</language>
<atom:link href="${base}/feed.xml" rel="self" type="application/rss+xml" />
${items}
</channel>
</rss>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=600, stale-while-revalidate=3600",
    },
  });
}
