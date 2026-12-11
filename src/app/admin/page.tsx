// Dashboard: the numbers that matter for a blog that earns from ads and
// affiliate links, plus a setup checklist so nothing important is forgotten.
import Link from "next/link";
import { primaryBtn, secondaryBtn } from "@/components/admin/ui";
import { formatDate } from "@/lib/format";
import { createClient } from "@/lib/supabase/server";

async function count(
  supabase: Awaited<ReturnType<typeof createClient>>,
  table: string,
  where?: [string, string | boolean],
) {
  const q = supabase.from(table).select("id", { count: "exact", head: true });
  const { count: n } = await (where ? q.eq(where[0], where[1]) : q);
  return n ?? 0;
}

export default async function Dashboard() {
  const supabase = await createClient();

  const [published, drafts, subs, authors, products, media, topProducts, recent, settingsRows] =
    await Promise.all([
      count(supabase, "posts", ["status", "published"]),
      count(supabase, "posts", ["status", "draft"]),
      count(supabase, "newsletter_subscribers", ["status", "subscribed"]),
      count(supabase, "authors"),
      count(supabase, "affiliate_products", ["active", true]),
      count(supabase, "media"),
      supabase.from("affiliate_products").select("name, slug, clicks").order("clicks", { ascending: false }).limit(5),
      supabase.from("posts").select("id, title, status, updated_at").order("updated_at", { ascending: false }).limit(5),
      supabase.from("site_settings").select("key, value"),
    ]);

  const settings = Object.fromEntries((settingsRows.data ?? []).map((r) => [r.key, r.value as Record<string, string>]));
  const totalClicks = (topProducts.data ?? []).reduce((s, p) => s + p.clicks, 0);

  const checklist: { done: boolean; label: string; href: string }[] = [
    { done: authors > 0, label: "Add an author profile (readers and AdSense look for who writes)", href: "/admin/authors" },
    { done: Boolean(settings.site?.contactEmail), label: "Set a public contact email", href: "/admin/settings" },
    { done: Boolean(settings.ads?.adsenseClient), label: "Add your AdSense publisher ID (only after approval)", href: "/admin/settings" },
    { done: products > 0, label: "Add your first affiliate product", href: "/admin/affiliate" },
    { done: published >= 15, label: `Publish 15+ guides before applying to AdSense (${published} so far)`, href: "/admin/posts/new" },
  ];

  const stats: [string, number, string][] = [
    ["Published guides", published, "/admin/posts"],
    ["Drafts", drafts, "/admin/posts"],
    ["Newsletter subscribers", subs, "/admin/newsletter"],
    ["Active affiliate products", products, "/admin/affiliate"],
    ["Authors", authors, "/admin/authors"],
    ["Media files", media, "/admin/media"],
  ];

  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-display text-3xl">Dashboard</h1>
        <div className="flex gap-2">
          <Link href="/admin/research" className={secondaryBtn}>Find a topic</Link>
          <Link href="/admin/posts/new" className={primaryBtn}>New post</Link>
        </div>
      </div>

      <dl className="mb-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
        {stats.map(([k, v, href]) => (
          <Link key={k} href={href} className="rounded-2xl border border-line bg-surface p-4 hover:border-accent">
            <dd className="text-2xl font-semibold">{v}</dd>
            <dt className="mt-0.5 text-sm text-muted">{k}</dt>
          </Link>
        ))}
      </dl>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-2xl border border-line bg-surface p-5">
          <h2 className="font-display text-xl">Setup checklist</h2>
          <ul className="mt-3 space-y-2.5 text-sm">
            {checklist.map((c) => (
              <li key={c.label} className="flex gap-2.5">
                <span aria-hidden className={c.done ? "text-sage" : "text-muted"}>{c.done ? "✓" : "○"}</span>
                <Link href={c.href} className={c.done ? "text-muted line-through" : "hover:text-accent"}>
                  {c.label}
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-2xl border border-line bg-surface p-5">
          <h2 className="font-display text-xl">Recently edited</h2>
          <ul className="mt-3 divide-y divide-line text-sm">
            {(recent.data ?? []).map((p) => (
              <li key={p.id} className="flex items-center justify-between gap-3 py-2">
                <Link href={`/admin/posts/${p.id}`} className="min-w-0 truncate hover:text-accent">{p.title}</Link>
                <span className="shrink-0 text-xs text-muted">{p.status} · {formatDate(p.updated_at)}</span>
              </li>
            ))}
            {(recent.data ?? []).length === 0 && <li className="py-2 text-muted">No posts yet.</li>}
          </ul>
        </section>

        <section className="rounded-2xl border border-line bg-surface p-5 lg:col-span-2">
          <h2 className="font-display text-xl">Affiliate clicks</h2>
          {(topProducts.data ?? []).length === 0 ? (
            <p className="mt-2 text-sm text-muted">
              No products yet. <Link href="/admin/affiliate" className="text-accent hover:underline">Add one</Link> and
              link it from a guide with <code>/go/product-slug</code> to start counting clicks.
            </p>
          ) : (
            <>
              <p className="mt-1 text-sm text-muted">Clicks only show interest. Your affiliate network reports actual sales.</p>
              <ul className="mt-3 divide-y divide-line text-sm">
                {(topProducts.data ?? []).map((p) => (
                  <li key={p.slug} className="flex justify-between py-2">
                    <span>{p.name}</span>
                    <span className="text-muted">{p.clicks} clicks{totalClicks ? ` (${Math.round((p.clicks / totalClicks) * 100)}%)` : ""}</span>
                  </li>
                ))}
              </ul>
            </>
          )}
        </section>
      </div>
    </main>
  );
}
