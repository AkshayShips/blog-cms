// On-page SEO scoring for a post, out of 100. Pure functions: the editor runs it
// live in the browser and the admin list runs it on the server.
//
// What the checks are based on (Google Search Central + industry practice):
//  - Google sets NO character limit for titles or descriptions, but truncates
//    them to fit the screen, so we check the lengths that display fully:
//    titles up to ~60 characters, descriptions ~120-160.
//  - Google ignores the "keywords" meta tag, so there is no keywords field.
//    Instead we check that the one phrase you target (the focus keyword) is
//    used naturally in the places searchers and crawlers look first.
//  - Google gives no word-count target. Word count here is a depth heuristic
//    for competitive topics, not a ranking rule.
//  - Trust matters most for health topics (YMYL): sources, a reviewer and
//    clear structure (headings, FAQ) are rewarded.
// A 100/100 means "nothing left to fix on the page". It cannot promise a #1
// ranking: competition, backlinks and site authority matter too.

import { stripImageSlots } from "@/lib/image-slots";

export type CheckStatus = "pass" | "warn" | "fail";
export type CheckGroup = "Keyword and snippet" | "Content" | "Links and images" | "Trust and structure";

export interface SeoInput {
  title: string;
  slug: string;
  content: string;
  excerpt: string;
  seoTitle: string;
  seoDescription: string;
  focusKeyword: string;
  coverImageUrl: string;
  coverImageAlt: string;
  categoryName: string;
  tags: string;
  reviewedBy: string;
  /** Host of the site, e.g. "example.com", to tell internal links from external. */
  siteHost?: string;
}

export interface SeoCheck {
  id: string;
  group: CheckGroup;
  label: string;
  max: number;
  earned: number;
  status: CheckStatus;
  /** What was measured, in plain words. */
  detail: string;
  /** What to do to earn the missing points (empty when passed). */
  fix: string;
}

export interface SeoResult {
  score: number;
  grade: "Ready to rank" | "Almost there" | "Needs work" | "Not ready";
  checks: SeoCheck[];
  /** Failing checks, biggest gain first. */
  plan: SeoCheck[];
  stats: { words: number; headings: number; internalLinks: number; externalLinks: number; avgSentence: number };
}

const STOP = new Set(["a", "an", "the", "and", "or", "of", "to", "for", "in", "on", "your", "my", "is", "are", "do", "does", "how", "what", "can"]);

