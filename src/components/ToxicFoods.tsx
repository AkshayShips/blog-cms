"use client";
// Searchable toxic foods, plants and medicines list for dogs and cats.
import { useMemo, useState } from "react";
import { Phone, Search } from "lucide-react";
import { POISON_LINES } from "@/lib/site";
import { ITEMS, type Pet } from "@/lib/toxic-foods";

export function ToxicFoods() {
  const [pet, setPet] = useState<Pet>("dogs");
  const [q, setQ] = useState("");
  const list = useMemo(
    () =>
      ITEMS.filter(
        (i) => i.pets.includes(pet) && (q.trim() === "" || `${i.name} ${i.why}`.toLowerCase().includes(q.trim().toLowerCase())),
      ),
    [pet, q],
  );

  return (
    <div>
      <div className="flex flex-col gap-3 sm:flex-row">
        <div role="tablist" aria-label="Choose your pet" className="grid grid-cols-2 gap-1 rounded-xl bg-accent-soft p-1 sm:w-64">
          {(["dogs", "cats"] as const).map((p) => (
            <button
              key={p}
              type="button"
              role="tab"
              aria-selected={pet === p}
              onClick={() => setPet(p)}
              className={`rounded-xl py-2 text-sm font-semibold ${pet === p ? "bg-surface text-accent" : "text-muted"}`}
            >
              {p === "dogs" ? "Dogs" : "Cats"}
            </button>
          ))}
        </div>
        <label className="relative flex-1">
          <span className="sr-only">Search foods, plants and medicines</span>
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden="true" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search, e.g. grapes"
            className="w-full rounded-xl border border-edge bg-surface py-2.5 pl-9 pr-3 text-sm outline-none focus:border-accent"
          />
        </label>
      </div>

      <p className="mt-4 text-sm text-muted" aria-live="polite">
        {list.length} item{list.length === 1 ? "" : "s"} for {pet}
      </p>

      <ul className="mt-3 space-y-3">
        {list.map((i) => (
          <li key={i.name} className="rounded-2xl border border-edge bg-surface p-4">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-semibold">{i.name}</h3>
              <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${i.level === "Dangerous" ? "bg-emergency-soft text-emergency" : "bg-sun-soft text-foreground"}`}>
                {i.level}
              </span>
            </div>
            <p className="mt-1 text-sm text-muted">{i.why}</p>
            <p className="mt-1 text-sm text-muted">
              <span className="font-medium text-muted">Watch for: </span>
              {i.signs}
            </p>
          </li>
        ))}
        {list.length === 0 && <li className="text-muted">Nothing matches. That does not mean it is safe: if you are unsure, call your vet.</li>}
      </ul>

      <div className="mt-8 rounded-2xl border border-emergency/30 bg-emergency-soft p-5">
        <h2 className="text-lg font-semibold">If your pet may have eaten something toxic</h2>
        <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm text-foreground/80">
          <li>Remove access to the item and keep the packaging.</li>
          <li>Call your vet or an animal poison helpline straight away, even if your pet seems fine. Some poisons take hours or days to show.</li>
          <li>Do not make your pet vomit unless a vet tells you to. It can be harmful in some cases.</li>
          <li>Be ready to say what and how much was eaten, when, and your pet&apos;s weight.</li>
        </ol>
        <ul className="mt-3 space-y-1 text-sm">
          {POISON_LINES.map((l) => (
            <li key={l.tel}>
              <a href={`tel:${l.tel}`} className="inline-flex items-center gap-2 font-semibold hover:underline">
                <Phone className="h-4 w-4 text-emergency" aria-hidden="true" />
                {l.name}: {l.phone}
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-2 text-xs text-muted">US and Canada, 24 hours. A consultation fee may apply.</p>
      </div>
    </div>
  );
}
