"use client";
// Loads Google Analytics and Grow, and asks for consent where the law requires it.
// Nothing here runs on admin or login pages, or when neither service is set up.
import { usePathname } from "next/navigation";
import Script from "next/script";
import Link from "next/link";
import { useEffect, useState } from "react";
import { GA_ID, GROW_SITE_ID } from "@/lib/site";

const KEY = "pp-consent";
const OPEN = "pp-cookie-settings";
const enabled = Boolean(GA_ID || GROW_SITE_ID);

declare global {
  interface Window {
    ppStartGrow?: () => void;
  }
}

type Choice = "yes" | "no" | null;

export function CookieSettings() {
  if (!enabled) return null;
  return (
    <button type="button" className="underline" onClick={() => window.dispatchEvent(new Event(OPEN))}>
      Cookie settings
    </button>
  );
}

export function Tracking() {
  const path = usePathname();
  const off = !enabled || path.startsWith("/admin") || path.startsWith("/login");
  const [ready, setReady] = useState<{ optIn: boolean; choice: Choice } | null>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (off) return;
    let choice: Choice = null;
    try {
      const saved = localStorage.getItem(KEY);
      if (saved === "yes" || saved === "no") choice = saved;
    } catch {}
    fetch("/api/region")
      .then((r) => r.json())
      .catch(() => ({ optIn: true }))
      .then((r: { optIn: boolean }) => setReady({ optIn: r.optIn, choice }));
  }, [off]);

  useEffect(() => {
    const show = () => setOpen(true);
    window.addEventListener(OPEN, show);
    return () => window.removeEventListener(OPEN, show);
  }, []);

  const allowed = !off && ready !== null && (ready.choice === "yes" || (!ready.optIn && ready.choice !== "no"));

  useEffect(() => {
    if (allowed && window.ppStartGrow) {
      window.ppStartGrow();
      window.ppStartGrow = undefined; // start once
    }
  }, [allowed]);

  if (off || !ready) return null;

  function choose(choice: "yes" | "no") {
    try {
      localStorage.setItem(KEY, choice);
    } catch {}
    setOpen(false);
    // Scripts already running can only be stopped by loading the page again.
    if (choice === "no" && allowed) window.location.reload();
    else setReady({ optIn: ready!.optIn, choice });
  }

  return (
    <>
      {allowed && GA_ID && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
          <Script id="ga4" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}');`}
          </Script>
        </>
      )}
      {(open || (ready.optIn && ready.choice === null)) && (
        <div
          role="dialog"
          aria-label="Cookie choice"
          className="fixed inset-x-4 bottom-4 z-50 mx-auto max-w-xl rounded-2xl border border-edge bg-surface p-4 shadow-elev"
        >
          <p className="text-sm">
            We would like to use cookies to count visits and offer saving and sharing features. The site works without
            them. <Link href="/cookie-policy" className="underline">Cookie policy</Link>.
          </p>
          <div className="mt-3 flex gap-2">
            {(["no", "yes"] as const).map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => choose(c)}
                className="min-h-11 flex-1 rounded-full border border-edge bg-surface px-4 text-sm font-semibold hover:bg-sunken"
              >
                {c === "yes" ? "Accept" : "Reject"}
              </button>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
