"use client";

import { useState, useSyncExternalStore, type ReactNode } from "react";
import { Check, Copy, Plus, Search, X } from "lucide-react";
import { AisleArt, ShopRoom } from "@/components/ShopRoom";
import { amazonUrl } from "@/lib/shop/amazon";
import type { Product } from "@/lib/shop/products";

const TIER = ["", "Budget", "Mid-range", "Premium"];
const PET = { dog: "For dogs", cat: "For cats", both: "For dogs and cats" };

// Saved products live in this browser only.
const KEY = "pawpath-saved";
let memory = "[]";
const listeners = new Set<() => void>();
const read = () => {
  try {
    return localStorage.getItem(KEY) ?? "[]";
  } catch {
    return memory;
  }
};
const subscribe = (fn: () => void) => {
  listeners.add(fn);
  window.addEventListener("storage", fn);
  return () => {
    listeners.delete(fn);
    window.removeEventListener("storage", fn);
  };
};
function parse(raw: string): string[] {
  try {
    const v = JSON.parse(raw);
    return Array.isArray(v) ? v : [];
  } catch {
    return [];
  }
}
function toggleSaved(id: string) {
  const list = parse(read());
  memory = JSON.stringify(list.includes(id) ? list.filter((x) => x !== id) : [...list, id]);
  try {
    localStorage.setItem(KEY, memory);
  } catch {}
  listeners.forEach((fn) => fn());
}

const row = "flex min-h-11 shrink-0 items-center justify-between gap-3 whitespace-nowrap rounded-md px-3 text-left text-[0.95rem] lg:whitespace-normal";
const pick = (on: boolean) => `${row} ${on ? "bg-cobalt font-semibold text-white" : "hover:bg-white"}`;
const seg = (on: boolean) =>
  `min-h-11 flex-1 px-3 text-sm font-semibold ${on ? "bg-navy text-white" : "bg-white hover:bg-shelf"}`;
const segBox = "flex divide-x-2 divide-navy overflow-hidden rounded-md border-2 border-navy";

