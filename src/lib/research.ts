// Topic research without paid tools: Google's public autocomplete shows what
// people actually type. It gives ideas, not search volumes.
const QUESTION_WORDS = ["how", "what", "why", "can", "is", "do", "should", "when"];

async function suggest(q: string): Promise<string[]> {
  try {
    const res = await fetch(
      `https://suggestqueries.google.com/complete/search?client=firefox&hl=en&gl=us&q=${encodeURIComponent(q)}`,
      { signal: AbortSignal.timeout(4000), next: { revalidate: 3600 } },
    );
    if (!res.ok) return [];
    const json = (await res.json()) as [string, string[]];
    return Array.isArray(json[1]) ? json[1] : [];
  } catch {
    return [];
  }
}

export type Idea = { text: string; kind: "question" | "related" };

export async function researchTopic(seed: string): Promise<Idea[]> {
  const s = seed.trim().toLowerCase().slice(0, 80);
  if (!s) return [];
  const letters = "abcdefghijklmnopqrstuvwxyz".split("");
  const jobs = [
    suggest(s).then((r) => r.map((t) => ({ t, kind: "related" as const }))),
    ...QUESTION_WORDS.map((w) => suggest(`${w} ${s}`).then((r) => r.map((t) => ({ t, kind: "question" as const })))),
    ...letters.map((l) => suggest(`${s} ${l}`).then((r) => r.map((t) => ({ t, kind: "related" as const })))),
  ];
  const seen = new Map<string, Idea>();
  for (const batch of await Promise.all(jobs)) {
    for (const { t, kind } of batch) {
      const key = t.toLowerCase().trim();
      if (key && key !== s && !seen.has(key)) seen.set(key, { text: key, kind });
    }
  }
  return [...seen.values()].slice(0, 120);
}

const STOP = new Set(["a", "an", "the", "for", "of", "to", "in", "on", "and", "is", "do", "my", "your", "can", "how", "what", "why", "does", "i", "it"]);
const words = (s: string) => s.toLowerCase().split(/[^a-z0-9]+/).filter((w) => w && !STOP.has(w));

/** True when an existing title or focus keyword already contains most of the idea's words. */
export function isCovered(idea: string, existing: string[]): boolean {
  const w = words(idea);
  if (w.length === 0) return false;
  return existing.some((e) => {
    const ew = new Set(words(e));
    return w.filter((x) => ew.has(x)).length / w.length >= 0.8;
  });
}
