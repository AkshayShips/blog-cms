"use client";
// A Google AdSense display unit. Renders nothing until NEXT_PUBLIC_ADSENSE_CLIENT
// and NEXT_PUBLIC_ADSENSE_SLOT are set, so the site stays ad-free until approval.
// The reserved min-height stops the page from jumping when an ad loads.
import { useEffect, useRef } from "react";
import { ADS_PROVIDER, ADSENSE_CLIENT, ADSENSE_SLOT } from "@/lib/site";

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

export function AdSlot({ className = "" }: { className?: string }) {
  const pushed = useRef(false);
  const enabled = Boolean(ADS_PROVIDER === "Google AdSense" && ADSENSE_SLOT);

  useEffect(() => {
    if (!enabled || pushed.current) return;
    pushed.current = true;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      // Ad blockers or a not-yet-loaded script: nothing to do.
    }
  }, [enabled]);

  if (!enabled) return null;
  return (
    <aside aria-label="Advertisement" className={`min-h-[280px] ${className}`}>
      <p className="mb-1 text-xs text-muted">Advertisement</p>
      <ins
        className="adsbygoogle"
        style={{ display: "block" }}
        data-ad-client={ADSENSE_CLIENT}
        data-ad-slot={ADSENSE_SLOT}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </aside>
  );
}