export function ShopList({ products, note }: { products: Product[]; note: ReactNode }) {
  const [query, setQuery] = useState("");
  const [pet, setPet] = useState("all");
  const [category, setCategory] = useState("All");
  const [tier, setTier] = useState(0);
  const [sort, setSort] = useState("aisle");
  const saved = parse(useSyncExternalStore(subscribe, read, () => "[]")).filter((id) =>
    products.some((p) => p.id === id),
  );

  const q = query.trim().toLowerCase();
  // Everything except the aisle filter, so the aisle counts stay accurate.
  const pool = products.filter(
    (p) =>
      (pet === "all" || p.pet === pet || p.pet === "both") &&
      (!tier || p.tier === tier) &&
      (!q || `${p.name} ${p.about} ${p.category}`.toLowerCase().includes(q)),
  );
  const shown = pool.filter((p) => category === "All" || p.category === category);
  if (sort === "name") shown.sort((a, b) => a.name.localeCompare(b.name));
  if (sort === "low") shown.sort((a, b) => a.tier - b.tier);
  if (sort === "high") shown.sort((a, b) => b.tier - a.tier);

  const aisles = [...new Set(products.map((p) => p.category))];
  const shelves: [string, Product[]][] =
    sort === "aisle"
      ? aisles.map((c): [string, Product[]] => [c, shown.filter((p) => p.category === c)]).filter(([, l]) => l.length)
      : [["All matching products", shown]];
  const filtered = q || pet !== "all" || category !== "All" || tier;
  const clear = () => {
    setQuery("");
    setPet("all");
    setCategory("All");
    setTier(0);
  };

  const counts = Object.fromEntries(aisles.map((c) => [c, pool.filter((p) => p.category === c).length]));
  const pickFromRoom = (c: string) => {
    setCategory(category === c ? "All" : c);
    if (category !== c) requestAnimationFrame(() => document.getElementById("shelves")?.scrollIntoView());
  };

  return (
    <>
      <div className="shop-mast bg-cobalt text-white">
        <div className="mx-auto w-full max-w-6xl px-4 py-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h1 className="sign text-[clamp(2.75rem,7vw,5rem)]">What does your pet need?</h1>
            <div className="relative w-full max-w-sm">
              <Search aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-cobalt" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && document.getElementById("shelves")?.scrollIntoView()}
                placeholder="Or search: “harness”"
                aria-label="Search products"
                className="min-h-12 w-full rounded-md bg-white pl-12 pr-4 text-navy"
              />
            </div>
          </div>
          <ShopRoom pet={pet} active={category} counts={counts} onPet={setPet} onPick={pickFromRoom} />
          <div className="mt-6">{note}</div>
        </div>
      </div>

      <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 py-10 lg:grid-cols-[15rem_minmax(0,1fr)]">
        <aside className="min-w-0 space-y-5 lg:sticky lg:top-20 lg:max-h-[calc(100vh-6rem)] lg:self-start lg:overflow-y-auto lg:p-1">
          <div role="group" aria-label="Pet" className={segBox}>
            {[["all", "Both"], ["dog", "Dogs"], ["cat", "Cats"]].map(([value, label]) => (
              <button key={value} type="button" aria-pressed={pet === value} onClick={() => setPet(value)} className={seg(pet === value)}>
                {label}
              </button>
            ))}
          </div>
          <div role="group" aria-label="Price range" className={segBox}>
            {[1, 2, 3].map((t) => (
              <button key={t} type="button" aria-pressed={tier === t} onClick={() => setTier(tier === t ? 0 : t)} className={seg(tier === t)}>
                {["", "Budget", "Mid", "Premium"][t]}
              </button>
            ))}
          </div>
          <div role="group" aria-label="Aisle" className="flex gap-1 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0">
            {["All", ...aisles].map((c) => (
              <button key={c} type="button" aria-pressed={category === c} onClick={() => setCategory(c)} className={pick(category === c)}>
                <span>{c === "All" ? "Every aisle" : c}</span>
                <span className="text-sm tabular-nums">{c === "All" ? pool.length : pool.filter((p) => p.category === c).length}</span>
              </button>
            ))}
          </div>
        </aside>

        <div id="shelves" className="min-w-0 scroll-mt-20">
          <div className="flex flex-wrap items-center gap-3">
            <p role="status" className="mr-auto text-sm">
              {shown.length === 1 ? "1 product" : `${shown.length} products`}
            </p>
            {filtered ? (
              <button type="button" onClick={clear} className="min-h-11 text-sm font-semibold underline">
                Clear filters
              </button>
            ) : null}
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              aria-label="Sort products"
              className="min-h-11 rounded-md border-2 border-navy bg-white px-2 text-sm font-semibold"
            >
              <option value="aisle">By aisle</option>
              <option value="name">Name: A to Z</option>
              <option value="low">Budget first</option>
              <option value="high">Premium first</option>
            </select>
          </div>

          {shown.length === 0 ? (
            <p className="mt-6 rounded-md bg-white p-8 font-semibold">
              No products match. Try another word or clear the filters.
            </p>
          ) : (
            shelves.map(([name, list]) => (
              <section key={name} className="mt-8">
                <h2 className="sign flex items-end gap-3 border-b-4 border-navy pb-2 text-4xl sm:text-5xl">
                  <AisleArt name={name} className="size-14 shrink-0" />
                  {name}
                </h2>
                <ul className="mt-5 grid gap-4 sm:grid-cols-2">
                  {list.map((p) => (
                    <ProductTag key={p.id} p={p} saved={saved.includes(p.id)} />
                  ))}
                </ul>
              </section>
            ))
          )}
        </div>
      </div>
      <Kit items={saved.map((id) => products.find((p) => p.id === id)!)} />
    </>
  );
}

