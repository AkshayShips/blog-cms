// Picture slots inside an article body.
//
// A pasted article marks where each picture belongs with one line:
//   <!-- IMAGE inline-1 | alt: ... | file: name.webp | prompt: ... -->
// It is an HTML comment, so the public page never shows it (the Markdown
// renderer ignores raw HTML), but the editor can read it, show the prompt, and
// swap it for the real picture once an image is uploaded.
// Pure text in and out: no React, no network.

export type ImageSlot = {
  id: string;
  alt: string;
  caption: string;
  file: string;
  prompt: string;
};

export type MarkdownImage = { alt: string; url: string };

const SLOT_LINE = /^[ \t]*<!--\s*IMAGE\s+([^|>]{1,40}?)\s*\|([^\n]*?)-->[ \t]*$/gim;

function clean(v: string): string {
  return v
    .replace(/\s+/g, " ")
    .replace(/\|/g, "/")
    .replace(/-{2,}>?/g, "-")
    .trim();
}

function parseFields(rest: string): Omit<ImageSlot, "id"> {
  const out = { alt: "", caption: "", file: "", prompt: "" };
  const re = /(?:^|\|)\s*(alt|caption|file|prompt)\s*:\s*/gi;
  const marks: { key: keyof typeof out; start: number; end: number }[] = [];
  let m: RegExpExecArray | null;
  while ((m = re.exec(rest)) !== null) {
    marks.push({ key: m[1].toLowerCase() as keyof typeof out, start: m.index, end: re.lastIndex });
  }
  marks.forEach((mk, i) => {
    out[mk.key] = rest
      .slice(mk.end, i + 1 < marks.length ? marks[i + 1].start : undefined)
      .replace(/\|\s*$/, "")
      .trim();
  });
  return out;
}

export function serializeSlot(slot: ImageSlot): string {
  const parts = [`IMAGE ${clean(slot.id).toLowerCase()}`];
  if (slot.alt) parts.push(`alt: ${clean(slot.alt)}`);
  if (slot.caption) parts.push(`caption: ${clean(slot.caption)}`);
  if (slot.file) parts.push(`file: ${clean(slot.file)}`);
  if (slot.prompt) parts.push(`prompt: ${clean(slot.prompt)}`);
  return `<!-- ${parts.join(" | ")} -->`;
}

/** Every picture slot still waiting for an image, in article order. */
export function parseImageSlots(content: string): ImageSlot[] {
  const out: ImageSlot[] = [];
  for (const m of content.matchAll(SLOT_LINE)) {
    out.push({ id: m[1].trim().toLowerCase(), ...parseFields(m[2]) });
  }
  return out;
}

/** The article without its slot lines: what readers, word counts and the SEO score should see. */
export function stripImageSlots(content: string): string {
  return content.replace(SLOT_LINE, "").replace(/\n{3,}/g, "\n\n");
}

/** Swap one slot line for new text (or remove it when `replacement` is empty). */
export function replaceSlot(content: string, id: string, replacement: string): string {
  let done = false;
  return content
    .replace(SLOT_LINE, (whole, slotId: string) => {
      if (done || slotId.trim().toLowerCase() !== id.toLowerCase()) return whole;
      done = true;
      return replacement;
    })
    .replace(/\n{3,}/g, "\n\n");
}

/** Change the alt text, caption or prompt kept in a slot line. */
export function updateSlot(content: string, id: string, patch: Partial<Omit<ImageSlot, "id">>): string {
  const slot = parseImageSlots(content).find((s) => s.id === id.toLowerCase());
  if (!slot) return content;
  return replaceSlot(content, id, serializeSlot({ ...slot, ...patch }));
}

/** Markdown for a finished picture: the image, plus a short caption line when there is one. */
export function imageMarkdown(alt: string, url: string, caption: string): string {
  const safeAlt = alt.replace(/[\[\]\n]/g, " ").replace(/\s+/g, " ").trim();
  // "Illustration" is no longer shown under pictures; any other caption is kept.
  const cap = caption.trim();
  return cap && cap.toLowerCase() !== "illustration" ? `![${safeAlt}](${url})\n\n*${cap}*` : `![${safeAlt}](${url})`;
}

/** Pictures already placed in the article, in order. */
export function parseMarkdownImages(content: string): MarkdownImage[] {
  const out: MarkdownImage[] = [];
  for (const m of stripImageSlots(content).matchAll(/!\[([^\]]*)\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g)) {
    out.push({ alt: m[1], url: m[2] });
  }
  return out;
}

/** Rewrite the alt text of the picture at `index` (counting only placed pictures). */
export function setImageAlt(content: string, index: number, alt: string): string {
  let n = -1;
  const safe = alt.replace(/[\[\]\n]/g, " ").replace(/\s+/g, " ").trim();
  return content.replace(/!\[([^\]]*)\]\(([^)\s]+)((?:\s+"[^"]*")?)\)/g, (whole, _a: string, url: string, title: string) => {
    n++;
    return n === index ? `![${safe}](${url}${title})` : whole;
  });
}

/** The last "##" heading above each slot, by slot id ("" when the slot is above all headings). */
export function slotPositions(content: string): Record<string, string> {
  const out: Record<string, string> = {};
  let heading = "";
  for (const line of content.split("\n")) {
    const h = /^#{2,3}\s+(.+?)\s*#*\s*$/.exec(line.trim());
    if (h) heading = h[1].replace(/[*_`]/g, "");
    const s = new RegExp(SLOT_LINE.source, "i").exec(line);
    if (s) out[s[1].trim().toLowerCase()] = heading;
  }
  return out;
}

/** For the editor preview only: show each empty slot as a quote box instead of nothing. */
export function slotsForPreview(content: string): string {
  return content.replace(SLOT_LINE, (_w, id: string) => `> Picture slot: ${id.trim()}. Upload the image in the Pictures box below.`);
}
