// IndexNow: tells Bing (and other participating search engines) about new or
// changed URLs right away. Needs INDEXNOW_KEY set, and does nothing on
// localhost or *.vercel.app addresses, which search engines won't index.
// Google does not use IndexNow; it learns about pages from the sitemap.
import { siteUrl } from "@/lib/site";

export function indexNowKey(): string {
  return process.env.INDEXNOW_KEY ?? "";
}

export type IndexNowResult = { ok: boolean; detail: string };

/** Sends URLs to IndexNow and reports what happened. Never throws. */
export async function submitIndexNow(paths: string[]): Promise<IndexNowResult> {
  const key = indexNowKey();
  const origin = siteUrl();
  const host = origin.replace(/^https?:\/\//, "");
  if (!key) return { ok: false, detail: "INDEXNOW_KEY is not set in Vercel." };
  if (host.includes("localhost") || host.endsWith(".vercel.app"))
    return { ok: false, detail: "Skipped: IndexNow only accepts your own domain, not a vercel.app address." };
  try {
    const res = await fetch("https://api.indexnow.org/IndexNow", {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({
        host,
        key,
        keyLocation: `${origin}/indexnow-key.txt`,
        urlList: paths.slice(0, 10000).map((p) => `${origin}${p}`),
      }),
      signal: AbortSignal.timeout(8000),
    });
    // 200 and 202 both mean accepted.
    return res.status === 200 || res.status === 202
      ? { ok: true, detail: `Accepted (HTTP ${res.status}).` }
      : { ok: false, detail: `IndexNow answered HTTP ${res.status}.` };
  } catch {
    return { ok: false, detail: "Could not reach IndexNow." };
  }
}

/** Fire-and-forget ping used when a post is saved. */
export async function pingIndexNow(paths: string[]): Promise<void> {
  await submitIndexNow(paths);
}
