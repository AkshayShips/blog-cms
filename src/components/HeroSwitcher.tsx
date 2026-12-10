"use client";
// The hero's interactive card: pick Dog or Cat and get the quick links for that pet.
import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Bone, Bug, Cat, Dog, Smile, Syringe } from "lucide-react";

const TOPICS = {
  dog: [
    { href: "/dogs", label: "Vaccines and puppy shots", icon: Syringe },
    { href: "/dogs", label: "Fleas, ticks and worms", icon: Bug },
    { href: "/resources/toxic-foods", label: "Foods dogs must not eat", icon: Bone },
    { href: "/dogs", label: "All dog health guides", icon: Dog },
  ],
  cat: [
    { href: "/cats", label: "Dental care and bad breath", icon: Smile },
    { href: "/cats", label: "Fleas and parasite control", icon: Bug },
    { href: "/resources/toxic-foods", label: "Plants and foods toxic to cats", icon: Bone },
    { href: "/cats", label: "All cat health guides", icon: Cat },
  ],
} as const;

export function HeroSwitcher() {
  const [pet, setPet] = useState<"dog" | "cat">("dog");
  return (
    <div className="rounded-3xl border border-line bg-surface p-5 shadow-xl shadow-accent/10 sm:p-6">
      <p className="text-sm font-semibold">What are you looking after?</p>
      <div role="tablist" aria-label="Choose your pet" className="mt-3 grid grid-cols-2 gap-2 rounded-xl bg-accent-soft p-1">
        {(["dog", "cat"] as const).map((p) => (
          <button
            key={p}
            role="tab"
            type="button"
            aria-selected={pet === p}
            onClick={() => setPet(p)}
            className={`flex items-center justify-center gap-2 rounded-lg py-2.5 text-sm font-semibold transition-colors ${
              pet === p ? "bg-surface text-accent shadow-sm" : "text-foreground/65 hover:text-foreground"
            }`}
          >
            {p === "dog" ? <Dog className="h-4 w-4" aria-hidden="true" /> : <Cat className="h-4 w-4" aria-hidden="true" />}
            {p === "dog" ? "My dog" : "My cat"}
          </button>
        ))}
      </div>
      <ul className="mt-4 space-y-2" role="tabpanel">
        {TOPICS[pet].map(({ href, label, icon: Icon }) => (
          <li key={label}>
            <Link
              href={href}
              className="group flex items-center gap-3 rounded-xl border border-line px-3.5 py-3 text-sm font-medium hover:border-accent hover:bg-accent-soft"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal-soft text-teal">
                <Icon className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="flex-1">{label}</span>
              <ArrowRight className="h-4 w-4 text-foreground/40 transition-transform group-hover:translate-x-0.5 group-hover:text-accent" aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
