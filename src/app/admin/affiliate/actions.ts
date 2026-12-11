"use server";
import { back } from "@/lib/admin-flash";
import { requireAdmin } from "@/lib/auth";
import { slugify } from "@/lib/slug";

const PATH = "/admin/affiliate";

export async function saveProduct(formData: FormData) {
  let supabase;
  try {
    ({ supabase } = await requireAdmin());
  } catch {
    back(PATH, "error", "You are not signed in as an admin.");
  }
  const id = String(formData.get("id") ?? "");
  const get = (k: string, max: number) => String(formData.get(k) ?? "").trim().slice(0, max);
  const name = get("name", 120);
  const url = get("url", 1000);
  if (!name) back(PATH, "error", "A product needs a name.");
  if (!/^https?:\/\//.test(url)) back(PATH, "error", "The affiliate link must start with https://");
  const pet = get("pet", 10);
  if (!["dog", "cat", "both"].includes(pet)) back(PATH, "error", "Pick dog, cat or both.");

  const row = {
    name,
    slug: slugify(get("slug", 80) || name),
    merchant: get("merchant", 60) || "Amazon",
    url,
    image_url: get("image_url", 500) || null,
    price_text: get("price_text", 40) || null,
    description: get("description", 600) || null,
    badge: get("badge", 40) || null,
    cta_label: get("cta_label", 40) || "Check price",
    pet,
    active: formData.get("active") === "on",
  };
  const { error } = id
    ? await supabase.from("affiliate_products").update(row).eq("id", id)
    : await supabase.from("affiliate_products").insert(row);
  if (error) back(PATH, "error", error.code === "23505" ? "That slug is already used." : error.message);
  back(PATH, "ok", id ? "Product saved." : "Product added.");
}

export async function deleteProduct(formData: FormData) {
  let supabase;
  try {
    ({ supabase } = await requireAdmin());
  } catch {
    back(PATH, "error", "You are not signed in as an admin.");
  }
  const { error } = await supabase.from("affiliate_products").delete().eq("id", String(formData.get("id") ?? ""));
  if (error) back(PATH, "error", error.message);
  back(PATH, "ok", "Product deleted.");
}
