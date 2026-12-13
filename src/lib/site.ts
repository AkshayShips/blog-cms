// Site-wide constants used by SEO files (sitemap, robots, RSS, JSON-LD).
export const SITE_NAME = "PawPath";
export const SITE_TAGLINE = "Health and care guides for dogs and cats";
export const SITE_DESCRIPTION =
  "Clear, source-backed guides on dog and cat health: vaccines, nutrition, dental care, parasites and behavior. Know what is normal and when to call your vet.";

/** Absolute site origin without a trailing slash. */
export function siteUrl(): string {
  return (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(
    /\/+$/,
    "",
  );
}

/** Public contact address shown on the Contact page (set in Vercel env). */
export const CONTACT_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL || "akshaywritesai@gmail.com";

/** AdSense publisher id like "ca-pub-1234567890123456". Ads stay off until set. */
export const ADSENSE_CLIENT = process.env.NEXT_PUBLIC_ADSENSE_CLIENT ?? "";
/** Ad unit id (from AdSense > Ads > By ad unit) used for the in-feed/article units. */
export const ADSENSE_SLOT = process.env.NEXT_PUBLIC_ADSENSE_SLOT ?? "";

/** Emergency contacts shown on the site (US/Canada numbers; a fee may apply). */
export const POISON_LINES = [
  { name: "ASPCA Animal Poison Control", phone: "(888) 426-4435", tel: "+18884264435" },
  { name: "Pet Poison Helpline", phone: "(855) 764-7661", tel: "+18557647661" },
] as const;
