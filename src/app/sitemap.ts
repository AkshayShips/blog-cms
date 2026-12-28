// /sitemap.xml: lists the home page, every published post, category and tag.
import type { MetadataRoute } from "next";
import {
  getCategories,
  getPublishedPosts,
  getSitemapPosts,
  isSupabaseConfigured,
} from "@/lib/posts";
import { siteUrl } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = siteUrl();
  const home: MetadataRoute.Sitemap = [{ url: base, changeFrequency: "daily" }];
  const pages: MetadataRoute.Sitemap = [
    "blog",
    "resources",
    "dogs",
    "cats",
    "shop",
    "resources/toxic-foods",
    "resources/emergency-signs",
    "about",
    "editorial-policy",
    "medical-disclaimer",
    "contact",
    "privacy",
    "terms",
    "cookie-policy",
    "affiliate-disclosure",
    "advertising-policy",
    "corrections-policy",
  ].map(
    (p) => ({ url: `${base}/${p}` }),
  );
  if (!isSupabaseConfigured()) return [...home, ...pages];

  const [posts, categories, summaries] = await Promise.all([
    getSitemapPosts(),
    getCategories(),
    getPublishedPosts(),
  ]);
  // Only categories that have posts are listed (empty ones are noindex).
  const live = new Set(summaries.map((p) => p.categories?.slug));

  return [
    { ...home[0], lastModified: posts[0]?.updated_at },
    ...posts.map((p) => ({
      url: `${base}/blog/${p.slug}`,
      lastModified: p.updated_at,
    })),
    ...categories.filter((c) => live.has(c.slug)).map((c) => ({ url: `${base}/category/${c.slug}` })),
    ...pages,
  ];
}
