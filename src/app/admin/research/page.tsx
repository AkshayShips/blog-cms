import Link from "next/link";
import { inputClass, primaryBtn } from "@/components/admin/ui";
import { isCovered, researchTopic } from "@/lib/research";
import { createClient } from "@/lib/supabase/server";

export default async function ResearchPage(props: PageProps<"/admin/research">) {
  const sp = await props.searchParams;
  const q = typeof sp.q === "string" ? sp.q.trim() : "";
  const supabase = await createClient();
  const [ideas, posts] = await Promise.all([
    researchTopic(q),
    supabase.from("posts").select("title, focus_keyword"),
  ]);
  const existing = (posts.data ?? []).flatMap((p) => [p.title, p.focus_keyword ?? ""]).filter(Boolean);
  const rows = ideas.map((i) => ({ ...i, covered: isCovered(i.text, existing) }));
  const open = rows.filter((r) => !r.covered);
  const covered = rows.filter((r) => r.covered);

  const Row = ({ r }: { r: (typeof rows)[number] }) => (
    <li className="flex items-center justify-between gap-3 px-4 py-2 text-sm">
      <span className="min-w-0 truncate">{r.text}</span>
      <span className="flex shrink-0 items-center gap-3">
        <a className="text-xs text-muted hover:text-accent" target="_blank" rel="noreferrer" href={`https://www.google.com/search?q=${encodeURIComponent(r.text)}`}>See results</a>
        {!r.covered && (
          <Link className="text-xs font-medium text-accent hover:underline" href={`/admin/posts/new?keyword=${encodeURIComponent(r.text)}&title=${encodeURIComponent(r.text.replace(/^./, (c) => c.toUpperCase()))}`}>
            Write this
          </Link>
        )}
      </span>
    </li>
  );

  return (
    <main className="mx-auto w-full max-w-4xl px-4 py-8">
      <h1 className="font-display text-3xl">Research</h1>
      <p className="mb-6 mt-1 text-sm text-muted">
        Type a topic to see what people search for, and which ideas your site has not covered yet. This uses Google’s
        autocomplete, so it shows real phrasing but not search volume. For volume and difficulty, check a keyword tool
        before committing to a big article.
      </p>
      <form className="mb-8 flex gap-2" role="search">
        <input name="q" defaultValue={q} className={inputClass} placeholder="e.g. dog vaccination, cat litter, puppy teething" aria-label="Topic" />
        <button className={primaryBtn}>Find ideas</button>
      </form>

      {q && rows.length === 0 && <p className="text-sm text-muted">No suggestions came back. Try a broader phrase.</p>}

      {open.length > 0 && (
        <section className="mb-8">
          <h2 className="mb-2 font-display text-xl">Not covered yet ({open.length})</h2>
          <ul className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-surface">
            {open.map((r) => <Row key={r.text} r={r} />)}
          </ul>
        </section>
      )}
      {covered.length > 0 && (
        <section>
          <h2 className="mb-2 font-display text-xl">Already covered ({covered.length})</h2>
          <ul className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-surface opacity-70">
            {covered.map((r) => <Row key={r.text} r={r} />)}
          </ul>
        </section>
      )}
    </main>
  );
}
