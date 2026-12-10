"use client";
// The live SEO checklist beside the editor: score ring, a prioritised fix plan
// and every individual check grouped by topic.
import { useState } from "react";
import type { CheckGroup, SeoCheck, SeoResult } from "@/lib/seo/score";

const GROUPS: CheckGroup[] = ["Keyword and snippet", "Content", "Links and images", "Trust and structure"];

export function scoreTone(score: number): { text: string; stroke: string; bg: string } {
  if (score >= 90) return { text: "text-emerald-600 dark:text-emerald-400", stroke: "#10b981", bg: "bg-emerald-500/10" };
  if (score >= 75) return { text: "text-lime-600 dark:text-lime-400", stroke: "#84cc16", bg: "bg-lime-500/10" };
  if (score >= 50) return { text: "text-amber-600 dark:text-amber-400", stroke: "#f59e0b", bg: "bg-amber-500/10" };
  return { text: "text-red-600 dark:text-red-400", stroke: "#ef4444", bg: "bg-red-500/10" };
}

function Ring({ score }: { score: number }) {
  const r = 34;
  const circ = 2 * Math.PI * r;
  const tone = scoreTone(score);
  return (
    <div className="relative h-24 w-24 shrink-0">
      <svg viewBox="0 0 80 80" className="h-full w-full -rotate-90">
        <circle cx="40" cy="40" r={r} fill="none" stroke="currentColor" strokeOpacity="0.12" strokeWidth="7" />
        <circle
          cx="40"
          cy="40"
          r={r}
          fill="none"
          stroke={tone.stroke}
          strokeWidth="7"
          strokeLinecap="round"
          strokeDasharray={circ}
          strokeDashoffset={circ * (1 - score / 100)}
          style={{ transition: "stroke-dashoffset 0.4s ease" }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className={`text-2xl font-bold leading-none ${tone.text}`}>{score}</span>
        <span className="text-[11px] text-foreground/50">out of 100</span>
      </div>
    </div>
  );
}

const icon = { pass: "✓", warn: "!", fail: "✕" } as const;
const iconTone = {
  pass: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400",
  warn: "bg-amber-500/15 text-amber-600 dark:text-amber-400",
  fail: "bg-red-500/15 text-red-600 dark:text-red-400",
} as const;

function Row({ check, open }: { check: SeoCheck; open?: boolean }) {
  const [show, setShow] = useState(Boolean(open));
  const gain = Math.round((check.max - check.earned) * 10) / 10;
  return (
    <li className="py-2">
      <button
        type="button"
        onClick={() => setShow((s) => !s)}
        aria-expanded={show}
        className="flex w-full items-start gap-2 text-left"
      >
        <span className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-xs font-bold ${iconTone[check.status]}`}>
          {icon[check.status]}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-sm font-medium leading-snug">{check.label}</span>
          <span className="block text-xs text-foreground/55">{check.detail}</span>
        </span>
        {check.status !== "pass" && (
          <span className="shrink-0 rounded-full bg-foreground/10 px-1.5 py-0.5 text-[11px] font-medium">+{gain}</span>
        )}
      </button>
      {show && check.fix && (
        <p className="ml-7 mt-1.5 rounded-md bg-foreground/5 p-2 text-xs leading-relaxed">
          <span className="font-semibold">How to fix: </span>
          {check.fix}
        </p>
      )}
    </li>
  );
}

export function SeoPanel({ result }: { result: SeoResult }) {
  const tone = scoreTone(result.score);
  const topFixes = result.plan.slice(0, 5);
  const remaining = Math.round(result.plan.reduce((s, c) => s + (c.max - c.earned), 0));
  return (
    <section aria-label="SEO score" className="rounded-xl border border-foreground/10 bg-surface p-4 shadow-sm">
      <div className="flex items-center gap-4">
        <Ring score={result.score} />
        <div className="min-w-0">
          <p className={`text-lg font-semibold leading-tight ${tone.text}`}>{result.grade}</p>
          <p className="mt-1 text-xs text-foreground/60">
            {result.score >= 100
              ? "Every on-page check passes."
              : `${result.plan.length} thing${result.plan.length === 1 ? "" : "s"} to fix for 100/100 (+${remaining} pts).`}
          </p>
        </div>
      </div>

      <dl className="mt-4 grid grid-cols-4 gap-2 text-center text-xs">
        {[
          ["Words", result.stats.words],
          ["Headings", result.stats.headings],
          ["Int. links", result.stats.internalLinks],
          ["Ext. links", result.stats.externalLinks],
        ].map(([k, v]) => (
          <div key={k as string} className="rounded-md bg-foreground/5 py-1.5">
            <dd className="text-sm font-semibold">{v}</dd>
            <dt className="text-foreground/55">{k}</dt>
          </div>
        ))}
      </dl>

      {topFixes.length > 0 && (
        <div className="mt-4">
          <h3 className="text-sm font-semibold">Fix these first</h3>
          <ol className="mt-1 divide-y divide-foreground/10">
            {topFixes.map((c) => (
              <Row key={c.id} check={c} open />
            ))}
          </ol>
        </div>
      )}

      <details className="mt-4 text-sm">
        <summary className="cursor-pointer font-semibold">All {result.checks.length} checks</summary>
        {GROUPS.map((g) => {
          const items = result.checks.filter((c) => c.group === g);
          const got = Math.round(items.reduce((s, c) => s + c.earned, 0));
          const max = items.reduce((s, c) => s + c.max, 0);
          return (
            <div key={g} className="mt-3">
              <p className="flex justify-between text-xs font-semibold text-foreground/70">
                <span>{g}</span>
                <span>
                  {got}/{max}
                </span>
              </p>
              <ul className="divide-y divide-foreground/10">
                {items.map((c) => (
                  <Row key={c.id} check={c} />
                ))}
              </ul>
            </div>
          );
        })}
      </details>

      <p className="mt-4 text-[11px] leading-relaxed text-foreground/50">
        This scores on-page readiness. A perfect score means nothing is left to fix on the page; where it
        ranks also depends on competition, backlinks and how trusted the site is.
      </p>
    </section>
  );
}
