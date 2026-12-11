import { deleteCategory, deleteTag, saveCategory, saveTag } from "./actions";
import { Flash } from "@/components/admin/Flash";
import { hintClass, inputClass, labelClass, primaryBtn, secondaryBtn } from "@/components/admin/ui";
import { createClient } from "@/lib/supabase/server";

export default async function CategoriesPage(props: PageProps<"/admin/categories">) {
  const sp = await props.searchParams;
  const supabase = await createClient();
  const [cats, tags, posts, links] = await Promise.all([
    supabase.from("categories").select("id, name, slug, description").order("name"),
    supabase.from("tags").select("id, name, slug").order("name"),
    supabase.from("posts").select("category_id"),
    supabase.from("post_tags").select("tag_id"),
  ]);
  const catCount = new Map<string, number>();
  for (const p of posts.data ?? []) if (p.category_id) catCount.set(p.category_id, (catCount.get(p.category_id) ?? 0) + 1);
  const tagCount = new Map<string, number>();
  for (const l of links.data ?? []) tagCount.set(l.tag_id, (tagCount.get(l.tag_id) ?? 0) + 1);

  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-8">
      <h1 className="font-display text-3xl">Categories and tags</h1>
      <p className="mb-6 mt-1 text-sm text-muted">
        Categories are the main sections of the site (keep it to 5 to 10). Tags are small cross-links between guides.
      </p>
      <Flash ok={typeof sp.ok === "string" ? sp.ok : undefined} error={typeof sp.error === "string" ? sp.error : undefined} />

      <section className="mb-10">
        <h2 className="mb-3 font-display text-xl">Categories</h2>
        <ul className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-surface">
          {(cats.data ?? []).map((c) => (
            <li key={c.id} className="p-4">
              <form action={saveCategory} className="grid gap-3 sm:grid-cols-[1fr_1fr_2fr_auto] sm:items-end">
                <input type="hidden" name="id" value={c.id} />
                <div><label className={labelClass}>Name</label><input name="name" defaultValue={c.name} className={inputClass} required /></div>
                <div><label className={labelClass}>Slug</label><input name="slug" defaultValue={c.slug} className={inputClass} /></div>
                <div><label className={labelClass}>Description</label><input name="description" defaultValue={c.description ?? ""} className={inputClass} /></div>
                <div className="flex gap-2">
                  <button className={secondaryBtn}>Save</button>
                </div>
              </form>
              <form action={deleteCategory} className="mt-2 flex items-center gap-3 text-xs text-muted">
                <input type="hidden" name="id" value={c.id} />
                {catCount.get(c.id) ?? 0} posts
                <button className="text-emergency hover:underline">Delete</button>
              </form>
            </li>
          ))}
        </ul>
        <form action={saveCategory} className="mt-4 grid gap-3 rounded-xl border border-dashed border-line p-4 sm:grid-cols-[1fr_2fr_auto] sm:items-end">
          <div><label className={labelClass}>New category</label><input name="name" className={inputClass} required placeholder="Dog nutrition" /></div>
          <div><label className={labelClass}>Description</label><input name="description" className={inputClass} placeholder="Shown on the category page" /></div>
          <button className={primaryBtn}>Add category</button>
        </form>
        <p className={hintClass}>Changing a slug changes the category URL. Do that early, before the site is indexed.</p>
      </section>

      <section>
        <h2 className="mb-3 font-display text-xl">Tags</h2>
        <ul className="flex flex-wrap gap-2">
          {(tags.data ?? []).map((t) => (
            <li key={t.id} className="flex items-center gap-1 rounded-full border border-line bg-surface py-1 pl-3 pr-1 text-sm">
              <form action={saveTag} className="flex items-center gap-1">
                <input type="hidden" name="id" value={t.id} />
                <input name="name" defaultValue={t.name} aria-label="Tag name" className="w-28 bg-transparent outline-none" />
                <span className="text-xs text-muted">{tagCount.get(t.id) ?? 0}</span>
                <button className="rounded-full px-2 text-xs text-accent hover:bg-sunken">Save</button>
              </form>
              <form action={deleteTag}>
                <input type="hidden" name="id" value={t.id} />
                <button aria-label={`Delete tag ${t.name}`} className="rounded-full px-2 text-emergency hover:bg-sunken">×</button>
              </form>
            </li>
          ))}
        </ul>
        <form action={saveTag} className="mt-4 flex max-w-sm gap-2">
          <input name="name" className={inputClass} placeholder="New tag" required />
          <button className={primaryBtn}>Add</button>
        </form>
      </section>
    </main>
  );
}
