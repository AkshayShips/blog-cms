// Score → colour classes. Lives outside any client-component file so server pages
// (the dashboard and SEO health) can call it directly.
export function scoreTone(score: number): { text: string; stroke: string; bg: string } {
  if (score >= 90) return { text: "text-emerald-600 dark:text-emerald-400", stroke: "#10b981", bg: "bg-emerald-500/10" };
  if (score >= 75) return { text: "text-lime-600 dark:text-lime-400", stroke: "#84cc16", bg: "bg-lime-500/10" };
  if (score >= 50) return { text: "text-amber-600 dark:text-amber-400", stroke: "#f59e0b", bg: "bg-amber-500/10" };
  return { text: "text-red-600 dark:text-red-400", stroke: "#ef4444", bg: "bg-red-500/10" };
}
