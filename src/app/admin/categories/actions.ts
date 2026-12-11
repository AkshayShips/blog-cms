"use server";
import { updateTag } from "next/cache";
import { back } from "@/lib/admin-flash";
import { requireAdmin } from "@/lib/auth";
import { slugify } from "@/lib/slug";

const PATH = "/admin/categories";

async function admin() {
  try {
    return await requireAdmin();
  } catch {
    back(PATH, "error", "You are not signed in as an admin.");
  }
}

function refresh() {
  updateTag("categories");
  updateTag("tags");
  updateTag("posts");
}

export async function saveCategory(formData: FormData) {
  const { supabase } = await admin();
  const id = String(formData.get("id") ?? "");
  const name = String(formData.get("name") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  const slug = slugify(String(formData.get("slug") ?? "") || name);
  if (!name || !slug) back(PATH, "error", "A category needs a name.");
  if (name.length > 80 || description.length > 400) back(PATH, "error", "Name or description is too long.");

  const row = { name, slug, description: description || null };
  const { error } = id
    ? await supabase.from("categories").update(row).eq("id", id)
    : await supabase.from("categories").insert(row);
  if (error) back(PATH, "error", error.code === "23505" ? "That name or slug already exists." : error.message);
  refresh();
  back(PATH, "ok", id ? "Category saved." : "Category added.");
}

export async function deleteCategory(formData: FormData) {
  const { supabase } = await admin();
  const id = String(formData.get("id") ?? "");
  const { error } = await supabase.from("categories").delete().eq("id", id);
  if (error) back(PATH, "error", error.message);
  refresh();
  back(PATH, "ok", "Category deleted. Its posts now have no category.");
}

export async function saveTag(formData: FormData) {
  const { supabase } = await admin();
  const id = String(formData.get("id") ?? "");
  const name = String(formData.get("name") ?? "").trim().replace(/^#/, "");
  const slug = slugify(name);
  if (!name || !slug) back(PATH, "error", "A tag needs a name.");
  const { error } = id
    ? await supabase.from("tags").update({ name, slug }).eq("id", id)
    : await supabase.from("tags").insert({ name, slug });
  if (error) back(PATH, "error", error.code === "23505" ? "That tag already exists." : error.message);
  refresh();
  back(PATH, "ok", "Tag saved.");
}

export async function deleteTag(formData: FormData) {
  const { supabase } = await admin();
  const { error } = await supabase.from("tags").delete().eq("id", String(formData.get("id") ?? ""));
  if (error) back(PATH, "error", error.message);
  refresh();
  back(PATH, "ok", "Tag deleted.");
}
