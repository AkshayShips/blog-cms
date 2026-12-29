"use client";

// The Shop "room": an illustrated scene where each object opens its shelf. See DESIGN.md "Shop".
import { useState } from "react";
import { Biscuit, Miso, type Pose } from "@/components/Mascot";
import { ART } from "@/components/ShopArt";

const W = 1200;
const H = 680;

/** x, y: top-left of the drawing in scene units. `on` adds a contact shadow. */
type Spot = { name: string; label: string; x: number; y: number; on?: "floor" | "shelf" };

const ZONES: { title: string; spots: Spot[] }[] = [
  {
    title: "Care",
    spots: [
      { name: "Dental care", label: "Teeth", x: 72, y: 46, on: "shelf" },
      { name: "Ear, eye and paw care", label: "Ears, eyes, paws", x: 238, y: 54, on: "shelf" },
      { name: "Grooming", label: "Brush", x: 72, y: 230 },
      { name: "Walking and travel", label: "Walks", x: 262, y: 222 },
      { name: "First aid and health", label: "First aid", x: 64, y: 472, on: "shelf" },
      { name: "Flea, tick and parasite control", label: "Fleas and ticks", x: 278, y: 458, on: "floor" },
    ],
  },
  {
    title: "Food",
    spots: [
      { name: "Food", label: "Food", x: 866, y: 116, on: "shelf" },
      { name: "Treats and chews", label: "Treats", x: 1048, y: 144, on: "shelf" },
      { name: "Feeding and water", label: "Bowls", x: 816, y: 438, on: "floor" },
    ],
  },
  {
    title: "Play and rest",
    spots: [
      { name: "Toys and enrichment", label: "Toys", x: 1038, y: 410, on: "floor" },
      { name: "Beds and comfort", label: "Beds", x: 802, y: 558, on: "floor" },
      { name: "Litter and clean-up", label: "Litter", x: 1024, y: 548, on: "floor" },
    ],
  },
];
const ALL = ZONES.flatMap((z) => z.spots);

const pct = (v: number, of: number) => `${(v / of) * 100}%`;
const place = (x: number, y: number, w: number) =>
  ({ "--x": pct(x, W), "--y": pct(y, H), "--w": pct(w, W) }) as React.CSSProperties;

function Curtain({ x, flip }: { x: number; flip?: boolean }) {
  return (
    <g transform={`translate(${x} 34)${flip ? " scale(-1 1)" : ""}`}>
      <g className="curtain">
        <path d="M0 0h58c-4 60-30 90-26 130c2 40 16 70 20 108H0z" fill="var(--mint)" />
        <path d="M16 4c0 80-10 150-4 230M38 4c-4 50-20 90-14 130" fill="none" opacity=".35" />
        <path d="M10 126h26v12H10z" fill="var(--forest)" />
      </g>
    </g>
  );
}

/** Wall, window, furniture, floor and rug. Decorative. */
function Backdrop() {
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 hidden size-full md:block" aria-hidden="true" focusable="false" stroke="var(--foreground)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <rect width={W} height="420" fill="var(--wall)" stroke="none" />
      {/* floor boards */}
      <rect y="420" width={W} height="260" fill="var(--wood)" stroke="none" />
      <g stroke="var(--wood-line)" strokeWidth="2">
        <path d="M0 462H1200M0 512H1200M0 570H1200M0 636H1200" />
        <path d="M150 420v42M520 420v42M930 420v42M330 462v50M760 462v50M1090 462v50M120 512v58M560 512v58M990 512v58M270 570v66M720 570v66M1150 570v66M430 636v44M880 636v44" />
      </g>
      <rect y="406" width={W} height="16" fill="var(--surface)" />
      {/* window */}
      <rect x="482" y="44" width="236" height="200" rx="14" fill="var(--surface)" />
      <rect x="496" y="58" width="208" height="172" rx="6" fill="var(--sky)" />
      <path d="M496 196c40-34 78-20 104-6c34-30 74-30 104-8v48H496z" fill="var(--mint)" />
      <circle cx="660" cy="100" r="18" fill="var(--honey)" />
      <path d="M600 58v172M496 138h208" stroke="var(--surface)" strokeWidth="9" />
      <rect x="470" y="240" width="260" height="14" rx="6" fill="var(--surface)" />
      <path d="M444 32h312" strokeWidth="7" />
      <Curtain x={450} />
      <Curtain x={750} flip />
      {/* light from the window on the floor */}
      <path d="M500 424h200l90 150H410z" fill="var(--surface)" opacity=".25" stroke="none" />
      {/* wall shelf */}
      <rect x="44" y="166" width="300" height="14" rx="5" fill="var(--wood-dark)" />
      <path d="M50 180v18l18-18M338 180v18l-18-18" fill="none" />
      {/* hook rail */}
      <rect x="44" y="214" width="340" height="14" rx="7" fill="var(--wood-dark)" />
      <path d="M117 222v10M312 222v10" strokeWidth="6" />
      {/* first aid cabinet */}
      <rect x="36" y="446" width="168" height="170" rx="12" fill="var(--wood-dark)" />
      <rect x="50" y="460" width="140" height="104" rx="6" fill="var(--wood)" />
      <path d="M50 578h140" />
      <path d="M108 597h24" strokeWidth="6" />
      <path d="M52 616v16M188 616v16" strokeWidth="9" />
      {/* kitchen counter */}
      <rect x="832" y="270" width="340" height="140" fill="var(--surface)" />
      <path d="M1002 270v140" />
      <path d="M970 340h16M1018 340h16" strokeWidth="6" />
      <rect x="820" y="256" width="364" height="18" rx="6" fill="var(--wood-dark)" />
      {/* rug */}
      <ellipse cx="600" cy="560" rx="200" ry="58" fill="var(--forest)" />
      <ellipse cx="600" cy="560" rx="172" ry="45" fill="none" stroke="var(--mint)" strokeWidth="6" strokeDasharray="3 12" />
    </svg>
  );
}

