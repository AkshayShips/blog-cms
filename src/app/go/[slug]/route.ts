// /go/<slug>: counts the click, then sends the visitor to the affiliate link.
// Keeping links behind /go/ means you can change a link in one place, and
// robots.txt keeps these URLs out of search results.
import { NextResponse } from "next/server";
import { createPublicClient } from "@/lib/supabase/public";

export async function GET(_req: Request, ctx: RouteContext<"/go/[slug]">) {
  const { slug } = await ctx.params;
  const { data } = await createPublicClient().rpc("track_affiliate_click", { product_slug: slug });
  const target = typeof data === "string" ? data : null;
  const res = NextResponse.redirect(target && /^https?:\/\//.test(target) ? target : new URL("/", _req.url), 307);
  res.headers.set("X-Robots-Tag", "noindex, nofollow");
  res.headers.set("Cache-Control", "no-store");
  return res;
}
