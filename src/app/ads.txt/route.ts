// /ads.txt: tells ad buyers which AdSense account may sell your ad space.
// Active once NEXT_PUBLIC_ADSENSE_CLIENT ("ca-pub-123…") is set.
import { ADSENSE_CLIENT } from "@/lib/site";

export async function GET() {
  // Journey keeps its own ads.txt up to date, so send buyers to that file.
  const journey = process.env.JOURNEY_ADS_TXT_URL;
  if (journey) return Response.redirect(journey, 301);
  if (!ADSENSE_CLIENT) {
    return new Response("# ads.txt is not configured yet.\n", { status: 404 });
  }
  const pub = ADSENSE_CLIENT.replace(/^ca-/, "");
  return new Response(`google.com, ${pub}, DIRECT, f08c47fec0942fa0\n`, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
