// Builds an Amazon.com search link for the exact product name, so a link never
// points at a removed or wrong listing. Set NEXT_PUBLIC_AMAZON_TAG (your
// Associates tracking ID) to earn commission.
export const AMAZON_TAG = process.env.NEXT_PUBLIC_AMAZON_TAG ?? "";

export function amazonUrl(name: string) {
  const q = new URLSearchParams({ k: name });
  if (AMAZON_TAG) q.set("tag", AMAZON_TAG);
  return `https://www.amazon.com/s?${q}`;
}
