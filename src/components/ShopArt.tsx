// Shop drawings: one original family, one per aisle. See DESIGN.md "Shop".
// Each is drawn in scene units, so outlines and relative sizes match in the room.

const INK = "var(--foreground)";
const FOREST = "var(--forest)";
const MINT = "var(--mint)";
const WHITE = "var(--surface)";
const HONEY = "var(--honey)";
const PEACH = "var(--peach)";
const SKY = "var(--sky)";

/** Soft shade on the side away from the window light. */
const Shade = ({ d }: { d: string }) => <path d={d} fill={INK} opacity=".12" stroke="none" />;
const Shine = ({ d }: { d: string }) => <path d={d} fill="none" stroke={WHITE} strokeWidth="4" opacity=".75" />;
const Bone = ({ x, y, r = 0 }: { x: number; y: number; r?: number }) => (
  <path
    transform={`translate(${x} ${y}) rotate(${r})`}
    d="M-10-4a5 5 0 1 0-6 6a5 5 0 1 0 8 5h16a5 5 0 1 0 8-5a5 5 0 1 0-6-6a5 5 0 0 0-3 4h-8a5 5 0 0 0-9 0z"
    fill={PEACH}
  />
);
/** A flat woven strap: ink edge, then the colour inside. */
const Strap = ({ d }: { d: string }) => (
  <g fill="none">
    <path d={d} stroke={INK} strokeWidth="13" />
    <path d={d} stroke={FOREST} strokeWidth="8" />
    <path d={d} stroke={MINT} strokeWidth="1.5" strokeDasharray="3 5" />
  </g>
);

type Drawing = { w: number; h: number; art: React.ReactNode };

