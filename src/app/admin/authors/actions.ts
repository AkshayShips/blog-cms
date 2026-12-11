"use server";
import { updateTag } from "next/cache";
import { back } from "@/lib/admin-flash";
import { requireAdmin } from "@/lib/auth";
import { slugify } from "@/lib/slug";

const PATH = "/admin/authors";

export async function saveAuthor(formData: FormData) {
  let supabase;
  try {
    ({ supabase } = await requireAdmin());
  } catch {
    back(PATH, "error", "You are not signed in as an admin.");
  }
  const id = String(formData.get("id") ?? "");
  const name = String(formData.get("name") ?? "").trim();
  const role = String(formData.get("role") ?? "writer");
  const clean = (k: string, max: number) => String(formData.get(k) ?? "").trim().slice(0, max) || null;
  if (!name) back(PATH, "error", "An author needs a name.");
  if (!["writer", "editor", "vet_reviewer"].includes(role)) back(PATH, "error", "Invalid role.");

  const row = {
    name: name.slice(0, 100),
    slug: slugify(String(formData.get("slug") ?? "") || name),
    role,
    credentials: clean("credentials", 200),
    bio: clean("bio", 1000),
    avatar_url: clean("avatar_url", 500),
    website_url: clean("website_url", 300),
  };
  const { error } = id
    ? await supabase.from("authors").update(row).eq("id", id)
    : await supabase.from("authors").insert(row);
  if (error) back(PATH, "error", error.code === "23505" ? "That slug is already used." : error.message);
  updateTag("posts");
  back(PATH, "ok", id ? "Author saved." : "Author added.");
}

export async function deleteAuthor(formData: FormData) {
  let supabase;
  try {
    ({ supabase } = await requireAdmin());
  } catch {
    back(PATH, "error", "You are not signed in as an admin.");
  }
  const { error } = await supabase.from("authors").delete().eq("id", String(formData.get("id") ?? ""));
  if (error) back(PATH, "error", error.message);
  updateTag("posts");
  back(PATH, "ok", "Author deleted.");
}