export function normalize(s: string): string {
  return s.toLowerCase().replace(/[^a-z0-9\s'-]/g, " ").replace(/\s+/g, " ").trim();
}

function tokens(s: string): string[] {
  return normalize(s).split(" ").filter(Boolean);
}

function containsPhrase(text: string, kw: string): boolean {
  const k = normalize(kw);
  return k.length > 0 && ` ${normalize(text)} `.includes(` ${k} `);
}

function countPhrase(text: string, kw: string): number {
  const k = normalize(kw);
  if (!k) return 0;
  const hay = ` ${normalize(text)} `;
  let n = 0;
  let i = hay.indexOf(` ${k} `);
  while (i !== -1) {
    n++;
    i = hay.indexOf(` ${k} `, i + k.length);
  }
  return n;
}

/** Markdown to plain text (code, images and URLs removed). */
export function plainText(md: string): string {
  return md
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/`[^`]*`/g, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/<[^>]+>/g, " ")
    .replace(/^\s{0,3}#{1,6}\s+/gm, "")
    .replace(/^\s*[-*+]\s+/gm, "")
    .replace(/^\s*\d+\.\s+/gm, "")
    .replace(/[*_>~|]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function headings(md: string): { level: number; text: string }[] {
  const out: { level: number; text: string }[] = [];
  let inCode = false;
  for (const line of md.split("\n")) {
    if (/^\s*```/.test(line)) inCode = !inCode;
    if (inCode) continue;
    const m = /^(#{1,6})\s+(.+?)\s*#*\s*$/.exec(line);
    if (m) out.push({ level: m[1].length, text: m[2].replace(/[*_`]/g, "") });
  }
  return out;
}

function links(md: string): { text: string; href: string }[] {
  const out: { text: string; href: string }[] = [];
  const re = /(!?)\[([^\]]*)\]\(([^)\s]+)[^)]*\)/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(md))) if (!m[1]) out.push({ text: m[2], href: m[3] });
  // Links with "new tab" or "nofollow" are saved as HTML.
  for (const h of md.matchAll(/<a\s[^>]*?href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/gi)) {
    out.push({ text: h[2].replace(/<[^>]+>/g, ""), href: h[1] });
  }
  return out;
}

function images(md: string): { alt: string }[] {
  const out: { alt: string }[] = [];
  const re = /!\[([^\]]*)\]\(([^)\s]+)/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(md))) out.push({ alt: m[1] });
  return out;
}

function make(
  id: string,
  group: CheckGroup,
  label: string,
  max: number,
  ratio: number,
  detail: string,
  fix: string,
): SeoCheck {
  const earned = Math.round(max * ratio * 10) / 10;
  const status: CheckStatus = ratio >= 1 ? "pass" : ratio > 0 ? "warn" : "fail";
  return { id, group, label, max, earned, status, detail, fix: ratio >= 1 ? "" : fix };
}

export function scorePost(rawInput: SeoInput): SeoResult {
  // Hidden picture-slot comments are not part of what readers see.
  const input: SeoInput = { ...rawInput, content: stripImageSlots(rawInput.content) };
  const kw = input.focusKeyword.trim();
  const kwTokens = tokens(kw).filter((t) => !STOP.has(t));
  const effTitle = (input.seoTitle.trim() || input.title.trim());
  const effDesc = (input.seoDescription.trim() || input.excerpt.trim());
  const text = plainText(input.content);
  const words = text ? text.split(/\s+/).length : 0;
  const hs = headings(input.content);
  const h2s = hs.filter((h) => h.level === 2);
  const subheads = hs.filter((h) => h.level === 2 || h.level === 3);
  const ls = links(input.content);
  const host = (input.siteHost ?? "").toLowerCase();
  const isInternal = (href: string) =>
    (href.startsWith("/") && !href.startsWith("//")) || (host !== "" && href.toLowerCase().includes(host));
  const internal = ls.filter((l) => isInternal(l.href));
  const external = ls.filter((l) => /^https?:\/\//i.test(l.href) && !isInternal(l.href));
  const imgs = images(input.content);
  const sentences = text.split(/(?<=[.!?])\s+/).filter((s) => s.split(/\s+/).length > 2);
  const avgSentence = sentences.length ? words / sentences.length : 0;
  const paragraphs = input.content
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter((p) => p && !/^(#|[-*+]\s|\d+\.\s|```|\||!\[|>)/.test(p));
  const longest = paragraphs.reduce((m, p) => Math.max(m, plainText(p).split(/\s+/).length), 0);
  const hasList = /^\s*([-*+]|\d+\.)\s+\S/m.test(input.content) || /^\s*\|.+\|\s*$/m.test(input.content);
  const first100 = text.split(/\s+/).slice(0, 100).join(" ");
  const tagCount = input.tags.split(",").map((t) => t.trim()).filter(Boolean).length;
  const slugText = input.slug.replace(/-/g, " ");
  const kwCount = kw ? countPhrase(text, kw) : 0;
  const density = words > 0 ? ((kwCount * Math.max(1, tokens(kw).length)) / words) * 100 : 0;

  const c: SeoCheck[] = [];
  const G1: CheckGroup = "Keyword and snippet";
  const G2: CheckGroup = "Content";
  const G3: CheckGroup = "Links and images";
  const G4: CheckGroup = "Trust and structure";

  // ---- Keyword and snippet (32) ----
  c.push(make("kw-set", G1, "Focus keyword chosen", 4, kw ? 1 : 0, kw ? `Targeting "${kw}".` : "No focus keyword set.",
    "Pick the one phrase a person would type into Google to find this article (e.g. \"how often to vaccinate a dog\") and enter it in the Focus keyword box."));

  const kwLen = tokens(kw).length;
  c.push(make("kw-len", G1, "Keyword is specific (2 to 6 words)", 1, !kw ? 0 : kwLen >= 2 && kwLen <= 6 ? 1 : 0.5,
    `${kwLen} word${kwLen === 1 ? "" : "s"}.`,
    kwLen < 2 ? "One-word keywords are too broad to win. Make it a specific phrase, e.g. add the pet or the situation." : "Very long phrases are rarely searched exactly. Trim it to the core 2 to 6 words."));

  const tl = effTitle.length;
  const tRatio = tl >= 30 && tl <= 60 ? 1 : (tl >= 20 && tl < 30) || (tl > 60 && tl <= 70) ? 0.5 : 0;
  c.push(make("title-len", G1, "Title length fits in Google results", 6, tl === 0 ? 0 : tRatio, `${tl} characters (best 30 to 60).`,
    tl > 60 ? `Cut ${tl - 60} characters: Google truncates titles at about 60 characters, so the end gets lost. Put the keyword first and drop filler words.` : "Make the title more descriptive: 30 to 60 characters, with the main keyword near the start."));

  c.push(make("title-kw", G1, "Focus keyword in the title", 5, !kw ? 0 : containsPhrase(effTitle, kw) ? 1 : kwTokens.length && kwTokens.every((t) => normalize(effTitle).includes(t)) ? 0.6 : 0,
    kw ? (containsPhrase(effTitle, kw) ? "Exact phrase found." : "Exact phrase not found.") : "Needs a focus keyword.",
    `Use the exact phrase "${kw || "your keyword"}" in the SEO title, ideally within the first few words.`));

  const dl = effDesc.length;
  const dRatio = dl >= 120 && dl <= 160 ? 1 : (dl >= 70 && dl < 120) || (dl > 160 && dl <= 180) ? 0.5 : 0;
  c.push(make("desc-len", G1, "Meta description length", 6, dl === 0 ? 0 : dRatio, `${dl} characters (best 120 to 160).`,
    dl === 0 ? "Write a meta description (the SEO description box). Summarise the answer and give a reason to click." :
    dl > 160 ? `Trim ${dl - 160} characters: anything past ~160 is cut off with "...".` : `Add ${120 - dl} or more characters: a fuller description (120 to 160) earns more space in results.`));

  c.push(make("desc-kw", G1, "Focus keyword in the description", 4, !kw ? 0 : containsPhrase(effDesc, kw) ? 1 : 0,
    kw ? (containsPhrase(effDesc, kw) ? "Found." : "Not found.") : "Needs a focus keyword.",
    `Work the phrase "${kw || "your keyword"}" into the description naturally. Google bolds matching words, which lifts clicks.`));

  const slugOk = kwTokens.length > 0 && kwTokens.every((t) => slugText.includes(t));
  c.push(make("slug-kw", G1, "Focus keyword in the URL", 3, !kw ? 0 : slugOk ? 1 : 0, `/blog/${input.slug || "…"}`,
    `Make the slug contain the keyword words, e.g. /blog/${kwTokens.join("-") || "your-keyword"}.`));

  const slugWords = input.slug.split("-").filter(Boolean).length;
  c.push(make("slug-short", G1, "Short, clean URL", 2, input.slug && slugWords <= 6 ? 1 : input.slug && slugWords <= 8 ? 0.5 : 0, `${slugWords} words in the slug.`,
    "Shorten the slug to about 3 to 6 words and drop filler words (a, the, of)."));

  // ---- Content (30) ----
  const wcRatio = words >= 1200 ? 1 : words >= 800 ? 0.75 : words >= 500 ? 0.4 : 0;
  c.push(make("words", G2, "In-depth content", 8, wcRatio, `${words} words (aim for 1,200+ on competitive health topics).`,
    `Add about ${Math.max(0, 1200 - words)} more words of real substance: examples, edge cases, what a vet would check, when to seek help. Google has no word target; depth is what beats competing pages.`));

  c.push(make("kw-intro", G2, "Keyword in the opening paragraph", 4, !kw ? 0 : containsPhrase(first100, kw) ? 1 : 0, kw ? (containsPhrase(first100, kw) ? "Found in the first 100 words." : "Not in the first 100 words.") : "Needs a focus keyword.",
    `Say "${kw || "your keyword"}" in the first one or two sentences and answer the question straight away.`));

  const dRat = !kw || words === 0 ? 0 : density >= 0.3 && density <= 2 ? 1 : (density >= 0.1 && density < 0.3) || (density > 2 && density <= 3) ? 0.5 : 0;
  c.push(make("density", G2, "Natural keyword use (no stuffing)", 4, dRat, kw ? `${density.toFixed(2)}% density (${kwCount} uses). Healthy: 0.3% to 2%.` : "Needs a focus keyword.",
    density > 2 ? "The keyword is repeated too often. Replace some uses with synonyms and related phrases." : `Use the exact phrase a few more times (about ${Math.max(1, Math.ceil(words * 0.005) - kwCount)} more), and use related terms too.`));

  c.push(make("h2", G2, "Clear section headings (H2)", 5, h2s.length >= 3 ? 1 : h2s.length >= 1 ? 0.4 : 0, `${h2s.length} H2 heading${h2s.length === 1 ? "" : "s"} (aim for 3 or more).`,
    "Break the article into sections with ## headings. Phrase them like the questions people ask."));

  c.push(make("h2-kw", G2, "Keyword or its words in a subheading", 3, !kw ? 0 : subheads.some((h) => containsPhrase(h.text, kw)) ? 1 : subheads.some((h) => kwTokens.some((t) => normalize(h.text).includes(t))) ? 0.5 : 0, kw ? "Checked H2/H3 headings." : "Needs a focus keyword.",
    `Include the phrase (or most of its words) in at least one H2 or H3.`));

  c.push(make("no-h1", G2, "One H1 only (the title)", 2, hs.some((h) => h.level === 1) ? 0 : 1, hs.some((h) => h.level === 1) ? "Found a # heading in the body." : "No extra H1.",
    "Remove the single-# heading from the body. The post title is already the page's H1; use ## for sections."));

  const sRat = avgSentence === 0 ? 0 : avgSentence <= 20 ? 1 : avgSentence <= 25 ? 0.5 : 0;
  c.push(make("sentences", G2, "Readable sentences", 3, sRat, `Average ${avgSentence.toFixed(1)} words per sentence (aim for 20 or fewer).`,
    "Split long sentences. Most pet owners read on a phone, often while worried; short sentences are easier to act on."));

  c.push(make("paras", G2, "Short paragraphs", 2, longest === 0 ? 0 : longest <= 120 ? 1 : longest <= 170 ? 0.5 : 0, `Longest paragraph: ${longest} words (aim for 120 or fewer).`,
    "Split the longest paragraph into two or three. Aim for 2 to 4 sentences each."));

  c.push(make("list", G2, "Scannable list or table", 1, hasList ? 1 : 0, hasList ? "Found." : "None found.",
    "Add a bulleted list, numbered steps or a table. These are also what Google and AI answers lift into snippets."));

  // ---- Links and images (15) ----
  c.push(make("cover", G3, "Cover image set", 3, input.coverImageUrl.trim() ? 1 : 0, input.coverImageUrl.trim() ? "Set." : "Missing.",
    "Upload a cover image (1200x630 or larger works best for social sharing and Discover)."));

  const alt = input.coverImageAlt.trim();
  c.push(make("cover-alt", G3, "Cover image alt text", 3, !alt ? 0 : kw && containsPhrase(alt, kw) ? 1 : kwTokens.some((t) => normalize(alt).includes(t)) ? 1 : 0.7, alt ? `"${alt.slice(0, 60)}${alt.length > 60 ? "…" : ""}"` : "Missing.",
    alt ? "Mention what the image shows using a word or two from the keyword." : "Describe the image in one sentence (for accessibility and image search), e.g. \"Veterinarian giving a puppy its vaccine\"."));

  const allAlt = imgs.length > 0 && imgs.every((i) => i.alt.trim().length > 3);
  c.push(make("inline-img", G3, "Images in the article, all with alt text", 2, imgs.length === 0 ? 0 : allAlt ? 1 : 0.5, `${imgs.length} inline image${imgs.length === 1 ? "" : "s"}.`,
    imgs.length === 0 ? "Add at least one helpful image or diagram with the Insert image button." : "Give every image descriptive alt text inside the ![ ] brackets."));

  c.push(make("internal", G3, "Internal links (2 or more)", 4, internal.length >= 2 ? 1 : internal.length === 1 ? 0.5 : 0, `${internal.length} internal link${internal.length === 1 ? "" : "s"}.`,
    "Link to 2 or more related articles on this site using descriptive link text (e.g. [flea prevention guide](/blog/...)). It helps Google crawl the site and keeps readers longer."));

  c.push(make("external", G3, "Links to trusted sources (2 or more)", 3, external.length >= 2 ? 1 : external.length === 1 ? 0.5 : 0, `${external.length} external link${external.length === 1 ? "" : "s"}.`,
    "Link to primary sources such as AAHA, AVMA, Cornell, the Merck Veterinary Manual or peer-reviewed studies. It backs up your claims."));

  // ---- Trust and structure (23) ----
  c.push(make("reviewer", G4, "Professional reviewer shown", 6, input.reviewedBy.trim() ? 1 : 0, input.reviewedBy.trim() ? `Reviewed by ${input.reviewedBy.trim()}.` : "No reviewer.",
    "Health content is held to a higher standard. Have a licensed veterinarian review the article and enter their name and credentials (e.g. \"Dr Jane Doe, DVM\") in Reviewed by. Only enter a real reviewer."));

  const hasSources = hs.some((h) => /^(sources?|references?|further reading)\b/i.test(h.text));
  c.push(make("sources", G4, "Sources section", 4, hasSources ? 1 : 0, hasSources ? "Found." : "Missing.",
    "End with a \"## Sources\" section listing the studies and guidelines you used, each as a link."));

  const hasFaq = hs.some((h) => /(faq|frequently asked)/i.test(h.text)) || hs.filter((h) => h.level >= 2 && /\?\s*$/.test(h.text)).length >= 2;
  c.push(make("faq", G4, "FAQ or question headings", 4, hasFaq ? 1 : 0, hasFaq ? "Found." : "Missing.",
    "Add a \"## Frequently asked questions\" section with 3 to 5 real questions as ### headings and short direct answers. It targets People Also Ask and AI answers."));

  c.push(make("category", G4, "Category assigned", 2, input.categoryName.trim() ? 1 : 0, input.categoryName.trim() || "None.",
    "Pick a category so the post appears in a topic hub."));

  c.push(make("tags", G4, "At least 2 tags (include the pet: dogs or cats)", 2, tagCount >= 2 ? 1 : tagCount === 1 ? 0.5 : 0, `${tagCount} tag${tagCount === 1 ? "" : "s"}.`,
    "Add tags such as dogs or cats plus the subtopic. They create the Dogs and Cats hub pages."));

  c.push(make("excerpt", G4, "Excerpt written", 2, input.excerpt.trim().length >= 50 ? 1 : input.excerpt.trim() ? 0.5 : 0, `${input.excerpt.trim().length} characters.`,
    "Write a 1 to 2 sentence excerpt (50+ characters). It shows on the homepage cards and in social shares."));

  c.push(make("emergency", G4, "Says when to see a vet", 2, /\b(see|call|contact|visit|consult|speak to|talk to)\b[^.]{0,40}\b(vet|veterinarian)\b/i.test(text) ? 1 : 0, "Looks for a clear call to see a vet.",
    "Add a short \"When to see a vet\" note. It protects readers and signals responsible health content."));

  const total = c.reduce((s, x) => s + x.max, 0);
  const earned = c.reduce((s, x) => s + x.earned, 0);
  const score = Math.max(0, Math.min(100, Math.round((earned / total) * 100)));
  const grade = score >= 90 ? "Ready to rank" : score >= 75 ? "Almost there" : score >= 50 ? "Needs work" : "Not ready";
  const plan = c.filter((x) => x.status !== "pass").sort((a, b) => b.max - b.earned - (a.max - a.earned));

  return {
    score,
    grade,
    checks: c,
    plan,
    stats: { words, headings: hs.length, internalLinks: internal.length, externalLinks: external.length, avgSentence },
  };
}
