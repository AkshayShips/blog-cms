// Site-wide content audit: problems that only show up when you look at ALL
// published articles together (duplicates, keyword clashes, orphans, broken
// internal links). Pure functions, no database access, so they are easy to test.

export type AuditPost = {
  id: string;
  title: string;
  slug: string;
  content: string;
  excerpt: string;
  seoTitle: string;
  seoDescription: string;
  focusKeyword: string;
  updatedAt: string;
};

export type AuditIssue = {
  id: string;
  severity: "high" | "medium" | "low";
  title: string;
  detail: string;
  fix: string;
  postIds: string[];
};

// Fixed pages and the URL patterns that exist on the site. Links to other
// paths are reported as broken.
const STATIC_PATHS = new Set([
  "/", "/dogs", "/cats", "/about", "/contact", "/privacy", "/terms",
  "/editorial-policy", "/medical-disclaimer", "/resources/toxic-foods",
  "/resources/emergency-signs", "/feed.xml",
]);

const norm = (s: string) => s.toLowerCase().replace(/\s+/g, " ").trim();

/** Internal link targets in a markdown body, as clean paths like /blog/my-post. */
export function internalLinks(md: string, siteHost: string): string[] {
  const out: string[] = [];
  for (const m of md.matchAll(/\]\(\s*([^)\s]+)/g)) {
    let href = m[1];
    if (/^(mailto:|tel:|#)/i.test(href)) continue;
    if (/^https?:\/\//i.test(href)) {
      const u = href.replace(/^https?:\/\//i, "");
      if (!siteHost || !u.toLowerCase().startsWith(siteHost.toLowerCase())) continue;
      href = u.slice(siteHost.length) || "/";
    }
    if (!href.startsWith("/")) continue;
    href = href.split("#")[0].split("?")[0];
    if (href.length > 1) href = href.replace(/\/$/, "");
    out.push(href || "/");
  }
  return out;
}

function groupBy(posts: AuditPost[], key: (p: AuditPost) => string): AuditPost[][] {
  const map = new Map<string, AuditPost[]>();
  for (const p of posts) {
    const k = key(p);
    if (!k) continue;
    map.set(k, [...(map.get(k) ?? []), p]);
  }
  return [...map.values()].filter((g) => g.length > 1);
}

export function auditSite(posts: AuditPost[], siteHost: string, now = Date.now()): AuditIssue[] {
  const issues: AuditIssue[] = [];
  const slugs = new Set(posts.map((p) => p.slug));

  for (const g of groupBy(posts, (p) => norm(p.seoTitle || p.title))) {
    issues.push({
      id: `dup-title-${g[0].id}`, severity: "high",
      title: `Duplicate title: "${g[0].seoTitle || g[0].title}"`,
      detail: `${g.length} articles share the same search title, so Google may show only one of them.`,
      fix: "Give each article its own SEO title that matches that article's main topic.",
      postIds: g.map((p) => p.id),
    });
  }

  for (const g of groupBy(posts, (p) => norm(p.seoDescription || p.excerpt))) {
    issues.push({
      id: `dup-desc-${g[0].id}`, severity: "medium",
      title: "Duplicate meta description",
      detail: `${g.length} articles use the same description, which looks like copied text in search results.`,
      fix: "Write a unique 120 to 160 character description for each article.",
      postIds: g.map((p) => p.id),
    });
  }

  for (const g of groupBy(posts, (p) => norm(p.focusKeyword))) {
    issues.push({
      id: `cannibal-${g[0].id}`, severity: "high",
      title: `Keyword clash: "${g[0].focusKeyword}"`,
      detail: `${g.length} articles target the same focus keyword, so they compete with each other in Google.`,
      fix: "Merge them into one stronger article, or give each article a distinct focus keyword and angle.",
      postIds: g.map((p) => p.id),
    });
  }

  // Internal link graph: who links to whom.
  const inbound = new Map<string, number>();
  for (const p of posts) {
    const targets = new Set(internalLinks(p.content, siteHost));
    const broken: string[] = [];
    for (const t of targets) {
      const blog = /^\/blog\/([^/]+)$/.exec(t);
      if (blog) {
        if (!slugs.has(blog[1])) broken.push(t);
        else if (blog[1] !== p.slug) inbound.set(blog[1], (inbound.get(blog[1]) ?? 0) + 1);
      } else if (!STATIC_PATHS.has(t) && !/^\/(category|tag)\/[^/]+$/.test(t)) {
        broken.push(t);
      }
    }
    if (broken.length > 0) {
      issues.push({
        id: `broken-${p.id}`, severity: "high",
        title: `Broken internal link${broken.length > 1 ? "s" : ""}: ${broken.join(", ")}`,
        detail: "These links point to pages that do not exist, which wastes crawl budget and frustrates readers.",
        fix: "Fix the link, or remove it. If the target article is still a draft, publish it first.",
        postIds: [p.id],
      });
    }
  }

  if (posts.length > 1) {
    const orphans = posts.filter((p) => !inbound.get(p.slug));
    if (orphans.length > 0) {
      issues.push({
        id: "orphans", severity: "medium",
        title: `${orphans.length} article${orphans.length > 1 ? "s have" : " has"} no links from other articles`,
        detail: "Articles that no other article links to are harder for Google to find and look less important.",
        fix: "Add a natural link to each of these from a related article, using descriptive anchor text.",
        postIds: orphans.map((p) => p.id),
      });
    }
  }

  const noKeyword = posts.filter((p) => !p.focusKeyword.trim());
  if (noKeyword.length > 0) {
    issues.push({
      id: "no-keyword", severity: "medium",
      title: `${noKeyword.length} article${noKeyword.length > 1 ? "s have" : " has"} no focus keyword`,
      detail: "Without a focus keyword the scorer cannot check title, intro and heading alignment.",
      fix: "Set the one phrase each article should rank for in the SEO panel.",
      postIds: noKeyword.map((p) => p.id),
    });
  }

  const insecure = posts.filter((p) => /\]\(\s*http:\/\//i.test(p.content));
  if (insecure.length > 0) {
    issues.push({
      id: "http-links", severity: "low",
      title: `${insecure.length} article${insecure.length > 1 ? "s link" : " links"} to http:// pages`,
      detail: "Insecure links look less trustworthy. Most sites have an https version.",
      fix: "Switch the links to https:// where the site supports it.",
      postIds: insecure.map((p) => p.id),
    });
  }

  const yearAgo = now - 365 * 24 * 3600 * 1000;
  const stale = posts.filter((p) => new Date(p.updatedAt).getTime() < yearAgo);
  if (stale.length > 0) {
    issues.push({
      id: "stale", severity: "low",
      title: `${stale.length} article${stale.length > 1 ? "s were" : " was"} not updated in a year`,
      detail: "Health guidance changes. Old articles can lose rankings and trust.",
      fix: "Re-check the facts and sources, update the article, and save it to refresh the date.",
      postIds: stale.map((p) => p.id),
    });
  }

  const order = { high: 0, medium: 1, low: 2 } as const;
  return issues.sort((a, b) => order[a.severity] - order[b.severity]);
}
