"use client";
// App-style preview of the Toxic Food Checker for the homepage hero. It is the
// real tool (same data), with the mascots reacting to what you search.
import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, Search } from "lucide-react";
import { Biscuit, Miso, type Pose } from "@/components/Mascot";
import { ITEMS, type Pet } from "@/lib/toxic-foods";

const SUGGESTIONS = ["chocolate", "grapes", "onion", "xylitol"];

export function HeroChecker() {
  const [pet, setPet] = useState<Pet>("dogs");
  const [q, setQ] = useState("");
  const results = useMemo(() => {
    const t = q.trim().toLowerCase();
    if (!t) return [];
    return ITEMS.filter((i) => i.pets.includes(pet) && `${i.name} ${i.why}`.toLowerCase().includes(t)).slice(0, 2);
  }, [pet, q]);

  const danger = results.some((r) => r.level === "Dangerous");
  const active: Pose = danger ? "alert" : q ? "idle" : "wave";
  const dogPose: Pose = pet === "dogs" ? active : "sleep";
  const catPose: Pose = pet === "cats" ? active : "sleep";

  return (
    <div className="relative mx-auto mt-24 w-full max-w-2xl">
      <Biscuit pose={dogPose} className="absolute -top-[5.2rem] left-3 w-32 sm:left-8 sm:w-40" />
      <Miso pose={catPose} className="absolute -top-[5.2rem] right-3 w-32 sm:right-8 sm:w-40" />
      <div className="relative rounded-3xl border border-line bg-surface shadow-elev">
        <div className="flex items-center gap-2 rounded-t-3xl border-b border-line bg-rose/40 px-5 py-3.5" aria-hidden="true">
          <span className="h-3 w-3 rounded-full bg-rose" />
          <span className="h-3 w-3 rounded-full bg-honey" />
          <span className="h-3 w-3 rounded-full bg-mint" />
        </div>
        <div className="p-5 sm:p-7">
          <p className="font-display text-xl">Can my pet eat this?</p>
          <div className="mt-4 flex flex-col gap-3 sm:flex-row">
            <div role="tablist" aria-label="Choose your pet" className="grid shrink-0 grid-cols-2 gap-1 rounded-full bg-sunken p-1 sm:w-48">
              {(["dogs", "cats"] as const).map((p) => (
                <button
                  key={p}
                  type="button"
                  role="tab"
                  aria-selected={pet === p}
                  onClick={() => setPet(p)}
                  className={`min-h-10 rounded-full text-sm font-semibold ${pet === p ? "bg-surface text-accent" : "text-muted hover:text-foreground"}`}
                >
                  {p === "dogs" ? "Dog" : "Cat"}
                </button>
              ))}
            </div>
            <label className="relative block flex-1">
              <span className="sr-only">Search a food, plant or medicine</span>
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden="true" />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Try chocolate, grapes, lilies…"
                className="min-h-11 w-full rounded-full border border-edge bg-surface pl-10 pr-4 text-sm outline-none focus:border-accent focus:ring-2 focus:ring-accent/25"
              />
            </label>
          </div>

          <div className="mt-4 min-h-[8.5rem]" aria-live="polite">
            {results.length === 0 ? (
              <div className="flex flex-wrap items-center gap-2 pt-2 text-sm text-muted">
                {q ? <p>No match here. The full checker lists more.</p> : (
                  <>
                    <span>Popular:</span>
                    {SUGGESTIONS.map((s) => (
                      <button key={s} type="button" onClick={() => setQ(s)} className="min-h-9 rounded-full bg-accent-soft px-3.5 font-medium text-accent hover:brightness-95">
                        {s}
                      </button>
                    ))}
                  </>
                )}
              </div>
            ) : (
              <ul className="space-y-2.5">
                {results.map((r) => (
                  <li key={r.name} className={`rounded-2xl p-4 text-left ${r.level === "Dangerous" ? "bg-emergency-soft" : "bg-sun-soft"}`}>
                    <p className="flex items-center justify-between gap-3 font-semibold">
                      <span className="min-w-0 truncate">{r.name.split(" (")[0]}</span>
                      <span className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-semibold ${r.level === "Dangerous" ? "bg-emergency text-on-accent" : "bg-sun text-foreground"}`}>
                        {r.level === "Dangerous" ? "Dangerous" : "Risky"}
                      </span>
                    </p>
                    <p className="mt-1 line-clamp-2 text-sm text-foreground/85">{r.why}</p>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <Link href="/resources/toxic-foods" className="mt-2 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-accent hover:underline">
            Open the full checker <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
