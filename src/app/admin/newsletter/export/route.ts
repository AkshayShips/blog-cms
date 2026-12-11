// CSV download of subscribed addresses, for importing into an email service.
import { getAdmin } from "@/lib/auth";

export async function GET() {
  const { supabase, isAdmin } = await getAdmin();
  if (!isAdmin) return new Response("Not authorized", { status: 401 });
  const { data } = await supabase
    .from("newsletter_subscribers")
    .select("email, source, created_at")
    .eq("status", "subscribed")
    .order("created_at");
  const esc = (v: string | null) => `"${(v ?? "").replace(/"/g, '""')}"`;
  const csv = ["email,source,subscribed_at", ...(data ?? []).map((r) => [esc(r.email), esc(r.source), esc(r.created_at)].join(","))].join("\n");
  return new Response(csv, {
    headers: { "Content-Type": "text/csv; charset=utf-8", "Content-Disposition": 'attachment; filename="subscribers.csv"', "Cache-Control": "no-store" },
  });
}
