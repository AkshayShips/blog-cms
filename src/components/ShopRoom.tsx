"use client";

// The Shop "room": one original drawing per aisle. Tapping a thing opens its shelf.
import { Biscuit, Miso, type Pose } from "@/components/Mascot";

const INK = "var(--foreground)";
const BLUE = "var(--forest)";
const YELLOW = "var(--mint)";
const SHELF = "var(--mist)";

const ART: Record<string, React.ReactNode> = {
  "Food": (
    <>
      <path d="M16 14h32l4 44H12z" fill={YELLOW} />
      <path d="M18 6h28v8H18z" fill={BLUE} />
      <path d="M24 32a4 4 0 1 1 4 4h8a4 4 0 1 1 4-4 4 4 0 1 1-4 8h-8a4 4 0 1 1-4-8z" fill="#fff" />
    </>
  ),
  "Treats and chews": (
    <>
      <rect x="14" y="18" width="36" height="40" rx="8" fill="#fff" />
      <rect x="18" y="8" width="28" height="10" rx="3" fill={BLUE} />
      <circle cx="26" cy="46" r="7" fill={YELLOW} />
      <circle cx="39" cy="42" r="7" fill={YELLOW} />
      <circle cx="32" cy="32" r="7" fill={YELLOW} />
    </>
  ),
  "Dental care": (
    <>
      <path d="M8 50l34-34 6 6-34 34z" fill={BLUE} />
      <path d="M40 14l8-8 10 10-8 8z" fill="#fff" />
      <path d="M46 4l3 3M52 8l3 3M58 14l3 3" fill="none" />
      <circle cx="44" cy="48" r="9" fill={YELLOW} />
    </>
  ),
  "Grooming": (
    <>
      <rect x="10" y="14" width="44" height="18" rx="9" fill={YELLOW} />
      <path d="M16 32v10M24 32v10M32 32v10M40 32v10M48 32v10" fill="none" />
      <rect x="26" y="44" width="12" height="16" rx="6" fill={BLUE} />
    </>
  ),
  "Ear, eye and paw care": (
    <>
      <rect x="18" y="26" width="28" height="34" rx="7" fill="#fff" />
      <path d="M26 14h12v12H26z" fill={BLUE} />
      <path d="M28 4h8v10h-8z" fill={YELLOW} />
      <path d="M32 34c6 8 8 11 8 14a8 8 0 0 1-16 0c0-3 2-6 8-14z" fill={YELLOW} />
    </>
  ),
  "Flea, tick and parasite control": (
    <>
      <circle cx="27" cy="27" r="20" fill="#fff" />
      <path d="M41 41l17 17" fill="none" strokeWidth="7" />
      <ellipse cx="27" cy="29" rx="7" ry="9" fill={BLUE} />
      <path d="M20 24l-6-4M34 24l6-4M20 31h-7M34 31h7M22 37l-5 5M32 37l5 5" fill="none" />
    </>
  ),
  "First aid and health": (
    <>
      <path d="M22 18v-8h20v8" fill="none" />
      <rect x="6" y="18" width="52" height="40" rx="7" fill={YELLOW} />
      <path d="M27 27h10v8h8v10h-8v8H27v-8h-8V35h8z" fill={BLUE} />
    </>
  ),
  "Feeding and water": (
    <>
      <path d="M32 6c8 10 10 13 10 17a10 10 0 0 1-20 0c0-4 2-7 10-17z" fill="#fff" />
      <path d="M12 38h40l8 20H4z" fill={BLUE} />
      <ellipse cx="32" cy="38" rx="20" ry="5" fill={SHELF} />
    </>
  ),
  "Litter and clean-up": (
    <>
      <path d="M4 36h56l-6 22H10z" fill={BLUE} />
      <path d="M8 36c8-8 14 0 22-4s18-6 26 4z" fill={YELLOW} />
      <path d="M34 20L50 4l8 8-16 16z" fill="#fff" />
    </>
  ),
  "Walking and travel": (
    <>
      <path d="M32 6c-12 0-12 18 0 18s12-18 0-18zM32 24c0 10-18 8-18 20" fill="none" strokeWidth="5" />
      <circle cx="26" cy="50" r="12" fill="none" strokeWidth="6" />
      <circle cx="41" cy="55" r="6" fill={YELLOW} />
    </>
  ),
  "Toys and enrichment": (
    <>
      <circle cx="26" cy="34" r="22" fill={YELLOW} />
      <path d="M8 22c14 4 22 18 20 34M16 14c16 2 28 16 30 30" fill="none" />
      <circle cx="49" cy="49" r="11" fill={BLUE} />
    </>
  ),
  "Beds and comfort": (
    <>
      <path d="M4 34c0-16 56-16 56 0v14c0 14-56 14-56 0z" fill={BLUE} />
      <ellipse cx="32" cy="37" rx="21" ry="10" fill={YELLOW} />
    </>
  ),
};

