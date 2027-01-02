import { saveSettings } from "./actions";
import { Flash } from "@/components/admin/Flash";
import { hintClass, inputClass, labelClass, primaryBtn } from "@/components/admin/ui";
import { DEFAULT_DISCLOSURE } from "@/lib/settings";
import { ADSENSE_CLIENT, ADSENSE_SLOT, GA_ID, GROW_SITE_ID, JOURNEY_SCRIPT_URL, siteUrl } from "@/lib/site";
import { indexNowKey } from "@/lib/seo/indexnow";
import { createClient } from "@/lib/supabase/server";

export default async function SettingsPage(props: PageProps<"/admin/settings">) {
  const sp = await props.searchParams;
  const supabase = await createClient();
  const { data } = await supabase.from("site_settings").select("key, value");
  const s = Object.fromEntries((data ?? []).map((r) => [r.key, r.value as Record<string, string>]));

  const env: [string, boolean, string][] = [
    ["Site address (NEXT_PUBLIC_SITE_URL)", !siteUrl().includes("localhost"), siteUrl()],
    ["AdSense publisher ID (NEXT_PUBLIC_ADSENSE_CLIENT)", Boolean(ADSENSE_CLIENT), ADSENSE_CLIENT || "not set"],
    ["AdSense ad unit (NEXT_PUBLIC_ADSENSE_SLOT)", Boolean(ADSENSE_SLOT), ADSENSE_SLOT || "not set"],
    ["Google Analytics (NEXT_PUBLIC_GA_ID)", Boolean(GA_ID), GA_ID || "not set"],
    ["Grow (NEXT_PUBLIC_GROW_SITE_ID)", Boolean(GROW_SITE_ID), GROW_SITE_ID ? "set" : "not set"],
    ["Journey ads (NEXT_PUBLIC_JOURNEY_SCRIPT_URL)", Boolean(JOURNEY_SCRIPT_URL), JOURNEY_SCRIPT_URL ? "set" : "only after approval"],
    ["IndexNow key (INDEXNOW_KEY)", Boolean(indexNowKey()), indexNowKey() ? "set" : "not set"],
  ];

  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-8">
      <h1 className="font-display text-3xl">Ads and settings</h1>
      <p className="mb-6 mt-1 text-sm text-muted">Everything that earns money or tells readers who you are.</p>
      <Flash ok={typeof sp.ok === "string" ? sp.ok : undefined} error={typeof sp.error === "string" ? sp.error : undefined} />

      <form action={saveSettings} className="space-y-8">
        <section className="space-y-4 rounded-2xl border border-line bg-surface p-5">
          <h2 className="font-display text-xl">Site</h2>
          <div>
            <label className={labelClass} htmlFor="contactEmail">Public contact email</label>
            <input id="contactEmail" name="contactEmail" type="email" defaultValue={s.site?.contactEmail ?? ""} className={inputClass} />
            <p className={hintClass}>Shown on the Contact page. AdSense reviewers look for a way to reach you.</p>
          </div>
        </section>

        <section className="space-y-4 rounded-2xl border border-line bg-surface p-5">
          <h2 className="font-display text-xl">Affiliate disclosure</h2>
          <div>
            <label className={labelClass} htmlFor="disclosure">Text shown near affiliate links</label>
            <textarea id="disclosure" name="disclosure" rows={4} defaultValue={s.affiliate?.disclosure ?? DEFAULT_DISCLOSURE} className={inputClass} />
            <p className={hintClass}>Required by the FTC (US), the ASA (UK) and most affiliate programs. Keep it plain and visible.</p>
          </div>
        </section>
        <button className={primaryBtn}>Save settings</button>
      </form>

      <section className="mt-10 rounded-2xl border border-line bg-surface p-5">
        <h2 className="font-display text-xl">Ads and technical connections</h2>
        <p className="mt-1 text-sm text-muted">
          These are set in Vercel (Project, Settings, Environment Variables) because they are needed when the site builds.
          Ads stay off until both AdSense values are set. Apply to AdSense only after you have 15+ good guides, a
          contact page, privacy policy and your own domain.
        </p>
        <ul className="mt-3 divide-y divide-line text-sm">
          {env.map(([label, ok, value]) => (
            <li key={label} className="flex justify-between gap-3 py-2">
              <span><span aria-hidden className={ok ? "text-sage" : "text-muted"}>{ok ? "✓ " : "○ "}</span>{label}</span>
              <span className="truncate text-muted">{value}</span>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
