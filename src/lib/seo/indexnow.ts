// IndexNow: tells Bing (and other participating search engines) about new or
// changed URLs right away. Needs INDEXNOW_KEY set, and does nothing on
// localhost or *.vercel.app addresses, which search engines won't index.
// It never throws: a failed ping must not block saving an article.
import { siteUrl } from "@/lib/site";

export function indexNowKey(): string {
  return process.env.INDEXNOW_KEY ?? "";
}

export async function pingIndexNow(paths: string[]): Promise<void> {
  const key = indexNowKey();
  const origin = siteUrl();
  const host = origin.replace(/^https?:\/\//, "");
  if (!key || host.includes("localhost") || host.endsWith(".vercel.app")) return;
  try {
    await fetch("https://api.indexnow.org/IndexNow", {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({
        host,
        key,
        keyLocation: `${origin}/indexnow-key.txt`,
        urlList: paths.map((p) => `${origin}${p}`),
      }),
      signal: AbortSignal.timeout(4000),
    });
  } catch {
    // ignore
  }
}
