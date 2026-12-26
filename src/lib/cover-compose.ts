// Draws the article title and a small white watermark onto a cover image, in the
// browser, before it is uploaded. AI image tools often misspell text, so the
// words are added here instead of being asked for in the image prompt.
//
// Output is always 1600 x 900 (16:9). The title sits at the bottom left, the
// watermark at the bottom right. The wide article banner shows the bottom part of
// the image (object-bottom), so both stay visible there and on the square-ish cards.

const W = 1600;
const H = 900;
const PAD_X = 72;

function wrap(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string[] {
  const words = text.split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let line = "";
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (ctx.measureText(test).width <= maxWidth || !line) line = test;
    else {
      lines.push(line);
      line = w;
    }
  }
  if (line) lines.push(line);
  return lines;
}

export async function composeCover(file: File, title: string, watermark: string): Promise<File> {
  const bitmap = await createImageBitmap(file);
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("This browser cannot edit images.");

  // Cover-fit the picture into 16:9.
  const scale = Math.max(W / bitmap.width, H / bitmap.height);
  const dw = bitmap.width * scale;
  const dh = bitmap.height * scale;
  ctx.drawImage(bitmap, (W - dw) / 2, (H - dh) / 2, dw, dh);
  bitmap.close();

  // Soft dark gradient along the bottom so white text stays readable on any picture.
  const grad = ctx.createLinearGradient(0, H * 0.45, 0, H);
  grad.addColorStop(0, "rgba(0,0,0,0)");
  grad.addColorStop(1, "rgba(0,0,0,0.72)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, H * 0.45, W, H * 0.55);

  // Title: biggest size that fits in at most three lines, left aligned.
  // The site's heading font, as loaded by next/font (exposed as a CSS variable).
  const loaded = getComputedStyle(document.body).getPropertyValue("--font-bricolage").trim();
  const family = `${loaded ? `${loaded}, ` : ""}system-ui, sans-serif`;
  try {
    await document.fonts.load(`700 76px ${family}`);
  } catch {
    // Falls back to the system font.
  }
  const maxTextWidth = W * 0.7;
  let size = 76;
  let lines: string[] = [];
  for (; size >= 40; size -= 4) {
    ctx.font = `700 ${size}px ${family}`;
    lines = wrap(ctx, title.trim(), maxTextWidth);
    if (lines.length <= 3) break;
  }
  ctx.font = `700 ${size}px ${family}`;
  ctx.fillStyle = "#ffffff";
  ctx.textBaseline = "alphabetic";
  ctx.shadowColor = "rgba(0,0,0,0.45)";
  ctx.shadowBlur = 12;
  const lineHeight = Math.round(size * 1.12);
  const bottomY = H - 84;
  const startY = bottomY - (lines.length - 1) * lineHeight;
  lines.forEach((ln, i) => ctx.fillText(ln, PAD_X, startY + i * lineHeight));

  // Watermark: small, white, bottom right corner.
  ctx.shadowBlur = 6;
  ctx.font = `600 26px ${family}`;
  ctx.fillStyle = "rgba(255,255,255,0.92)";
  ctx.textAlign = "right";
  ctx.fillText(watermark, W - 40, H - 36);

  const blob: Blob | null = await new Promise((resolve) => canvas.toBlob(resolve, "image/webp", 0.9));
  if (!blob) throw new Error("Could not save the edited cover.");
  const base = file.name.replace(/\.[^.]+$/, "") || "cover";
  return new File([blob], `${base}.webp`, { type: "image/webp" });
}
