// Score → colour classes, using the design tokens (see DESIGN.md). Lives outside
// any client-component file so server pages can call it directly.
export function scoreTone(score: number): { text: string; stroke: string; bg: string } {
  if (score >= 90) return { text: "text-sage", stroke: "var(--sage)", bg: "bg-sage-soft" };
  if (score >= 75) return { text: "text-accent", stroke: "var(--accent)", bg: "bg-accent-soft" };
  if (score >= 50) return { text: "text-foreground", stroke: "var(--sun)", bg: "bg-sun-soft" };
  return { text: "text-emergency", stroke: "var(--emergency)", bg: "bg-emergency-soft" };
}
