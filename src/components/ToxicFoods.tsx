"use client";
// Searchable toxic foods, plants and medicines list for dogs and cats.
import { useMemo, useState } from "react";
import { Phone, Search } from "lucide-react";
import { POISON_LINES } from "@/lib/site";

type Pet = "dogs" | "cats";
type Item = {
  name: string;
  pets: Pet[];
  level: "Dangerous" | "Risky";
  why: string;
  signs: string;
};

const ITEMS: Item[] = [
  { name: "Chocolate and cocoa", pets: ["dogs", "cats"], level: "Dangerous", why: "Contains theobromine and caffeine. Dark chocolate and baking chocolate are the most concentrated.", signs: "Vomiting, restlessness, fast heartbeat, tremors, seizures." },
  { name: "Xylitol (sugar-free gum, candy, some peanut butters and baked goods)", pets: ["dogs", "cats"], level: "Dangerous", why: "In dogs, xylitol can cause a sudden drop in blood sugar and liver injury, even from small amounts.", signs: "Vomiting, weakness, wobbling, collapse, seizures." },
  { name: "Grapes, raisins, currants and sultanas", pets: ["dogs", "cats"], level: "Dangerous", why: "Linked to kidney failure in dogs. The toxic dose is unpredictable, so any amount is treated as serious.", signs: "Vomiting, lethargy, reduced appetite, less urine." },
  { name: "Onions, garlic, chives and leeks", pets: ["dogs", "cats"], level: "Dangerous", why: "Can damage red blood cells and cause anemia. Cats are especially sensitive. Cooked, raw and powdered forms all count.", signs: "Pale gums, weakness, fast breathing, vomiting, dark urine (often days later)." },
  { name: "Lilies (Lilium and Hemerocallis species)", pets: ["cats"], level: "Dangerous", why: "Among the most dangerous plants for cats. Even pollen, a leaf or vase water can cause kidney failure.", signs: "Vomiting, drooling, no appetite, lethargy. Needs emergency care." },
  { name: "Macadamia nuts", pets: ["dogs"], level: "Risky", why: "Can cause weakness, tremors and vomiting in dogs.", signs: "Weak back legs, vomiting, tremors, high temperature." },
  { name: "Alcohol and raw bread dough", pets: ["dogs", "cats"], level: "Dangerous", why: "Pets are very sensitive to alcohol. Raw yeast dough also expands in the stomach and produces alcohol.", signs: "Wobbling, vomiting, swollen belly, slow breathing, collapse." },
  { name: "Coffee, tea and caffeine products", pets: ["dogs", "cats"], level: "Dangerous", why: "Caffeine over-stimulates the heart and nervous system. Includes grounds, tea bags, energy drinks and some pills.", signs: "Restlessness, panting, fast heartbeat, tremors, seizures." },
  { name: "Human pain relievers (ibuprofen, naproxen, acetaminophen/paracetamol)", pets: ["dogs", "cats"], level: "Dangerous", why: "Can cause stomach ulcers and kidney or liver damage. Acetaminophen is especially dangerous for cats. Never give human medicines unless a vet tells you to.", signs: "Vomiting, black stools, lethargy, swollen face or paws (cats), poor appetite." },
  { name: "Cooked bones", pets: ["dogs", "cats"], level: "Risky", why: "Can splinter, block the intestines or injure the mouth and throat.", signs: "Gagging, drooling, vomiting, straining, blood in stool." },
  { name: "Fatty scraps and rich leftovers", pets: ["dogs", "cats"], level: "Risky", why: "A sudden fatty meal can trigger pancreatitis, which is painful and can be serious.", signs: "Vomiting, belly pain, hunched posture, no appetite." },
  { name: "Very salty snacks and salt dough", pets: ["dogs", "cats"], level: "Risky", why: "Too much salt can cause salt poisoning with severe thirst, vomiting and neurological signs.", signs: "Vomiting, extreme thirst, tremors, seizures." },
  { name: "Moldy food and compost", pets: ["dogs", "cats"], level: "Dangerous", why: "Some molds produce toxins that cause tremors and seizures.", signs: "Vomiting, shaking, high temperature, seizures." },
  { name: "Corn on the cob", pets: ["dogs"], level: "Risky", why: "The cob is a common cause of intestinal blockage in dogs.", signs: "Repeated vomiting, belly pain, no stool, lethargy." },
  { name: "Milk and dairy", pets: ["cats", "dogs"], level: "Risky", why: "Many adult pets are lactose intolerant. Not poisonous, but often causes diarrhea and an upset stomach.", signs: "Gas, loose stool, vomiting." },
  { name: "Essential oils and tea tree oil", pets: ["cats", "dogs"], level: "Dangerous", why: "Concentrated oils can be absorbed through skin or swallowed when grooming. Cats are especially sensitive.", signs: "Drooling, wobbling, vomiting, low body temperature, tremors." },
];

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
              className={`rounded-lg py-2 text-sm font-semibold ${pet === p ? "bg-surface text-accent" : "text-foreground/65"}`}
            >
              {p === "dogs" ? "Dogs" : "Cats"}
            </button>
          ))}
        </div>
        <label className="relative flex-1">
          <span className="sr-only">Search foods, plants and medicines</span>
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-foreground/40" aria-hidden="true" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search, e.g. grapes"
            className="w-full rounded-xl border border-line bg-surface py-2.5 pl-9 pr-3 text-sm outline-none focus:border-accent"
          />
        </label>
      </div>

      <p className="mt-4 text-sm text-foreground/60" aria-live="polite">
        {list.length} item{list.length === 1 ? "" : "s"} for {pet}
      </p>

      <ul className="mt-3 space-y-3">
        {list.map((i) => (
          <li key={i.name} className="rounded-2xl border border-line bg-surface p-4">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-semibold">{i.name}</h3>
              <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${i.level === "Dangerous" ? "bg-emergency-soft text-emergency" : "bg-amber-500/15 text-amber-700 dark:text-amber-400"}`}>
                {i.level}
              </span>
            </div>
            <p className="mt-1 text-sm text-foreground/75">{i.why}</p>
            <p className="mt-1 text-sm text-foreground/60">
              <span className="font-medium text-foreground/75">Watch for: </span>
              {i.signs}
            </p>
          </li>
        ))}
        {list.length === 0 && <li className="text-foreground/60">Nothing matches. That does not mean it is safe: if you are unsure, call your vet.</li>}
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
        <p className="mt-2 text-xs text-foreground/60">US and Canada, 24 hours. A consultation fee may apply.</p>
      </div>
    </div>
  );
}
