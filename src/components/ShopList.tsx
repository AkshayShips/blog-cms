"use client";

import { useState, useSyncExternalStore } from "react";
import {
  Bed, Bone, BriefcaseMedical, Bug, ChevronDown, Cookie, Droplets, Footprints, Heart,
  LayoutGrid, Scissors, Search, Smile, ToyBrick, Trash2, Utensils, X, type LucideIcon,
} from "lucide-react";
import { Biscuit } from "@/components/Mascot";
import { amazonUrl } from "@/lib/shop/amazon";
import type { Product } from "@/lib/shop/products";

const TIER = ["", "Budget", "Mid-range", "Premium"];
const PET = { dog: "Dogs", cat: "Cats", both: "Dogs and cats" };
const STYLE: Record<string, [LucideIcon, string]> = {
  "Food": [Bone, "bg-honey"],
  "Treats and chews": [Cookie, "bg-peach"],
  "Dental care": [Smile, "bg-sky"],
  "Grooming": [Scissors, "bg-lime"],
  "Ear, eye and paw care": [Droplets, "bg-teal"],
  "Flea, tick and parasite control": [Bug, "bg-mint"],
  "First aid and health": [BriefcaseMedical, "bg-sky"],
  "Feeding and water": [Utensils, "bg-teal"],
  "Litter and clean-up": [Trash2, "bg-mint"],
  "Walking and travel": [Footprints, "bg-honey"],
  "Toys and enrichment": [ToyBrick, "bg-peach"],
  "Beds and comfort": [Bed, "bg-lime"],
};
const styleOf = (c: string): [LucideIcon, string] => STYLE[c] ?? [LayoutGrid, "bg-mist"];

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

const chip = "inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-sm font-medium";
const tone = (on: boolean) =>
  on ? `${chip} border-accent bg-accent text-on-accent` : `${chip} border-edge bg-surface hover:bg-sunken`;

