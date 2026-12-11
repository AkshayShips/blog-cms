"use server";
import { back } from "@/lib/admin-flash";
import { requireAdmin } from "@/lib/auth";

const PATH = "/admin/newsletter";

export async function setStatus(formData: FormData) {
  let supabase;
  try {
    ({ supabase } = await requireAdmin());
  } catch {
    back(PATH, "error", "You are not signed in as an admin.");
  }
  const status = String(formData.get("status")) === "unsubscribed" ? "unsubscribed" : "subscribed";
  const { error } = await supabase.from("newsletter_subscribers").update({ status }).eq("id", String(formData.get("id") ?? ""));
  if (error) back(PATH, "error", error.message);
  back(PATH, "ok", "Updated.");
}

export async function removeSubscriber(formData: FormData) {
  let supabase;
  try {
    ({ supabase } = await requireAdmin());
  } catch {
    back(PATH, "error", "You are not signed in as an admin.");
  }
  const { error } = await supabase.from("newsletter_subscribers").delete().eq("id", String(formData.get("id") ?? ""));
  if (error) back(PATH, "error", error.message);
  back(PATH, "ok", "Subscriber deleted.");
}
