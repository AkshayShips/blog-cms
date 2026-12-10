// Serves the IndexNow ownership key at /indexnow-key.txt (the key itself is
// public by design; it only proves you own the site).
import { indexNowKey } from "@/lib/seo/indexnow";

export function GET() {
  const key = indexNowKey();
  if (!key) return new Response("Not found", { status: 404 });
  return new Response(key, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