export function ShopList({ products }: { products: Product[] }) {
  const [query, setQuery] = useState("");
  const [pet, setPet] = useState("all");
  const [category, setCategory] = useState("All");
  const [tier, setTier] = useState(0);
  const [sort, setSort] = useState("featured");
  const [savedOnly, setSavedOnly] = useState(false);
  const saved = parse(useSyncExternalStore(subscribe, read, () => "[]")).filter((id) =>
    products.some((p) => p.id === id),
  );

  const q = query.trim().toLowerCase();
  // Everything except the category filter, so the tile counts stay accurate.
  const pool = products.filter(
    (p) =>
      (pet === "all" || p.pet === pet || p.pet === "both") &&
      (!tier || p.tier === tier) &&
      (!savedOnly || saved.includes(p.id)) &&
      (!q || `${p.name} ${p.about} ${p.category}`.toLowerCase().includes(q)),
  );
  const shown = pool.filter((p) => category === "All" || p.category === category);
  if (sort === "name") shown.sort((a, b) => a.name.localeCompare(b.name));
  if (sort === "low") shown.sort((a, b) => a.tier - b.tier);
  if (sort === "high") shown.sort((a, b) => b.tier - a.tier);

  const categories = ["All", ...new Set(products.map((p) => p.category))];
  const filtered = q || pet !== "all" || category !== "All" || tier || savedOnly;
  const clear = () => {
    setQuery("");
    setPet("all");
    setCategory("All");
    setTier(0);
    setSavedOnly(false);
  };

  return (
    <>
      <div className="mt-8 flex flex-wrap items-center gap-3">
        <div className="relative w-full max-w-md">
          <Search aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products"
            aria-label="Search products"
            className="min-h-11 w-full rounded-xl border border-edge bg-surface pl-11 pr-4"
          />
        </div>
        <button type="button" aria-pressed={savedOnly} onClick={() => setSavedOnly(!savedOnly)} className={tone(savedOnly)}>
          <Heart aria-hidden="true" className="size-4" fill={savedOnly ? "currentColor" : "none"} />
          Saved ({saved.length})
        </button>
      </div>

      <div role="group" aria-label="Category" className="mt-5 grid grid-cols-3 gap-2 sm:grid-cols-4 lg:grid-cols-7">
        {categories.map((c) => {
          const [Icon, bg] = styleOf(c);
          const on = category === c;
          const count = c === "All" ? pool.length : pool.filter((p) => p.category === c).length;
          return (
            <button
              key={c}
              type="button"
              aria-pressed={on}
              onClick={() => setCategory(c)}
              className={`group flex flex-col items-center justify-center gap-1 rounded-2xl border p-3 text-center text-[#10201a] ${bg} ${on ? "border-accent ring-2 ring-accent" : "border-transparent hover:border-accent"}`}
            >
              <Icon aria-hidden="true" className="size-6 transition-transform group-hover:-rotate-12 group-hover:scale-110 motion-reduce:transform-none" />
              <span className="text-xs font-semibold leading-tight">{c === "All" ? "All products" : c}</span>
              <span className="text-xs">{count}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-2">
        {[["all", "All pets"], ["dog", "Dogs"], ["cat", "Cats"]].map(([value, label]) => (
          <button key={value} type="button" aria-pressed={pet === value} onClick={() => setPet(value)} className={tone(pet === value)}>
            {label}
          </button>
        ))}
        <span aria-hidden="true" className="mx-1 hidden h-6 w-px bg-line sm:block" />
        {[1, 2, 3].map((t) => (
          <button key={t} type="button" aria-pressed={tier === t} onClick={() => setTier(tier === t ? 0 : t)} className={tone(tier === t)}>
            {TIER[t]}
          </button>
        ))}
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          aria-label="Sort products"
          className="min-h-11 rounded-xl border border-edge bg-surface px-3 text-sm font-medium sm:ml-auto"
        >
          <option value="featured">Sort: Featured</option>
          <option value="name">Name: A to Z</option>
          <option value="low">Budget first</option>
          <option value="high">Premium first</option>
        </select>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3 text-sm text-muted">
        <p role="status">{shown.length === 1 ? "1 product" : `${shown.length} products`}</p>
        {filtered ? (
          <button type="button" onClick={clear} className={tone(false)}>
            <X aria-hidden="true" className="size-4" />
            Clear filters
          </button>
        ) : null}
        {savedOnly ? <p>Saved products stay in this browser only.</p> : null}
      </div>

      {shown.length === 0 ? (
        <div className="mt-4 rounded-3xl bg-mist p-8 text-center">
          <Biscuit pose="sleep" className="mx-auto w-40" />
          <p className="mt-3 font-semibold">
            {savedOnly && saved.length === 0 ? "Nothing saved yet. Tap a heart to keep a product here." : "No products match. Try another word or clear the filters."}
          </p>
        </div>
      ) : (
        <ul className="mt-4 grid items-start gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((p) => (
            <ProductCard key={p.id} p={p} saved={saved.includes(p.id)} />
          ))}
        </ul>
      )}
    </>
  );
}

function ProductCard({ p, saved }: { p: Product; saved: boolean }) {
  const [Icon, bg] = styleOf(p.category);
  return (
    <li className="card-in group flex flex-col overflow-hidden rounded-2xl border border-line bg-surface transition-[translate,border-color] duration-200 hover:-translate-y-1 hover:border-accent focus-within:border-accent motion-reduce:hover:translate-y-0">
      <div className={`relative flex h-28 items-center justify-center text-[#10201a] ${bg}`}>
        <Icon aria-hidden="true" strokeWidth={1.5} className="size-14 transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-125 motion-reduce:transform-none" />
        <span className="absolute left-3 top-3 rounded-full bg-surface px-3 py-1 text-xs font-semibold">{TIER[p.tier]}</span>
        <button
          type="button"
          aria-pressed={saved}
          aria-label={`Save ${p.name}`}
          onClick={() => toggleSaved(p.id)}
          className="absolute right-2 top-2 flex size-11 items-center justify-center rounded-full bg-surface transition-transform active:scale-90"
        >
          <Heart aria-hidden="true" className="size-5" fill={saved ? "currentColor" : "none"} />
        </button>
      </div>
      <div className="flex flex-col p-5">
        <p className="text-xs font-semibold text-forest">
          {p.category} · {PET[p.pet]}
        </p>
        <h2 className="mt-2 font-display text-xl font-bold tracking-tight">{p.name}</h2>
        <p className="mt-2 text-[0.95rem] text-muted">{p.about}</p>
        <details className="group/check mt-3 rounded-xl bg-sunken">
          <summary className="flex min-h-11 cursor-pointer items-center justify-between gap-2 px-3 text-sm font-semibold">
            Before you buy
            <ChevronDown aria-hidden="true" className="size-4 transition-transform group-open/check:rotate-180" />
          </summary>
          <p className="px-3 pb-3 text-[0.95rem]">{p.check}</p>
        </details>
        <a
          href={amazonUrl(p.name)}
          target="_blank"
          rel="sponsored nofollow noopener"
          className="mt-4 flex min-h-11 items-center justify-center rounded-full bg-accent px-5 font-semibold text-on-accent hover:brightness-110"
        >
          Buy on Amazon
          <span className="sr-only">: {p.name} (opens in a new tab)</span>
        </a>
      </div>
    </li>
  );
}
