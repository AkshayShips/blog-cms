// /covers/<slug>: a generated 1200x630 cover image (also used for social
// sharing) for posts that have no uploaded image. Paper background, serif
// title in ink, a clay accent bar and the site name. If the title or the font
// can't be loaded, it falls back to a text-free version so the image never fails.
import { ImageResponse } from "next/og";
import { getPostBySlug } from "@/lib/posts";
import { SITE_NAME } from "@/lib/site";

const PAPER = "#efd57f";
const INK = "#10201a";
const CLAY = "#1b4a35";
const MUTED = "#3d4f47";

async function loadSerif(text: string): Promise<ArrayBuffer | null> {
  try {
    const css = await fetch(
      `https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@700&text=${encodeURIComponent(text)}`,
    ).then((r) => r.text());
    const url = /src: url\((.+?)\) format\('(?:opentype|truetype)'\)/.exec(css)?.[1];
    if (!url) return null;
    return await fetch(url).then((r) => r.arrayBuffer());
  } catch {
    return null;
  }
}

function Paw({ size }: { size: number }) {
  const toe = size * 0.26;
  const toes = [
    { l: size * 0.02, t: size * 0.32 },
    { l: size * 0.24, t: size * 0.06 },
    { l: size * 0.5, t: size * 0.06 },
    { l: size * 0.72, t: size * 0.32 },
  ];
  return (
    <div style={{ position: "relative", width: size, height: size, display: "flex" }}>
      {toes.map((p, i) => (
        <div key={i} style={{ position: "absolute", left: p.l, top: p.t, width: toe, height: toe * 1.25, borderRadius: "50%", background: CLAY }} />
      ))}
      <div style={{ position: "absolute", left: size * 0.18, top: size * 0.5, width: size * 0.64, height: size * 0.5, borderRadius: "45% 45% 50% 50%", background: CLAY }} />
    </div>
  );
}

export async function GET(_req: Request, ctx: { params: Promise<{ slug: string }> }) {
  const { slug } = await ctx.params;

  let title = "";
  try {
    title = (await getPostBySlug(slug))?.title ?? "";
  } catch {
    title = "";
  }

  const font = title ? await loadSerif(title + SITE_NAME) : null;
  const showTitle = Boolean(title && font);
  const size = title.length > 60 ? 64 : 76;

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: PAPER, padding: "72px 80px" }}>
        <div style={{ display: "flex", width: 96, height: 10, background: CLAY, borderRadius: 5 }} />
        {showTitle ? (
          <div style={{ display: "flex", fontFamily: "Bricolage", fontSize: size, lineHeight: 1.12, color: INK, maxWidth: 980 }}>{title}</div>
        ) : (
          <div style={{ display: "flex" }} />
        )}
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <Paw size={52} />
          {font ? (
            <div style={{ display: "flex", fontFamily: "Bricolage", fontSize: 40, color: MUTED }}>{SITE_NAME}</div>
          ) : (
            <div style={{ display: "flex", fontSize: 36, color: MUTED }}>{SITE_NAME}</div>
          )}
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: font ? [{ name: "Bricolage", data: font, weight: 700, style: "normal" }] : undefined,
      headers: { "Cache-Control": "public, max-age=86400, s-maxage=31536000, stale-while-revalidate=86400" },
    },
  );
}
