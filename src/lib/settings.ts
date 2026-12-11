// Editable site settings stored in the site_settings table (public info only).
import { cacheLife, cacheTag } from "next/cache";
import { createPublicClient } from "@/lib/supabase/public";

export type SiteSettings = {
  site: { contactEmail?: string };
  affiliate: { disclosure?: string };
};

export const DEFAULT_DISCLOSURE =
  "Some links on this site are affiliate links. If you buy through them we may earn a commission at no extra cost to you. We only recommend products we would suggest to a friend, and commissions never decide what we write.";

export async function getSettings(): Promise<SiteSettings> {
  "use cache";
  cacheTag("settings");
  cacheLife("hours");
  try {
    const { data } = await createPublicClient().from("site_settings").select("key, value");
    const map = Object.fromEntries((data ?? []).map((r) => [r.key, r.value]));
    return { site: map.site ?? {}, affiliate: map.affiliate ?? {} };
  } catch {
    return { site: {}, affiliate: {} };
  }
}
