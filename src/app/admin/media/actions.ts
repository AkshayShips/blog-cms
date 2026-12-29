"use server";
import { back } from "@/lib/admin-flash";
import { requireAdmin } from "@/lib/auth";
import { publishedImages } from "@/lib/media-library";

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
  // Look the file up from the record, not from the form, then refuse to delete a picture readers can see.
  const { data: row } = await supabase.from("media").select("path, url").eq("id", id).single();
  if (!row) back(PATH, "error", "That image is no longer in the list.");
  const used = await publishedImages(supabase);
  if (!used) back(PATH, "error", "Could not check where the image is used. Try again.");
  if (used.has(row.url)) back(PATH, "error", "A published article uses this image. Replace it there first.");
  const inArticles = row.path.startsWith("blog-images/");
  await supabase.storage.from(inArticles ? "blog-images" : "media").remove([inArticles ? row.path.slice("blog-images/".length) : row.path]);
  const { error } = await supabase.from("media").delete().eq("id", id);
  if (error) back(PATH, "error", error.message);
  back(PATH, "ok", "Image deleted. Posts that used it will show a broken image until you replace it.");
}
