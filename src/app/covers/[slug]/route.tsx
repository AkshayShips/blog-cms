// /covers/<slug>: a generated 1200x630 cover image (also used for social
// sharing) for posts that have no uploaded image. Shapes only, no text, so it
// needs no fonts. The gradient and paw layout come from the slug.
import { ImageResponse } from "next/og";

const GRADIENTS: [string, string][] = [
  ["#4f46e5", "#7c3aed"],
  ["#0d9488", "#06b6d4"],
  ["#f43f5e", "#fb923c"],
  ["#059669", "#0d9488"],
  ["#0ea5e9", "#4f46e5"],
];

function hash(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function Paw({ x, y, size, rotate, opacity }: { x: number; y: number; size: number; rotate: number; opacity: number }) {
  const toe = size * 0.28;
  const toes = [
    { l: size * 0.02, t: size * 0.3 },
    { l: size * 0.24, t: size * 0.05 },
    { l: size * 0.5, t: size * 0.05 },
    { l: size * 0.72, t: size * 0.3 },
  ];
  return (
    <div style={{ position: "absolute", left: x, top: y, width: size, height: size, display: "flex", transform: `rotate(${rotate}deg)`, opacity }}>
      {toes.map((p, i) => (
        <div key={i} style={{ position: "absolute", left: p.l, top: p.t, width: toe, height: toe * 1.25, borderRadius: "50%", background: "#fff" }} />
      ))}
      <div style={{ position: "absolute", left: size * 0.18, top: size * 0.5, width: size * 0.64, height: size * 0.5, borderRadius: "45% 45% 50% 50%", background: "#fff" }} />
    </div>
  );
}

export async function GET(_req: Request, ctx: { params: Promise<{ slug: string }> }) {
  const { slug } = await ctx.params;
  const h = hash(slug);
  const [a, b] = GRADIENTS[h % GRADIENTS.length];
  const rot = (h % 40) - 20;

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", background: `linear-gradient(135deg, ${a}, ${b})` }}>
        <Paw x={820} y={250} size={460} rotate={rot - 12} opacity={0.18} />
        <Paw x={60} y={-90} size={300} rotate={rot + 18} opacity={0.12} />
        <Paw x={430} y={170} size={260} rotate={rot} opacity={0.95} />
      </div>
    ),
    { width: 1200, height: 630, headers: { "Cache-Control": "public, max-age=31536000, immutable" } },
  );
}
