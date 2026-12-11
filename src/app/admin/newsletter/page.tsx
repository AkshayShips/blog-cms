import { removeSubscriber, setStatus } from "./actions";
import { Flash } from "@/components/admin/Flash";
import { secondaryBtn } from "@/components/admin/ui";
import { formatDate } from "@/lib/format";
import { createClient } from "@/lib/supabase/server";

export default async function NewsletterPage(props: PageProps<"/admin/newsletter">) {
  const sp = await props.searchParams;
  const supabase = await createClient();
  const { data } = await supabase
    .from("newsletter_subscribers")
    .select("id, email, status, source, created_at")
    .order("created_at", { ascending: false })
    .limit(500);
  const active = (data ?? []).filter((s) => s.status === "subscribed").length;

  return (
    <main className="mx-auto w-full max-w-4xl px-4 py-8">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl">Newsletter</h1>
          <p className="mt-1 text-sm text-muted">{active} subscribed. Visitors join with the form in the site footer.</p>
        </div>
        <a href="/admin/newsletter/export" className={secondaryBtn}>Download CSV</a>
      </div>
      <Flash ok={typeof sp.ok === "string" ? sp.ok : undefined} error={typeof sp.error === "string" ? sp.error : undefined} />

      <p className="mb-6 rounded-xl bg-sunken px-4 py-3 text-sm text-muted">
        This collects and manages the list. Sending issues needs an email service (for example Resend, Brevo or Beehiiv
        free plans). Download the CSV to import there. Every email must include an unsubscribe link, and readers in the
        UK and EU must have actively agreed to receive it.
      </p>

      <ul className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-surface text-sm">
        {(data ?? []).map((s) => (
          <li key={s.id} className="flex flex-wrap items-center gap-x-4 gap-y-1 px-4 py-2.5">
            <span className="min-w-0 flex-1 truncate">{s.email}</span>
            <span className="text-xs text-muted">{s.source ?? "site"} · {formatDate(s.created_at)}</span>
            <form action={setStatus}>
              <input type="hidden" name="id" value={s.id} />
              <input type="hidden" name="status" value={s.status === "subscribed" ? "unsubscribed" : "subscribed"} />
              <button className="text-xs hover:underline">{s.status === "subscribed" ? "Unsubscribe" : "Resubscribe"}</button>
            </form>
            <form action={removeSubscriber}>
              <input type="hidden" name="id" value={s.id} />
              <button className="text-xs text-emergency hover:underline">Delete</button>
            </form>
          </li>
        ))}
        {(data ?? []).length === 0 && <li className="px-4 py-4 text-muted">No subscribers yet.</li>}
      </ul>
    </main>
  );
}