export function ShopRoom({
  pet,
  active,
  counts,
  onPet,
  onPick,
}: {
  pet: string;
  active: string;
  counts: Record<string, number>;
  onPet: (pet: string) => void;
  onPick: (aisle: string) => void;
}) {
  const [taps, setTaps] = useState(0);
  const cat = pet === "cat";
  const target = ALL.find((s) => s.name === active);
  const pose: Pose = active === "First aid and health" ? "alert" : active === "Beds and comfort" ? "sleep" : target ? "wave" : "idle";
  // Turn toward the chosen object: -1 (far left) to 1 (far right).
  const dx = target ? (target.x + ART[target.name].w / 2 - W / 2) / (W / 2) : 0;
  const dy = target ? (target.y - 360) / (H / 2) : 0;
  const look: [number, number] | undefined = target ? [dx * 6, dy * 4] : undefined;
  const label = target ? `${target.label}: ${counts[active] ?? 0} picks below` : "Tap something in the room";

  return (
    <div className="room relative mt-8 overflow-hidden rounded-3xl border border-line">
      <Backdrop />

      {/* pet */}
      <div className="relative flex flex-col items-center px-3 pt-4 md:static md:p-0">
        <p role="status" className="room-status rounded-full border border-line bg-surface px-5 py-2 text-center text-sm font-semibold">{label}</p>
        <div className="room-pet">
          <div aria-hidden="true" className="absolute inset-x-[4%] -bottom-[14%] h-[26%] rounded-[50%] bg-forest md:hidden" />
          <div className="pet-turn relative" style={{ translate: `${dx * 10}px 0`, rotate: `${dx * 6}deg` }}>
            <div key={taps} className={taps ? "pet-react" : undefined}>
              <Biscuit pose={cat ? "idle" : pose} look={cat ? undefined : look} className={`pet-fade w-full overflow-visible ${cat ? "opacity-0" : "opacity-100"}`} />
              <Miso pose={cat ? pose : "idle"} look={cat ? look : undefined} className={`pet-fade absolute inset-0 w-full overflow-visible ${cat ? "opacity-100" : "opacity-0"}`} />
            </div>
          </div>
        </div>
        <div className="room-switch relative flex gap-1 rounded-full border border-edge bg-surface p-1">
          {[["dog", "I have a dog"], ["cat", "I have a cat"]].map(([v, text]) => (
            <button key={v} type="button" aria-pressed={pet === v} onClick={() => onPet(pet === v ? "all" : v)} className={`min-h-11 whitespace-nowrap rounded-full px-4 text-sm font-semibold ${pet === v ? "bg-accent text-on-accent" : "hover:bg-sunken"}`}>
              {text}
            </button>
          ))}
        </div>
      </div>

      {/* objects */}
      <div className="relative space-y-4 p-3 md:static md:space-y-0 md:p-0">
        {ZONES.map((zone, z) => (
          <div key={zone.title}>
            <h2 className="room-zone mb-2 font-display text-lg font-bold md:sr-only">{zone.title}</h2>
            <ul className="grid grid-cols-3 gap-2 md:block">
              {zone.spots.map((s) => {
                const d = ART[s.name];
                const i = ZONES.slice(0, z).reduce((n, x) => n + x.spots.length, 0) + zone.spots.indexOf(s);
                return (
                  <li key={s.name} className="room-spot flex" style={{ ...place(s.x, s.y, d.w), "--i": i } as React.CSSProperties}>
                    <button
                      type="button"
                      aria-pressed={active === s.name}
                      aria-label={`${s.name}, ${counts[s.name] ?? 0} products`}
                      onClick={() => {
                        setTaps((n) => n + 1);
                        onPick(s.name);
                      }}
                      className="room-thing flex w-full flex-col items-center justify-end gap-2 rounded-2xl p-1"
                    >
                      <span className="room-art relative block">
                        {s.on && <span aria-hidden="true" className="room-shadow" />}
                        <svg viewBox={`0 0 ${d.w} ${d.h}`} className="relative block size-full overflow-visible" aria-hidden="true" focusable="false" stroke="var(--foreground)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                          {d.art}
                        </svg>
                      </span>
                      <span className={`room-label rounded-full border px-2.5 py-0.5 text-center text-xs font-semibold leading-tight ${active === s.name ? "border-accent bg-accent text-on-accent" : "border-line bg-surface"}`}>
                        {s.label}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
