import { submitAll, submitOne } from "./actions";
import { CopyButton } from "@/components/admin/CopyButton";
import { Flash } from "@/components/admin/Flash";
import { inputClass, primaryBtn, secondaryBtn } from "@/components/admin/ui";
import { formatDate } from "@/lib/format";
import { indexNowKey } from "@/lib/seo/indexnow";
import { siteUrl } from "@/lib/site";
import { createClient } from "@/lib/supabase/server";

export default async function IndexingPage(props: PageProps<"/admin/indexing">) {
  const sp = await props.searchParams;
  const supabase = await createClient();
  const origin = siteUrl();
  const host = origin.replace(/^https?:\/\//, "");
  const ownDomain = !host.includes("localhost") && !host.endsWith(".vercel.app");
  const { data: log } = await supabase.from("indexing_log").select("*").order("created_at", { ascending: false }).limit(15);
  const { data: posts } = await supabase.from("posts").select("slug, title").eq("status", "published").order("published_at", { ascending: false });
  const sitemap = `${origin}/sitemap.xml`;
  const siteQuery = `https://www.google.com/search?q=${encodeURIComponent(`site:${host}`)}`;

  const steps: { done: boolean; text: React.ReactNode }[] = [
    { done: ownDomain, text: <>Use your own domain. Search engines will not index <code>*.vercel.app</code> addresses (this site marks them noindex on purpose).</> },
    { done: false, text: <>In <a className="text-accent underline" href="https://search.google.com/search-console" target="_blank" rel="noreferrer">Google Search Console</a>, add the property and verify it (DNS record is the most reliable).</> },
    { done: false, text: <>In Search Console, open Sitemaps and submit <code>{sitemap}</code> <CopyButton text={sitemap} label="Copy" />.</> },
    { done: false, text: <>For a brand new article, paste its URL into the URL Inspection box and press “Request indexing”. This is the only way Google offers for blog posts.</> },
    { done: Boolean(indexNowKey()) && ownDomain, text: <>Bing and others: set <code>INDEXNOW_KEY</code> in Vercel, then use the buttons below. Also add the site in <a className="text-accent underline" href="https://www.bing.com/webmasters" target="_blank" rel="noreferrer">Bing Webmaster Tools</a>.</> },
  ];

  return (
    <main className="mx-auto w-full max-w-4xl px-4 py-8">
      <h1 className="font-display text-3xl">Google indexing</h1>
      <p className="mb-6 mt-1 text-sm text-muted">
        Google’s Indexing API is only allowed for job postings and livestreams, so no tool can legitimately “force” a blog
        post into Google. What works: a correct sitemap, Search Console, and a request per new article. This page keeps
        you on that path and pings Bing through IndexNow.
      </p>
      <Flash ok={typeof sp.ok === "string" ? sp.ok : undefined} error={typeof sp.error === "string" ? sp.error : undefined} />

      <section className="mb-8 rounded-2xl border border-line bg-surface p-5">
        <h2 className="font-display text-xl">Setup</h2>
        <ol className="mt-3 space-y-2.5 text-sm">
          {steps.map((s, i) => (
            <li key={i} className="flex gap-2.5">
              <span aria-hidden className={s.done ? "text-sage" : "text-muted"}>{s.done ? "✓" : "○"}</span>
              <span>{s.text}</span>
            </li>
          ))}
        </ol>
        <p className="mt-4 text-xs text-muted">Steps marked ○ for Search Console cannot be checked from here, so they stay open until you do them.</p>
      </section>

      <section className="mb-8 rounded-2xl border border-line bg-surface p-5">
        <h2 className="font-display text-xl">Ping Bing (IndexNow)</h2>
        <div className="mt-3 flex flex-wrap items-end gap-3">
          <form action={submitAll}><button className={primaryBtn}>Send all published URLs</button></form>
          <form action={submitOne} className="flex gap-2">
            <input name="path" className={inputClass} placeholder="/blog/your-slug" list="slugs" required />
            <datalist id="slugs">{(posts ?? []).map((p) => <option key={p.slug} value={`/blog/${p.slug}`}>{p.title}</option>)}</datalist>
            <button className={secondaryBtn}>Send one</button>
          </form>
        </div>
        <p className="mt-3 text-xs text-muted">New and edited posts are sent automatically when you publish.</p>
      </section>

      <section className="mb-8 rounded-2xl border border-line bg-surface p-5">
        <h2 className="font-display text-xl">Check what is indexed</h2>
        <p className="mt-2 text-sm text-muted">
          <a className="text-accent underline" href={siteQuery} target="_blank" rel="noreferrer">Search site:{host} on Google</a>{" "}
          shows the pages Google has. New sites often take days to weeks to appear; that is normal.
        </p>
      </section>

      <section>
        <h2 className="mb-3 font-display text-xl">Recent submissions</h2>
        <ul className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-surface text-sm">
          {(log ?? []).map((l) => (
            <li key={l.id} className="flex flex-wrap justify-between gap-2 px-4 py-2">
              <span className="min-w-0 truncate">{l.url}</span>
              <span className={l.ok ? "text-sage" : "text-emergency"}>{l.ok ? "Accepted" : l.detail} · {formatDate(l.created_at)}</span>
            </li>
          ))}
          {(log ?? []).length === 0 && <li className="px-4 py-3 text-muted">Nothing sent yet.</li>}
        </ul>
      </section>
    </main>
  );
}