export function AisleArt({ name, className }: { name: string; className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true" focusable="false" stroke={INK} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      {ART[name]}
    </svg>
  );
}

// Where each thing sits in the room from md up (percent of the room).
const SPOT: Record<string, [number, number, string]> = {
  "Grooming": [2, 6, "Brush"],
  "Dental care": [17, 2, "Teeth"],
  "Walking and travel": [76, 2, "Walks"],
  "Ear, eye and paw care": [87, 14, "Ears, eyes, paws"],
  "First aid and health": [13, 36, "First aid"],
  "Flea, tick and parasite control": [79, 38, "Fleas and ticks"],
  "Treats and chews": [1, 46, "Treats"],
  "Food": [11, 68, "Food"],
  "Feeding and water": [26, 73, "Bowls"],
  "Toys and enrichment": [63, 73, "Toys"],
  "Beds and comfort": [76, 68, "Beds"],
  "Litter and clean-up": [87, 48, "Litter"],
};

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
  const cat = pet === "cat";
  const Animal = cat ? Miso : Biscuit;
  const pose: Pose = active === "First aid and health" ? "alert" : active === "Beds and comfort" ? "sleep" : active === "All" ? "idle" : "wave";
  const label = active === "All" ? "Tap something in the room" : `${SPOT[active]?.[2] ?? active}: ${counts[active] ?? 0} picks below`;

  return (
    <div className="room relative mt-8 overflow-hidden rounded-3xl border border-line">
      <div aria-hidden="true" className="room-floor absolute inset-x-0 bottom-0 h-[30%]" />
      <div className="relative flex flex-col items-center pt-4 md:absolute md:inset-x-0 md:bottom-[9%] md:pt-0">
        <p role="status" className="max-w-[18rem] rounded-full border border-line bg-surface px-5 py-2 text-center text-sm font-semibold">{label}</p>
        <Animal key={`${pet}-${pose}`} pose={pose} className="mt-2 w-40 md:w-60 lg:w-72" />
        <div className="mt-2 flex gap-1 rounded-full border border-edge bg-surface p-1">
          {[["dog", "I have a dog"], ["cat", "I have a cat"]].map(([v, text]) => (
            <button key={v} type="button" aria-pressed={pet === v} onClick={() => onPet(pet === v ? "all" : v)} className={`min-h-11 rounded-full px-4 text-sm font-semibold ${pet === v ? "bg-accent text-on-accent" : "hover:bg-sunken"}`}>
              {text}
            </button>
          ))}
        </div>
      </div>
      <ul className="relative grid grid-cols-3 gap-2 p-3 sm:grid-cols-4 md:static md:block md:p-0">
        {Object.entries(SPOT).map(([name, [x, y, short]]) => (
          <li key={name} className="room-spot" style={{ "--x": `${x}%`, "--y": `${y}%` } as React.CSSProperties}>
            <button type="button" aria-pressed={active === name} aria-label={`${name}, ${counts[name] ?? 0} products`} onClick={() => onPick(name)} className="room-thing group flex w-full flex-col items-center gap-2 rounded-2xl border border-transparent p-2">
              <AisleArt name={name} className="size-14 lg:size-[4.25rem]" />
              <span className={`rounded-full border px-2.5 py-1 text-center text-xs font-semibold leading-tight ${active === name ? "border-accent bg-accent text-on-accent" : "border-line bg-surface"}`}>{short}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
