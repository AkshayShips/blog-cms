"use server";
import { updateTag } from "next/cache";
import { back } from "@/lib/admin-flash";
import { requireAdmin } from "@/lib/auth";

const PATH = "/admin/settings";

export async function saveSettings(formData: FormData) {
  let supabase;
  try {
    ({ supabase } = await requireAdmin());
  } catch {
    back(PATH, "error", "You are not signed in as an admin.");
  }
  const get = (k: string, max: number) => String(formData.get(k) ?? "").trim().slice(0, max);
  const email = get("contactEmail", 200);
  if (email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) back(PATH, "error", "That email address does not look right.");

  const rows = [
    { key: "site", value: { contactEmail: email } },
    { key: "affiliate", value: { disclosure: get("disclosure", 800) } },
  ];
  const { error } = await supabase.from("site_settings").upsert(rows.map((r) => ({ ...r, updated_at: new Date().toISOString() })));
  if (error) back(PATH, "error", error.message);
  updateTag("settings");
  back(PATH, "ok", "Settings saved.");
}
