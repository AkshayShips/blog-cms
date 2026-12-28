"use client";

import { useState } from "react";
import { amazonUrl } from "@/lib/shop/amazon";
import type { Product } from "@/lib/shop/products";

const TIER = ["", "Budget", "Mid-range", "Premium"];
const PET = { dog: "Dogs", cat: "Cats", both: "Dogs and cats" };
const chip = "min-h-11 rounded-full border px-4 text-sm font-medium";

export function ShopList({ products }: { products: Product[] }) {
  const [query, setQuery] = useState("");
  const [pet, setPet] = useState("all");
  const [category, setCategory] = useState("All");
  const categories = ["All", ...new Set(products.map((p) => p.category))];
  const q = query.trim().toLowerCase();
  const shown = products.filter(
    (p) =>
      (pet === "all" || p.pet === pet || p.pet === "both") &&
      (category === "All" || p.category === category) &&
      (!q || `${p.name} ${p.about}`.toLowerCase().includes(q)),
  );
  const tone = (on: boolean) =>
    on ? `${chip} border-accent bg-accent text-on-accent` : `${chip} border-edge bg-surface hover:bg-sunken`;

  return (
    <>
      <div className="mt-8 space-y-3">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search products"
          aria-label="Search products"
          className="min-h-11 w-full max-w-md rounded-xl border border-edge bg-surface px-4"
        />
        <div className="flex flex-wrap gap-2">
          {[["all", "All pets"], ["dog", "Dogs"], ["cat", "Cats"]].map(([value, label]) => (
            <button key={value} type="button" aria-pressed={pet === value} onClick={() => setPet(value)} className={tone(pet === value)}>
              {label}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          {categories.map((c) => (
            <button key={c} type="button" aria-pressed={category === c} onClick={() => setCategory(c)} className={tone(category === c)}>
              {c}
            </button>
          ))}
        </div>
      </div>
      <p className="mt-6 text-sm text-muted" role="status">
        {shown.length === 0 ? "No products match. Try another word or filter." : `${shown.length} products`}
      </p>
      <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((p) => (
          <li key={p.id} className="flex flex-col rounded-2xl border border-line bg-surface p-5">
            <p className="text-xs font-semibold text-forest">
              {p.category} · {PET[p.pet]} · {TIER[p.tier]}
            </p>
            <h2 className="mt-2 font-display text-xl font-bold tracking-tight">{p.name}</h2>
            <p className="mt-2 text-[0.95rem] text-muted">{p.about}</p>
            <p className="mt-3 text-[0.95rem]">
              <span className="font-semibold">Before you buy: </span>
              {p.check}
            </p>
            <div className="mt-auto pt-4">
            <a
              href={amazonUrl(p.name)}
              target="_blank"
              rel="sponsored nofollow noopener"
              className="flex min-h-11 items-center justify-center rounded-full bg-accent px-5 font-semibold text-on-accent hover:brightness-110"
            >
              Buy on Amazon
              <span className="sr-only">: {p.name} (opens in a new tab)</span>
            </a>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
