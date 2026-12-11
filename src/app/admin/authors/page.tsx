import { deleteAuthor, saveAuthor } from "./actions";
import { Flash } from "@/components/admin/Flash";
import { hintClass, inputClass, labelClass, primaryBtn, secondaryBtn } from "@/components/admin/ui";
import { createClient } from "@/lib/supabase/server";

function Fields({ a }: { a?: { name: string; slug: string; role: string; credentials: string | null; bio: string | null; avatar_url: string | null; website_url: string | null } }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <div><label className={labelClass}>Name</label><input name="name" defaultValue={a?.name} className={inputClass} required /></div>
      <div>
        <label className={labelClass}>Role</label>
        <select name="role" defaultValue={a?.role ?? "writer"} className={inputClass}>
          <option value="writer">Writer</option>
          <option value="editor">Editor</option>
          <option value="vet_reviewer">Veterinary reviewer</option>
        </select>
      </div>
      <div className="sm:col-span-2">
        <label className={labelClass}>Credentials</label>
        <input name="credentials" defaultValue={a?.credentials ?? ""} className={inputClass} placeholder="Leave empty unless real and checkable" />
      </div>
      <div className="sm:col-span-2"><label className={labelClass}>Short bio</label><textarea name="bio" defaultValue={a?.bio ?? ""} rows={3} className={inputClass} /></div>
      <div><label className={labelClass}>Photo URL</label><input name="avatar_url" defaultValue={a?.avatar_url ?? ""} className={inputClass} placeholder="From the Media library" /></div>
      <div><label className={labelClass}>Website or social link</label><input name="website_url" defaultValue={a?.website_url ?? ""} className={inputClass} /></div>
      <div><label className={labelClass}>Slug</label><input name="slug" defaultValue={a?.slug} className={inputClass} placeholder="auto from name" /></div>
    </div>
  );
}

export default async function AuthorsPage(props: PageProps<"/admin/authors">) {
  const sp = await props.searchParams;
  const supabase = await createClient();
  const { data } = await supabase.from("authors").select("*").order("created_at");

  return (
    <main className="mx-auto w-full max-w-4xl px-4 py-8">
      <h1 className="font-display text-3xl">Authors</h1>
      <p className="mb-6 mt-1 text-sm text-muted">
        Real people behind the guides build trust with readers and with Google. Only add a veterinary reviewer who has
        actually reviewed the content, and only list credentials you can prove.
      </p>
      <Flash ok={typeof sp.ok === "string" ? sp.ok : undefined} error={typeof sp.error === "string" ? sp.error : undefined} />

      <ul className="mb-8 space-y-4">
        {(data ?? []).map((a) => (
          <li key={a.id} className="rounded-2xl border border-line bg-surface p-4">
            <form action={saveAuthor}>
              <input type="hidden" name="id" value={a.id} />
              <Fields a={a} />
              <button className={`${secondaryBtn} mt-3`}>Save changes</button>
            </form>
            <form action={deleteAuthor} className="mt-2">
              <input type="hidden" name="id" value={a.id} />
              <button className="text-xs text-emergency hover:underline">Delete author</button>
            </form>
          </li>
        ))}
        {(data ?? []).length === 0 && <li className="text-sm text-muted">No authors yet. Add yourself first.</li>}
      </ul>

      <section className="rounded-xl border border-dashed border-line p-4">
        <h2 className="mb-3 font-display text-xl">Add an author</h2>
        <form action={saveAuthor}>
          <Fields />
          <button className={`${primaryBtn} mt-3`}>Add author</button>
        </form>
        <p className={hintClass}>Pick an author on each post (byline and reviewer) from the post editor.</p>
      </section>
    </main>
  );
}
