// Reads a pasted article and works out which part is the title, meta description,
// slug and so on. Pure text in, plain data out: no React, no network, so it can be
// tested on its own. The admin editor calls parseArticlePaste() and copies the
// detected fields into the form. Nothing is saved from here.
//
// Accepted shapes (all of them can be mixed):
//   Title: ...            labels, any order, before the body
//   **Meta description:** ...   bold labels
//   ---\ntitle: ...\n---   front matter
//   # Heading               a first H1 becomes the title when there is no Title label
//   [IMAGE id | alt: .. | caption: .. | file: .. | prompt: ..]   a picture placeholder, one line, where the picture goes.
//     It is kept in the body as an HTML comment (see image-slots.ts) so the editor can show the prompt and fill it later.
//   === END OF PASTE BLOCK ===   a whole article file: later notes are not part of the article
// Author and reviewer lines are ignored on purpose: a reviewer name may only be
// entered by hand, and only when a real licensed vet reviewed the article.
import { serializeSlot, stripImageSlots } from "./image-slots";
import { slugify } from "./slug";

export type PasteFieldKey =
  | "title"
  | "seoTitle"
  | "seoDescription"
  | "slug"
  | "focusKeyword"
  | "excerpt"
  | "categoryName"
  | "tags"
  | "coverImageAlt"
  | "content";

export type Detected = {
  field: PasteFieldKey;
  source: "label" | "heading" | "first line" | "built from keyword" | "built from title" | "first paragraph";
};

export type PasteResult = {
  fields: Partial<Record<PasteFieldKey, string>>;
  detected: Detected[];
  imagePrompts: { id: string; prompt: string }[];
  ignored: string[];
  warnings: string[];
};

type LabelKey = PasteFieldKey | "imagePrompt" | "ignore";

const LABEL_GROUPS: [LabelKey, string[]][] = [
  ["title", ["title", "post title", "article title", "page title", "headline", "h1"]],
  ["seoTitle", ["seo title", "meta title", "title tag"]],
  ["seoDescription", ["meta description", "seo description", "meta desc", "description"]],
  ["slug", ["slug", "url slug", "permalink", "url", "url path"]],
  [
    "focusKeyword",
    [
      "focus keyword",
      "focus keyphrase",
      "focus key phrase",
      "primary keyword",
      "target keyword",
      "main keyword",
      "keyphrase",
      "keyword",
    ],
  ],
  ["excerpt", ["excerpt", "summary", "short summary"]],
  ["categoryName", ["category", "primary category"]],
  ["tags", ["tags", "tag"]],
  [
    "coverImageAlt",
    [
      "cover alt text",
      "cover image alt text",
      "cover image alt",
      "cover alt",
      "banner alt text",
      "banner image alt text",
      "featured image alt text",
      "featured image alt",
      "image alt text",
      "alt text",
      "alt",
    ],
  ],
  [
    "imagePrompt",
    ["cover image prompt", "cover prompt", "image prompt", "featured image prompt", "banner image prompt"],
  ],
  [
    "ignore",
    [
      "reviewed by",
      "reviewer",
      "medically reviewed by",
      "author",
      "byline",
      "written by",
      "fact checked by",
      "fact-checked by",
    ],
  ],
];

const LABEL_MAP = new Map<string, LabelKey>();
for (const [key, names] of LABEL_GROUPS) for (const n of names) LABEL_MAP.set(n.replace(/-/g, " "), key);

// "**Title:** x", "Title: x", "- title: x", "Image prompt 2: x"
const LABEL_LINE =
  /^\s*(?:[-*+]\s+)?(?:\*\*|__)?\s*([A-Za-z][A-Za-z0-9 /_-]{0,40}?)\s*(?:\*\*|__)?\s*[:：]\s*(?:\*\*|__)?\s*(.*)$/;

type Parsed = { key: LabelKey; value: string; promptNumber?: string };

