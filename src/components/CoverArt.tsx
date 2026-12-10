// Fallback cover for posts without an image: a soft gradient with a paw print.
// The gradient is chosen from the slug, so each post keeps its own look.
import { PawPrint } from "lucide-react";

const GRADIENTS = [
  "from-indigo-500 to-violet-500",
  "from-teal-500 to-cyan-500",
  "from-rose-400 to-orange-400",
  "from-emerald-500 to-teal-500",
  "from-sky-500 to-indigo-500",
];

function hash(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function CoverArt({ seed }: { seed: string }) {
  const g = GRADIENTS[hash(seed) % GRADIENTS.length];
  return (
    <div
      aria-hidden="true"
      className={`relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br ${g}`}
    >
      <PawPrint className="absolute -bottom-6 -right-4 h-40 w-40 rotate-[-18deg] text-white/20" strokeWidth={1.5} />
      <PawPrint className="h-14 w-14 text-white/90" strokeWidth={1.75} />
    </div>
  );
}
