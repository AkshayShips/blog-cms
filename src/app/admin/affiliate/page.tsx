import { deleteProduct, saveProduct } from "./actions";
import { CopyButton } from "@/components/admin/CopyButton";
import { Flash } from "@/components/admin/Flash";
import { hintClass, inputClass, labelClass, primaryBtn, secondaryBtn } from "@/components/admin/ui";
import { createClient } from "@/lib/supabase/server";

type P = { id: string; name: string; slug: string; merchant: string; url: string; image_url: string | null; price_text: string | null; description: string | null; badge: string | null; cta_label: string; pet: string; active: boolean; clicks: number };

function Fields({ p }: { p?: P }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <div><label className={labelClass}>Product name</label><input name="name" defaultValue={p?.name} className={inputClass} required /></div>
      <div><label className={labelClass}>Merchant</label><input name="merchant" defaultValue={p?.merchant ?? "Amazon"} className={inputClass} /></div>
      <div className="sm:col-span-2"><label className={labelClass}>Your affiliate link</label><input name="url" defaultValue={p?.url} className={inputClass} placeholder="https://..." required /></div>
      <div><label className={labelClass}>Price text</label><input name="price_text" defaultValue={p?.price_text ?? ""} className={inputClass} placeholder="From $24" /></div>
      <div>
        <label className={labelClass}>For</label>
        <select name="pet" defaultValue={p?.pet ?? "both"} className={inputClass}>
          <option value="both">Dogs and cats</option><option value="dog">Dogs</option><option value="cat">Cats</option>
        </select>
      </div>
      <div className="sm:col-span-2"><label className={labelClass}>Why you recommend it</label><textarea name="description" defaultValue={p?.description ?? ""} rows={2} className={inputClass} /></div>
      <div><label className={labelClass}>Image URL</label><input name="image_url" defaultValue={p?.image_url ?? ""} className={inputClass} placeholder="From the Media library" /></div>
      <div><label className={labelClass}>Button text</label><input name="cta_label" defaultValue={p?.cta_label ?? "Check price"} className={inputClass} /></div>
      <div><label className={labelClass}>Badge (optional)</label><input name="badge" defaultValue={p?.badge ?? ""} className={inputClass} placeholder="Only if it is true" /></div>
      <div><label className={labelClass}>Link slug</label><input name="slug" defaultValue={p?.slug} className={inputClass} placeholder="auto from name" /></div>
      <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="active" defaultChecked={p?.active ?? true} /> Active</label>
    </div>
  );
}

export default async function AffiliatePage(props: PageProps<"/admin/affiliate">) {
  const sp = await props.searchParams;
  const supabase = await createClient();
  const { data } = await supabase.from("affiliate_products").select("*").order("created_at", { ascending: false }).returns<P[]>();

  return (
    <main className="mx-auto w-full max-w-4xl px-4 py-8">
      <h1 className="font-display text-3xl">Affiliate products</h1>
      <p className="mb-6 mt-1 text-sm text-muted">
        Save each product once, then link to it from any guide as <code>/go/product-slug</code>. Clicks are counted and
        you can change the destination later without editing articles. Those links are marked as sponsored automatically.
      </p>
      <Flash ok={typeof sp.ok === "string" ? sp.ok : undefined} error={typeof sp.error === "string" ? sp.error : undefined} />

      <ul className="mb-8 space-y-4">
        {(data ?? []).map((p) => (
          <li key={p.id} className="rounded-2xl border border-line bg-surface p-4">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-sm">
              <span className="font-medium">{p.name} <span className="font-normal text-muted">· {p.clicks} clicks</span></span>
              <CopyButton text={`[${p.cta_label}: ${p.name}](/go/${p.slug})`} label={`Copy /go/${p.slug} link`} />
            </div>
            <form action={saveProduct}>
              <input type="hidden" name="id" value={p.id} />
              <Fields p={p} />
              <button className={`${secondaryBtn} mt-3`}>Save changes</button>
            </form>
            <form action={deleteProduct} className="mt-2">
              <input type="hidden" name="id" value={p.id} />
              <button className="text-xs text-emergency hover:underline">Delete product</button>
            </form>
          </li>
        ))}
        {(data ?? []).length === 0 && <li className="text-sm text-muted">No products yet.</li>}
      </ul>

      <section className="rounded-xl border border-dashed border-line p-4">
        <h2 className="mb-3 font-display text-xl">Add a product</h2>
        <form action={saveProduct}>
          <Fields />
          <button className={`${primaryBtn} mt-3`}>Add product</button>
        </form>
        <p className={hintClass}>
          Join the program first (Amazon Associates, Chewy, etc.) and follow its rules. Say clearly on the page that you
          earn a commission. Amazon forbids showing live prices you did not fetch from their API, so keep price text general.
        </p>
      </section>
    </main>
  );
}