export const ART: Record<string, Drawing> = {
  "Dental care": {
    w: 100,
    h: 120,
    art: (
      <>
        <g className="act act-scrub">
          {/* tube of toothpaste */}
          <path d="M58 80L70 22l22 5-10 57z" fill={HONEY} />
          <path d="M70 22l2-9 23 5-3 9z" fill={WHITE} />
          <path d="M71 44l14 3" fill="none" stroke={FOREST} strokeWidth="5" />
          {/* toothbrush: handle, head, bristles */}
          <path d="M36 84C40 62 30 50 28 40h13c2 12 12 22 8 44z" fill={FOREST} />
          <rect x="22" y="4" width="18" height="40" rx="8" fill={FOREST} />
          <path d="M40 8h17v6H40zM40 16h17v6H40zM40 24h17v6H40zM40 32h17v6H40z" fill={WHITE} />
          <Shine d="M28 12v22" />
        </g>
        <path d="M18 70h68l-7 46H25z" fill={MINT} />
        <Shade d="M66 70h20l-7 46H64z" />
        <Shine d="M27 78l4 30" />
      </>
    ),
  },
  "Ear, eye and paw care": {
    w: 70,
    h: 112,
    art: (
      <>
        <rect x="24" y="4" width="22" height="26" rx="11" fill={INK} />
        <rect x="19" y="28" width="32" height="14" rx="3" fill={WHITE} />
        <path d="M22 42h26c0 8 14 10 14 22v36a10 10 0 0 1-10 10H18A10 10 0 0 1 8 100V64c0-12 14-14 14-22z" fill={HONEY} />
        <rect x="8" y="64" width="54" height="34" fill={WHITE} />
        <path className="act act-drip" d="M35 70c7 9 9 12 9 16a9 9 0 0 1-18 0c0-4 2-7 9-16z" fill={SKY} />
        <Shade d="M48 42c0 8 14 10 14 22v36a10 10 0 0 1-10 10h-4z" />
        <Shine d="M16 52v8" />
      </>
    ),
  },
  "Grooming": {
    w: 90,
    h: 128,
    art: (
      <g className="act act-swing">
        {/* slicker brush hung by its handle */}
        <path d="M35 6a10 10 0 0 1 20 0l-3 58H38z" fill={FOREST} />
        <circle cx="45" cy="12" r="4" fill={WHITE} />
        <rect x="6" y="60" width="78" height="62" rx="16" fill={FOREST} />
        <rect x="15" y="69" width="60" height="44" rx="9" fill={PEACH} />
        <g stroke={INK} strokeWidth="3">
          {[77, 87, 97, 107].map((y) => [23, 34, 45, 56, 67].map((x) => <path key={`${x}-${y}`} d={`M${x} ${y}v-4`} />))}
        </g>
        <Shine d="M42 24v30M13 78v26" />
      </g>
    ),
  },
  "Walking and travel": {
    w: 100,
    h: 170,
    art: (
      <g className="act act-swing">
        {/* hand loop, strap, big snap clip, then the collar it holds */}
        <Strap d="M50 8C24 10 24 50 46 58C70 52 76 10 50 8" />
        <Strap d="M46 60C44 82 20 76 24 92C28 108 58 90 60 104" />
        <rect x="34" y="53" width="24" height="14" rx="4" fill={HONEY} />
        <rect x="52" y="101" width="17" height="11" rx="3" fill={WHITE} />
        <path d="M55 112h11c6 6 6 18-2 23c-8 4-15-2-13-9l6 1c-1 3 2 5 5 3c3-3 3-7-1-9h-6z" fill={HONEY} />
        <g fill="none">
          <ellipse cx="50" cy="146" rx="36" ry="18" stroke={INK} strokeWidth="14" />
          <ellipse cx="50" cy="146" rx="36" ry="18" stroke={MINT} strokeWidth="9" />
        </g>
        <rect x="8" y="138" width="14" height="17" rx="4" fill={FOREST} />
        <circle cx="59" cy="128" r="5" fill="none" />
        <circle cx="66" cy="165" r="8" fill={HONEY} />
        <circle cx="66" cy="165" r="2" fill={INK} stroke="none" />
      </g>
    ),
  },
  "First aid and health": {
    w: 112,
    h: 90,
    art: (
      <g className="act act-pulse">
        <path d="M38 20v-8a6 6 0 0 1 6-6h24a6 6 0 0 1 6 6v8h-9v-5H47v5z" fill={FOREST} />
        <rect x="6" y="20" width="100" height="66" rx="12" fill={WHITE} />
        <path d="M6 40h100" />
        <path d="M47 46h18v9h10v18H65v9H47v-9H37V55h10z" fill={FOREST} />
        <rect x="20" y="35" width="12" height="11" rx="2" fill={HONEY} />
        <rect x="80" y="35" width="12" height="11" rx="2" fill={HONEY} />
        <Shade d="M90 20h4a12 12 0 0 1 12 12v42a12 12 0 0 1-12 12h-4z" />
      </g>
    ),
  },
  "Flea, tick and parasite control": {
    w: 90,
    h: 128,
    art: (
      <>
        <g className="act act-spray" fill={SKY}>
          <circle cx="14" cy="16" r="3.5" />
          <circle cx="7" cy="28" r="3" />
          <circle cx="8" cy="6" r="2.5" />
        </g>
        <path d="M24 12h40v18H52v14H36V30l-12-6z" fill={FOREST} />
        <path d="M54 30c14 4 14 20 8 26l-7-4c4-6 3-12-3-14z" fill={FOREST} />
        <path d="M34 44h20c0 10 20 14 20 30v38a12 12 0 0 1-12 12H26a12 12 0 0 1-12-12V74c0-16 20-20 20-30z" fill={MINT} />
        <circle cx="44" cy="90" r="22" fill={WHITE} />
        <g className="act act-wriggle">
          <ellipse cx="44" cy="92" rx="8" ry="11" fill={INK} />
          <circle cx="44" cy="79" r="4" fill={INK} />
          <path d="M36 86l-8-4M36 93h-9M37 99l-7 6M52 86l8-4M52 93h9M51 99l7 6" fill="none" />
        </g>
        <Shade d="M60 58c8 4 14 9 14 16v38a12 12 0 0 1-12 12h-2z" />
        <Shine d="M22 78v32" />
      </>
    ),
  },
  "Food": {
    w: 112,
    h: 140,
    art: (
      <>
        <g className="act act-hop" fill={PEACH}>
          <circle cx="44" cy="14" r="5" />
          <circle cx="58" cy="9" r="5" />
          <circle cx="71" cy="15" r="5" />
        </g>
        <path d="M22 24h68l12 106a6 6 0 0 1-6 7H16a6 6 0 0 1-6-7z" fill={HONEY} />
        <path d="M20 16h72l-2 20H22z" fill={FOREST} />
        <path d="M22 26h68" fill="none" stroke={MINT} strokeDasharray="4 5" />
        <rect x="24" y="56" width="64" height="48" rx="12" fill={WHITE} />
        <Bone x={56} y={80} />
        <Shade d="M76 36h15l11 94a6 6 0 0 1-6 7H86z" />
        <Shine d="M22 48l-5 70" />
      </>
    ),
  },
  "Treats and chews": {
    w: 92,
    h: 112,
    art: (
      <>
        <rect x="10" y="26" width="72" height="84" rx="18" fill={WHITE} />
        <Bone x={36} y={92} r={-18} />
        <Bone x={58} y={76} r={24} />
        <Bone x={34} y={60} r={8} />
        <g className="act act-lid">
          <rect x="16" y="12" width="60" height="18" rx="6" fill={FOREST} />
          <rect x="36" y="3" width="20" height="10" rx="4" fill={FOREST} />
        </g>
        <Shade d="M66 26h-2v84h0a18 18 0 0 0 18-18V44a18 18 0 0 0-16-18z" />
        <Shine d="M19 46v42" />
      </>
    ),
  },
  "Feeding and water": {
    w: 156,
    h: 72,
    art: (
      <>
        <rect x="3" y="48" width="150" height="21" rx="10" fill={MINT} />
        {/* food bowl */}
        <path d="M16 30h56l8 27H8z" fill={FOREST} />
        <ellipse cx="44" cy="30" rx="28" ry="8" fill={WHITE} />
        <path d="M22 30c4-12 14-6 20-13c8-4 12 6 18 4c6 2 7 6 6 9c-10 7-34 7-44 0z" fill={PEACH} />
        {/* water bowl */}
        <path d="M86 30h54l8 27H78z" fill={FOREST} />
        <ellipse cx="113" cy="30" rx="27" ry="8" fill={SKY} />
        <ellipse className="act act-ripple" cx="113" cy="30" rx="15" ry="4" fill="none" stroke={WHITE} strokeWidth="2" />
        <Shine d="M18 40l-3 11M88 40l-3 11" />
      </>
    ),
  },
  "Beds and comfort": {
    w: 176,
    h: 80,
    art: (
      <>
        <path d="M4 36C4-4 172-4 172 36v18c0 32-168 32-168 0z" fill={FOREST} />
        <ellipse cx="88" cy="40" rx="66" ry="24" fill={INK} opacity=".25" stroke="none" />
        <g className="act act-puff">
          <ellipse cx="88" cy="44" rx="62" ry="21" fill={HONEY} />
          <path d="M62 40l8 5M108 50l8-5M86 34v8" fill="none" />
        </g>
        <path d="M4 40c6 36 162 36 168 0v14c0 32-168 32-168 0z" fill={FOREST} />
        <path d="M24 66c30 14 98 14 128 0" fill="none" stroke={MINT} strokeDasharray="5 7" />
        <Shine d="M20 24c10-9 26-14 44-16" />
      </>
    ),
  },
  "Toys and enrichment": {
    w: 128,
    h: 86,
    art: (
      <>
        {/* rope tug */}
        <g fill="none">
          <path d="M70 62l38-24" stroke={INK} strokeWidth="14" />
          <path d="M70 62l38-24" stroke={WHITE} strokeWidth="9" />
          <path d="M76 52l8 10M88 45l8 10M100 37l8 10" stroke={FOREST} strokeWidth="3" />
        </g>
        <circle cx="108" cy="36" r="11" fill={MINT} />
        <path d="M112 27l8-12M117 32l9-6M102 27l-1-13" fill="none" />
        <circle cx="72" cy="66" r="11" fill={MINT} />
        <path d="M63 72l-12 8M69 76l-3 8" fill="none" />
        <g className="act act-roll">
          <circle cx="36" cy="50" r="31" fill={HONEY} />
          <path d="M14 29c18 8 18 34 0 42M58 29c-18 8-18 34 0 42" fill="none" stroke={WHITE} strokeWidth="5" />
          <circle cx="36" cy="50" r="31" fill="none" />
        </g>
      </>
    ),
  },
  "Litter and clean-up": {
    w: 144,
    h: 90,
    art: (
      <>
        <path d="M8 40h128l-12 42a8 8 0 0 1-8 6H28a8 8 0 0 1-8-6z" fill={FOREST} />
        <path d="M10 42c14-14 28-2 44-9s36-9 50 2s22 0 30 7z" fill={PEACH} />
        <path d="M28 40h1M48 37h1M66 41h1M84 35h1M118 39h1" stroke={INK} strokeWidth="3" />
        <path d="M4 40h136v10H4z" fill={MINT} />
        <g className="act act-dig">
          <path d="M106 24l20-20 11 11-20 20z" fill={WHITE} />
          <path d="M82 36l20-20 22 22-14 14c-6 6-12 4-18-2z" fill={WHITE} />
          <path d="M92 36l12 12M100 28l13 13" fill="none" />
        </g>
        <Shade d="M112 50h21l-9 32a8 8 0 0 1-8 6h-10z" />
      </>
    ),
  },
};

export function AisleArt({ name, className }: { name: string; className?: string }) {
  const d = ART[name];
  if (!d) return null;
  return (
    <svg viewBox={`-4 -4 ${d.w + 8} ${d.h + 8}`} className={className} aria-hidden="true" focusable="false" stroke={INK} strokeWidth={Math.max(d.w, d.h) / 36} strokeLinecap="round" strokeLinejoin="round">
      {d.art}
    </svg>
  );
}
