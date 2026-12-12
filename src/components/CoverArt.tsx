// Fallback cover for posts without an image: a calm tinted panel with a large
// line-drawn paw. The tint is chosen from the slug, so each post keeps its own look.
import { PawPrint } from "lucide-react";

const TINTS = [
  "bg-honey text-foreground",
  "bg-sky text-foreground",
  "bg-rose text-foreground",
  "bg-mint text-foreground",
  "bg-peach text-foreground",
  "bg-teal text-foreground",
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
  const tint = TINTS[hash(seed) % TINTS.length];
  return (
    <div aria-hidden="true" className={`relative flex h-full w-full items-center justify-center overflow-hidden ${tint}`}>
      <PawPrint className="absolute -bottom-8 -right-6 h-44 w-44 rotate-[-16deg] opacity-25" strokeWidth={1} />
      <PawPrint className="h-14 w-14" strokeWidth={1.25} />
    </div>
  );
}
