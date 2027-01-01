// One place for how each topic looks. Keyed by category name, because the database
// holds some topics twice (an older and a newer slug with the same name). Grouping by
// name shows each topic once and counts posts from both rows.
import type { Category, PostSummary } from "@/lib/types";

export type TopicStyle = {
  /** Pill and tile once the topic has guides. Text on it is ink. */
  solid: string;
  /** Paler tile for a topic with no guides yet. */
  soft: string;
  blurb: string;
};

const STYLES: Record<string, TopicStyle> = {
  "Emergencies & Poisons": { solid: "bg-emergency-soft", soft: "bg-emergency-soft/45", blurb: "Know the signs and act fast" },
  "Food & Nutrition": { solid: "bg-honey", soft: "bg-honey/35", blurb: "What, how much and how often" },
  "Digestive Health": { solid: "bg-peach", soft: "bg-peach/35", blurb: "Vomiting, diarrhea and upset stomachs" },
  "Dental & Grooming": { solid: "bg-sky", soft: "bg-sky/35", blurb: "Teeth, nails, paws and coat care" },
  "Fleas, Ticks & Worms": { solid: "bg-lime", soft: "bg-lime/40", blurb: "Spot them and stop them returning" },
  "Puppy, Kitten & Vaccines": { solid: "bg-teal", soft: "bg-teal/35", blurb: "First-year care and vaccines" },
  "Skin, Ears & Allergies": { solid: "bg-rose", soft: "bg-rose/35", blurb: "Itching, ears and coat health" },
  "Senior & Chronic Care": { solid: "bg-sand", soft: "bg-sand/45", blurb: "Comfort and checks for older pets" },
};

const FALLBACK: TopicStyle = { solid: "bg-mint", soft: "bg-mint/35", blurb: "Guides for dogs and cats" };

export function topicStyle(name: string): TopicStyle {
  return STYLES[name] ?? FALLBACK;
}

export type Topic = {
  name: string;
  /** The row that has the most published guides; the topic links here. */
  primary: Category;
  rows: Category[];
  count: number;
};

/** Merge same-named category rows and count published posts. Topics with guides come first. */
export function groupTopics(categories: Category[], posts: PostSummary[]): Topic[] {
  const perSlug = new Map<string, number>();
  for (const p of posts) {
    const slug = p.categories?.slug;
    if (slug) perSlug.set(slug, (perSlug.get(slug) ?? 0) + 1);
  }
  const byName = new Map<string, Category[]>();
  for (const c of categories) byName.set(c.name, [...(byName.get(c.name) ?? []), c]);

  return [...byName]
    .map(([name, rows]) => {
      const sorted = [...rows].sort((a, b) => (perSlug.get(b.slug) ?? 0) - (perSlug.get(a.slug) ?? 0));
      return { name, rows: sorted, primary: sorted[0], count: rows.reduce((n, c) => n + (perSlug.get(c.slug) ?? 0), 0) };
    })
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
}
