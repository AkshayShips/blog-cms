"use client";
// Table of contents for an article: a sticky side rail on large screens and a
// collapsible card on small ones. It follows the reader (scroll-spy), slides an
// accent marker to the section being read and shows how far through the guide
// they are. A thin progress bar also sits at the top of the viewport.
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";

type Heading = { id: string; text: string };

export function ArticleToc({ headings, variant }: { headings: Heading[]; variant: "mobile" | "rail" }) {
  const [active, setActive] = useState(headings[0]?.id ?? "");
  const [progress, setProgress] = useState(0);
  const [open, setOpen] = useState(false);
  const listRef = useRef<HTMLOListElement>(null);
  const [marker, setMarker] = useState<{ top: number; height: number } | null>(null);

  // Scroll-spy: the active section is the last heading that has passed the top third of the screen.
  useEffect(() => {
    const els = headings
      .map((h) => document.getElementById(h.id))
      .filter((el): el is HTMLElement => el !== null);
    if (els.length === 0) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.3;
      let current = els[0].id;
      for (const el of els) {
        if (el.getBoundingClientRect().top - line <= 0) current = el.id;
      }
      setActive(current);

      const article = document.querySelector<HTMLElement>("[data-article]");
      if (article) {
        const rect = article.getBoundingClientRect();
        const total = rect.height - window.innerHeight * 0.6;
        const done = Math.min(Math.max(-rect.top + window.innerHeight * 0.2, 0), Math.max(total, 1));
        setProgress(Math.round((done / Math.max(total, 1)) * 100));
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [headings]);

  // Move the accent marker to the active item.
  const measure = useCallback(() => {
    const li = listRef.current?.querySelector<HTMLElement>(`[data-id="${CSS.escape(active)}"]`);
    if (li) setMarker({ top: li.offsetTop, height: li.offsetHeight });
  }, [active]);
  useEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure]);

  const activeText = headings.find((h) => h.id === active)?.text ?? "";

  const items = (onPick?: () => void) =>
    headings.map((h) => (
      <li key={h.id} data-id={h.id}>
        <a
          href={`#${h.id}`}
          aria-current={active === h.id ? "location" : undefined}
          onClick={() => {
            setActive(h.id);
            onPick?.();
          }}
          className={`block py-1.5 leading-snug transition-colors duration-200 ${
            active === h.id ? "font-semibold text-foreground" : "text-muted hover:text-foreground"
          }`}
        >
          {h.text}
        </a>
      </li>
    ));

  if (variant === "mobile") {
    return (
      <div className="rounded-2xl border border-line bg-surface">
        <button
          type="button"
          aria-expanded={open}
          aria-controls="toc-mobile"
          onClick={() => setOpen((v) => !v)}
          className="flex min-h-12 w-full items-center justify-between gap-3 px-4 py-3 text-left"
        >
          <span className="min-w-0">
            <span className="block text-sm font-semibold">In this guide</span>
            <span className="block truncate text-sm text-muted">{open ? `${headings.length} sections` : activeText}</span>
          </span>
          <ChevronDown
            className={`h-5 w-5 shrink-0 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
            aria-hidden="true"
          />
        </button>
        <div
          id="toc-mobile"
          className={`grid transition-[grid-template-rows] duration-300 ease-out ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
        >
          <div className="overflow-hidden">
            <ol className="space-y-0.5 border-t border-line px-4 pb-3 pt-2 text-[15px]">
              {items(() => setOpen(false))}
            </ol>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <div aria-hidden="true" className="fixed inset-x-0 top-0 z-50 h-1">
        <div
          className="h-full bg-amber transition-[width] duration-150 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>
      <nav aria-label="On this page" className="sticky top-24 text-sm">
        <p className="font-display text-base font-bold tracking-tight">In this guide</p>
        <div className="relative mt-3 border-l border-line pl-4">
          {marker && (
            <span
              aria-hidden="true"
              className="absolute -left-px w-0.5 rounded-full bg-accent transition-[top,height] duration-300 ease-out"
              style={{ top: marker.top, height: marker.height }}
            />
          )}
          <ol ref={listRef} className="relative">
            {items()}
          </ol>
        </div>
        <div className="mt-5">
          <div className="h-1.5 overflow-hidden rounded-full bg-sunken">
            <div
              className="h-full rounded-full bg-accent transition-[width] duration-200 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="mt-1.5 text-xs text-muted">{progress}% read</p>
        </div>
      </nav>
    </>
  );
}
