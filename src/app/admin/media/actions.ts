"use server";
import { back } from "@/lib/admin-flash";
import { requireAdmin } from "@/lib/auth";

const PATH = "/admin/media";

export async function saveAlt(formData: FormData) {
  let supabase;
  try {
    ({ supabase } = await requireAdmin());
  } catch {
    back(PATH, "error", "You are not signed in as an admin.");
  }
  const alt = String(formData.get("alt") ?? "").trim().slice(0, 200) || null;
  const { error } = await supabase.from("media").update({ alt }).eq("id", String(formData.get("id") ?? ""));
  if (error) back(PATH, "error", error.message);
  back(PATH, "ok", "Alt text saved.");
}

export async function deleteMedia(formData: FormData) {
  let supabase;
  try {
    ({ supabase } = await requireAdmin());
  } catch {
    back(PATH, "error", "You are not signed in as an admin.");
  }
  const id = String(formData.get("id") ?? "");
  const path = String(formData.get("path") ?? "");
  await supabase.storage.from("media").remove([path]);
  const { error } = await supabase.from("media").delete().eq("id", id);
  if (error) back(PATH, "error", error.message);
  back(PATH, "ok", "Image deleted. Posts that used it will show a broken image until you replace it.");
}