function Kit({ items }: { items: Product[] }) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState("");
  if (!items.length) return null;
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(items.map((p) => `${p.name}: ${amazonUrl(p.name)}`).join("\n"));
      setCopied("Copied");
    } catch {
      setCopied("Copy blocked by your browser");
    }
  };
  return (
    <div className="sticky bottom-0 z-20 px-3 pb-3">
      <div className="mx-auto max-w-2xl overflow-hidden rounded-md border-2 border-navy bg-white">
        <button key={items.length} type="button" aria-expanded={open} onClick={() => setOpen(!open)} className="kit-bump flex min-h-14 w-full items-center justify-between gap-3 bg-butter px-4 text-left font-semibold">
          <span>My kit: {items.length === 1 ? "1 thing" : `${items.length} things`}</span>
          <span className="underline">{open ? "Close" : "View list"}</span>
        </button>
        {open ? (
          <div className="p-3">
            <ul className="max-h-[40vh] divide-y divide-line overflow-y-auto">
              {items.map((p) => (
                <li key={p.id} className="flex items-center gap-2 py-1">
                  <AisleArt name={p.category} className="size-9 shrink-0" />
                  <a href={amazonUrl(p.name)} target="_blank" rel="sponsored nofollow noopener" className="min-w-0 flex-1 text-sm font-semibold underline">
                    {p.name}
                  </a>
                  <button type="button" aria-label={`Remove ${p.name}`} onClick={() => toggleSaved(p.id)} className="flex size-11 shrink-0 items-center justify-center rounded-md hover:bg-shelf">
                    <X aria-hidden="true" className="size-4" />
                  </button>
                </li>
              ))}
            </ul>
            <div className="mt-2 flex flex-wrap items-center gap-3">
              <button type="button" onClick={copy} className="inline-flex min-h-11 items-center gap-2 rounded-md bg-cobalt px-4 text-sm font-semibold text-white">
                <Copy aria-hidden="true" className="size-4" /> Copy list with links
              </button>
              <p role="status" className="text-sm">{copied || "Your kit stays in this browser only."}</p>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}

function ProductTag({ p, saved }: { p: Product; saved: boolean }) {
  return (
    <li className="tag flex flex-col bg-white p-5">
      <span aria-hidden="true" className="tag-hole mx-auto block" />
      <AisleArt name={p.category} className="mx-auto mt-2 size-24" />
      <h3 className="sign mt-3 text-[1.75rem]">{p.name}</h3>
      <p className="mt-2 text-sm font-semibold text-cobalt">
        {PET[p.pet]}, {TIER[p.tier].toLowerCase()}
      </p>
      <p className="mt-2 text-[0.95rem]">{p.about}</p>
      <div className="mt-auto pt-4">
        <details className="group border-t-2 border-dashed border-cobalt">
          <summary className="flex min-h-11 cursor-pointer items-center justify-between gap-2 text-sm font-semibold">
            Before you buy
            <Plus aria-hidden="true" className="size-4 transition-transform group-open:rotate-45" />
          </summary>
          <p className="pb-3 text-[0.95rem]">{p.check}</p>
        </details>
        <button
          type="button"
          aria-pressed={saved}
          onClick={() => toggleSaved(p.id)}
          className={`mb-2 flex min-h-12 w-full items-center justify-center gap-2 rounded-md border-2 border-navy font-semibold active:scale-[0.98] ${saved ? "bg-butter" : "bg-white hover:bg-shelf"}`}
        >
          {saved ? <Check aria-hidden="true" className="size-4" /> : <Plus aria-hidden="true" className="size-4" />}
          {saved ? "In my kit" : "Add to my kit"}
          <span className="sr-only">: {p.name}</span>
        </button>
        <a
          href={amazonUrl(p.name)}
          target="_blank"
          rel="sponsored nofollow noopener"
          className="flex min-h-12 items-center justify-center rounded-md bg-cobalt px-5 font-semibold text-white hover:bg-navy"
        >
          Buy on Amazon
          <span className="sr-only">: {p.name} (opens in a new tab)</span>
        </a>
      </div>
    </li>
  );
}
