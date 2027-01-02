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

/** Google Analytics 4 measurement id ("G-XXXXXXXXXX"). Off until set. */
export const GA_ID = /^G-[A-Z0-9]+$/.test(process.env.NEXT_PUBLIC_GA_ID ?? "") ? process.env.NEXT_PUBLIC_GA_ID! : "";
/** Grow site id from the Grow Publisher Portal snippet. Off until set. */
export const GROW_SITE_ID = /^[A-Za-z0-9+/=_-]+$/.test(process.env.NEXT_PUBLIC_GROW_SITE_ID ?? "") ? process.env.NEXT_PUBLIC_GROW_SITE_ID! : "";
/** Journey by Mediavine ad script URL, set only after Journey approves the site. */
export const JOURNEY_SCRIPT_URL = process.env.NEXT_PUBLIC_JOURNEY_SCRIPT_URL ?? "";
/** Which ad service is live. Journey wins: the two must not run together. */
export const ADS_PROVIDER = JOURNEY_SCRIPT_URL ? "Journey by Mediavine" : ADSENSE_CLIENT ? "Google AdSense" : "";

/** Emergency contacts shown on the site (US/Canada numbers; a fee may apply). */
export const POISON_LINES = [
  { name: "ASPCA Animal Poison Control", phone: "(888) 426-4435", tel: "+18884264435" },
  { name: "Pet Poison Helpline", phone: "(855) 764-7661", tel: "+18557647661" },
] as const;
