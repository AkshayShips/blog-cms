"use server";
import { back } from "@/lib/admin-flash";
import { requireAdmin } from "@/lib/auth";
import { submitIndexNow } from "@/lib/seo/indexnow";
import { siteUrl } from "@/lib/site";

const PATH = "/admin/indexing";

export async function submitAll() {
  let supabase;
  try {
    ({ supabase } = await requireAdmin());
  } catch {
    back(PATH, "error", "You are not signed in as an admin.");
  }
  const { data } = await supabase.from("posts").select("slug").eq("status", "published");
  const paths = ["/", "/dogs", "/cats", ...(data ?? []).map((p) => `/blog/${p.slug}`)];
  const result = await submitIndexNow(paths);
  await supabase.from("indexing_log").insert(
    paths.map((p) => ({ url: `${siteUrl()}${p}`, engine: "IndexNow (Bing and others)", ok: result.ok, detail: result.detail })),
  );
  back(PATH, result.ok ? "ok" : "error", result.ok ? `Sent ${paths.length} URLs. ${result.detail}` : result.detail);
}

export async function submitOne(formData: FormData) {
  let supabase;
  try {
    ({ supabase } = await requireAdmin());
  } catch {
    back(PATH, "error", "You are not signed in as an admin.");
  }
  const path = String(formData.get("path") ?? "");
  if (!path.startsWith("/")) back(PATH, "error", "Enter a path that starts with /");
  const result = await submitIndexNow([path]);
  await supabase.from("indexing_log").insert({ url: `${siteUrl()}${path}`, engine: "IndexNow (Bing and others)", ok: result.ok, detail: result.detail });
  back(PATH, result.ok ? "ok" : "error", result.detail);
}