function readLabel(line: string): Parsed | null {
  if (/^\s*\|/.test(line) || /^\s*#/.test(line)) return null; // table row or heading
  const m = LABEL_LINE.exec(line);
  if (!m) return null;
  let name = m[1].toLowerCase().replace(/[_]/g, " ").replace(/\s+/g, " ").trim().replace(/-/g, " ");
  let promptNumber: string | undefined;
  const numbered = /^(.*?)\s+(\d{1,2})$/.exec(name);
  if (numbered && LABEL_MAP.get(numbered[1]) === "imagePrompt") {
    name = numbered[1];
    promptNumber = numbered[2];
  }
  const key = LABEL_MAP.get(name);
  if (!key) return null;
  return { key, value: cleanValue(m[2]), promptNumber };
}

function cleanValue(v: string): string {
  let s = v.trim();
  s = s.replace(/^(\*\*|__)\s*/, "").replace(/\s*(\*\*|__)$/, "");
  s = s.replace(/^`+|`+$/g, "");
  s = s.replace(/^["“”'‘’]+|["“”'‘’]+$/g, "");
  return s.trim();
}

function plainText(md: string): string {
  return md
    .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/[*_`>#]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function wordCount(s: string): number {
  return s.trim() ? s.trim().split(/\s+/).length : 0;
}

// Text a chatbot leaves behind. Matches the hard-fail list in the clean-copy checks.
const LEFTOVERS: RegExp[] = [
  /as an ai\b/i,
  /language model/i,
  /\bchatgpt\b/i,
  /\bopenai\b/i,
  /i hope this helps/i,
  /let me know if/i,
  /\bcertainly[!,]/i,
  /\bsure, here/i,
  /knowledge cutoff/i,
  /oai_citation/i,
  /turn\d+search/i,
  /utm_source=(chatgpt|openai|claude)/i,
  /lorem ipsum/i,
  /\[insert/i,
  /\[citation needed\]/i,
];

const MAX_SLUG_WORDS = 6;
const STOP_WORDS = new Set(["a", "an", "and", "the", "to", "of", "for", "in", "on", "how", "why", "what", "when", "is", "are", "with", "your", "my"]);

export function parseArticlePaste(input: string): PasteResult {
  const fields: Partial<Record<PasteFieldKey, string>> = {};
  const detected: Detected[] = [];
  const imagePrompts: { id: string; prompt: string }[] = [];
  const ignored: string[] = [];
  const warnings: string[] = [];

  const mark = (field: PasteFieldKey, value: string, source: Detected["source"]) => {
    if (!value) return;
    fields[field] = value;
    const existing = detected.findIndex((d) => d.field === field);
    if (existing >= 0) detected.splice(existing, 1);
    detected.push({ field, source });
  };

  let text = input.replace(/^﻿/, "").replace(/\r\n?/g, "\n").trim();
  // A whole paste wrapped in one code fence: unwrap it.
  const fenced = /^```[a-zA-Z]*\n([\s\S]*?)\n```$/.exec(text);
  if (fenced && !fenced[1].includes("```")) text = fenced[1].trim();
  // A whole article file: everything after the "END OF PASTE BLOCK" line is notes, not the article.
  const endMarker = /^[ \t]*(?:<!--|[=#>\-*_ \t])*end of paste block[ \t]*(?:-->|[=#>\-*_ \t])*$/im.exec(text);
  if (endMarker) text = text.slice(0, endMarker.index).trim();

  if (!text) {
    return { fields, detected, imagePrompts, ignored, warnings: ["Nothing was pasted."] };
  }

  const lines = text.split("\n");

  const handleLabel = (p: Parsed, rawLine: string) => {
    if (p.key === "ignore") {
      ignored.push(rawLine.trim());
    } else if (p.key === "imagePrompt") {
      if (p.value) imagePrompts.push({ id: p.promptNumber ? `image ${p.promptNumber}` : "cover", prompt: p.value });
    } else if (p.value && !fields[p.key as PasteFieldKey]) {
      mark(p.key as PasteFieldKey, p.value, "label");
    }
  };

  // Phase A: the top block of labels, front matter and an optional first H1.
  let i = 0;
  let h1: string | null = null;
  let labelsFound = 0;
  let inFront = false;
  for (; i < lines.length; i++) {
    const line = lines[i];
    if (!line.trim()) continue;
    if (/^(-{3,}|\*{3,}|_{3,})\s*$/.test(line.trim())) {
      if (i === 0) {
        inFront = true;
        continue;
      }
      if (inFront || labelsFound > 0 || h1) {
        i++;
        break;
      }
      continue;
    }
    const h = /^#\s+(.+?)\s*#*$/.exec(line);
    if (h) {
      if (h1 !== null) break;
      h1 = cleanValue(h[1]);
      continue;
    }
    const label = readLabel(line);
    if (label) {
      labelsFound++;
      handleLabel(label, line);
      continue;
    }
    break;
  }
  let body = lines.slice(i);

  // Phase A2: picture placeholders written where the picture belongs, one line each:
  //   [IMAGE inline-1 | alt: ... | caption: ... | file: ... | prompt: ...]
  // Each one stays in the body as a hidden comment line (so it saves with the post and the editor
  // can show its prompt and alt text), and is also listed with the heading it follows.
  {
    const kept: string[] = [];
    let lastHeading = "";
    for (const raw of body) {
      const t = raw.trim();
      const hm = /^#{1,6}\s+(.+)$/.exec(t);
      if (hm) lastHeading = hm[1].trim();
      const im = /^\[IMAGE\s+([^|\]]{1,40}?)\s*\|(.+)\]$/i.exec(t) ?? /^<!--\s*IMAGE\s+([^|>]{1,40}?)\s*\|(.+?)-->$/i.exec(t);
      if (!im) {
        kept.push(raw);
        continue;
      }
      const parts: Record<string, string> = {};
      const re = /(?:^|\|)\s*(alt|caption|file|prompt)\s*:\s*/gi;
      const marks: { key: string; start: number; end: number }[] = [];
      let mm: RegExpExecArray | null;
      while ((mm = re.exec(im[2])) !== null) marks.push({ key: mm[1].toLowerCase(), start: mm.index, end: re.lastIndex });
      marks.forEach((m, k) => {
        parts[m.key] = im[2].slice(m.end, k + 1 < marks.length ? marks[k + 1].start : undefined).trim().replace(/\|\s*$/, "").trim();
      });
      const id = im[1].trim().toLowerCase();
      const where = id === "cover" ? "top of the article" : lastHeading ? `after “${lastHeading}”` : "top of the article";
      if (parts.prompt) imagePrompts.push({ id: `${id} (${where})`, prompt: cleanValue(parts.prompt) });
      else warnings.push(`Image placeholder "${id}" has no prompt.`);
      if (id === "cover" && parts.alt && !fields.coverImageAlt) mark("coverImageAlt", cleanValue(parts.alt), "label");
      kept.push(
        serializeSlot({
          id,
          alt: cleanValue(parts.alt ?? ""),
          caption: cleanValue(parts.caption ?? ""),
          file: cleanValue(parts.file ?? ""),
          prompt: cleanValue(parts.prompt ?? ""),
        }),
      );
    }
    body = kept;
  }

  // Phase B: an "Image prompts" section at the end is collected and taken out of the body.
  const sectionAt = body.findIndex((l) => /^#{2,3}\s*(image prompts?|images? and alt text|image ideas)\s*$/i.test(l.trim()));
  if (sectionAt >= 0) {
    const level = /^(#+)/.exec(body[sectionAt].trim())![1].length;
    let end = body.length;
    for (let k = sectionAt + 1; k < body.length; k++) {
      const hm = /^(#+)\s/.exec(body[k].trim());
      if (hm && hm[1].length <= level) {
        end = k;
        break;
      }
    }
    let n = 0;
    for (const raw of body.slice(sectionAt + 1, end)) {
      const t = raw.replace(/^\s*(?:[-*+]|\d+[.)])\s+/, "").trim();
      if (!t) continue;
      const m = /^(?:\*\*|__)?([^:*]{1,30}?)(?:\*\*|__)?\s*[:–—-]\s*(.{12,})$/.exec(t);
      n++;
      imagePrompts.push(m ? { id: m[1].trim().toLowerCase(), prompt: cleanValue(m[2]) } : { id: `image ${n}`, prompt: cleanValue(t) });
    }
    body = [...body.slice(0, sectionAt), ...body.slice(end)];
  }

  // Phase C: labels that were put at the end of the article instead of the top.
  const tailStart = Math.max(0, body.length - 25);
  let inCode = false;
  const kept: string[] = [];
  body.forEach((line, idx) => {
    if (/^\s*```/.test(line)) inCode = !inCode;
    if (idx >= tailStart && !inCode) {
      const label = readLabel(line);
      const tailOk: LabelKey[] = ["seoTitle", "seoDescription", "slug", "focusKeyword", "categoryName", "tags", "coverImageAlt", "imagePrompt", "ignore"];
      if (label && tailOk.includes(label.key) && (label.key === "imagePrompt" || label.key === "ignore" || !fields[label.key as PasteFieldKey])) {
        handleLabel(label, line);
        return;
      }
    }
    kept.push(line);
  });
  body = kept;

  // A leading H1 inside the body is the title, not part of the text.
  const firstIdx = body.findIndex((l) => l.trim());
  if (firstIdx >= 0) {
    const h = /^#\s+(.+?)\s*#*$/.exec(body[firstIdx]);
    if (h) {
      if (h1 === null) h1 = cleanValue(h[1]);
      body.splice(firstIdx, 1);
    }
  }
  if (!fields.title && h1) mark("title", h1, "heading");

  // Last resort for a title: a short first line followed by a blank line.
  if (!fields.title) {
    const idx = body.findIndex((l) => l.trim());
    if (idx >= 0) {
      const l = body[idx].trim();
      const next = body[idx + 1];
      if (
        wordCount(l) <= 18 &&
        l.length <= 110 &&
        !/^[#>|*\-+!\d]/.test(l) &&
        (next === undefined || !next.trim())
      ) {
        mark("title", cleanValue(l), "first line");
        body.splice(idx, 1);
        warnings.push("No title label or heading found. The first line was used as the title. Check it.");
      }
    }
  }

  const content = body.join("\n").replace(/\n{3,}/g, "\n\n").trim();
  if (content) mark("content", content, "label");
  else warnings.push("No article body was found after the details.");
  // "content" is the rest of the text, not a label: describe it that way.
  const ci = detected.findIndex((d) => d.field === "content");
  if (ci >= 0) detected[ci] = { field: "content", source: "first paragraph" };

  // Tidy values.
  if (fields.slug) {
    let s = fields.slug.trim();
    s = s.replace(/^https?:\/\/[^/]+/i, "").split(/[?#]/)[0];
    const parts = s.split("/").filter(Boolean);
    if (parts[0] === "blog" && parts.length > 1) parts.shift();
    s = slugify(parts[parts.length - 1] ?? "");
    if (s) fields.slug = s;
    else delete fields.slug;
  }
  if (fields.tags) {
    const seen = new Set<string>();
    const list = fields.tags
      .split(/[,;|]/)
      .map((t) => t.trim().replace(/^#\s*/, "").trim())
      .filter((t) => {
        const k = t.toLowerCase();
        if (!t || seen.has(k)) return false;
        seen.add(k);
        return true;
      });
    fields.tags = list.join(", ");
    if (!fields.tags) delete fields.tags;
  }

  // Built values, so a bare paste still gives a complete form.
  if (!fields.slug) {
    const fromKeyword = fields.focusKeyword ? slugify(fields.focusKeyword) : "";
    const base = fromKeyword || (fields.title ? slugify(fields.title) : "");
    if (base) {
      const words = base.split("-").slice(0, MAX_SLUG_WORDS);
      // Do not end on a dangling word such as "how" or "to".
      while (words.length > 2 && STOP_WORDS.has(words[words.length - 1])) words.pop();
      mark("slug", words.join("-"), fromKeyword ? "built from keyword" : "built from title");
    }
  }
  if (!fields.excerpt && content) {
    const para = stripImageSlots(content)
      .split(/\n\s*\n/)
      .map((p) => p.trim())
      .find((p) => p && !/^[#>|!\-*+]/.test(p) && !/^\d+[.)]\s/.test(p));
    if (para) {
      let t = plainText(para);
      if (t.length > 200) {
        const cut = t.slice(0, 200);
        const stop = Math.max(cut.lastIndexOf(". "), cut.lastIndexOf("? "), cut.lastIndexOf("! "));
        t = stop > 80 ? cut.slice(0, stop + 1) : cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:]$/, "") + "…";
      }
      mark("excerpt", t, "first paragraph");
    }
  }

  // Warnings, in the order a person would fix them.
  const title = fields.title ?? "";
  if (!title) warnings.push("No title found. Add a line such as “Title: …”.");
  if (title.length > 200) warnings.push(`Title is ${title.length} characters; the limit is 200.`);
  const seoTitleLen = (fields.seoTitle || title).length;
  if (seoTitleLen && (seoTitleLen < 30 || seoTitleLen > 60)) {
    warnings.push(`SEO title is ${seoTitleLen} characters. Best is 30 to 60.${fields.seoTitle ? "" : " Add an “SEO title:” line."}`);
  }
  if (!fields.seoDescription) {
    warnings.push("No meta description found. The excerpt will be used until you add one (best: 120 to 160 characters).");
  } else if (fields.seoDescription.length < 120 || fields.seoDescription.length > 160) {
    warnings.push(`Meta description is ${fields.seoDescription.length} characters. Best is 120 to 160.`);
  }
  if (fields.slug && fields.slug.split("-").length > MAX_SLUG_WORDS) {
    warnings.push(`Slug has ${fields.slug.split("-").length} words. Best is ${MAX_SLUG_WORDS} or fewer.`);
  }
  if (!fields.focusKeyword) {
    warnings.push("No focus keyword found. Add a line such as “Focus keyword: …”.");
  } else {
    const w = wordCount(fields.focusKeyword);
    if (w < 2 || w > 6) warnings.push(`Focus keyword has ${w} word${w === 1 ? "" : "s"}. Best is 2 to 6.`);
  }
  if (!fields.coverImageAlt) warnings.push("No cover image alt text found.");
  if (content && /^#\s/m.test(stripImageSlots(content))) {
    warnings.push("The body still has a level 1 heading (# ). The page title is already the H1; use ## for sections.");
  }
  const hit = LEFTOVERS.find((re) => re.test(text));
  if (hit) {
    const found = hit.exec(text);
    warnings.push(`Possible chatbot leftover in the text: “${found ? found[0] : ""}”. Remove it before publishing.`);
  }
  if (/\b[Cc]\d{3}\b/.test(content)) warnings.push("The body may contain claim ids such as C012. Remove them.");
  if (ignored.length) {
    warnings.push("Author or reviewer lines were ignored. Set the author in the Trust section, and a reviewer only if a licensed vet really reviewed this article.");
  }

  return { fields, detected, imagePrompts, ignored, warnings };
}

/**
 * True when pasted text looks like a whole article file (labelled fields at the top)
 * rather than an ordinary piece of text. The editor uses this to fill the form
 * automatically the moment such a paste lands in the body box.
 */
export function looksLikeArticlePaste(input: string): boolean {
  let text = input.replace(/^﻿/, "").replace(/\r\n?/g, "\n").trim();
  const fenced = /^```[a-zA-Z]*\n([\s\S]*?)\n```$/.exec(text);
  if (fenced && !fenced[1].includes("```")) text = fenced[1].trim();
  if (text.length < 300) return false;
  const head = text.split("\n").slice(0, 25).join("\n");
  const labels = head.match(/^[ \t]*(?:\*\*)?(title|seo title|meta description|slug|focus keyword|excerpt|category|tags|cover alt text)(?:\*\*)?\s*:/gim) ?? [];
  const distinct = new Set(labels.map((l) => l.replace(/[*:]/g, "").trim().toLowerCase()));
  return distinct.size >= 3 || (distinct.has("title") && /^\s*---\s*$/m.test(head));
}
