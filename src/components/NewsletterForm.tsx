"use client";
import { useActionState } from "react";
import { Biscuit } from "@/components/Mascot";
import { subscribe, type SubscribeState } from "@/app/newsletter-actions";

export function NewsletterForm({ source = "footer" }: { source?: string }) {
  const [state, action, pending] = useActionState<SubscribeState, FormData>(subscribe, {});
  return (
    <form action={action} className="w-full max-w-md">
      <label htmlFor={`nl-${source}`} className="sr-only">Email address</label>
      <div className="flex gap-2">
        <input
          id={`nl-${source}`}
          type="email"
          name="email"
          required
          autoComplete="email"
          placeholder="you@example.com"
          className="min-h-11 w-full rounded-xl border border-edge bg-surface px-4 text-sm outline-none focus:border-foreground focus:ring-2 focus:ring-foreground/15"
        />
        <input type="hidden" name="source" value={source} />
        <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
        <button disabled={pending} className="min-h-11 shrink-0 rounded-xl bg-accent px-5 text-sm font-semibold text-on-accent hover:opacity-90 disabled:opacity-60">
          {pending ? "Joining…" : "Join"}
        </button>
      </div>
      {state.ok && <Biscuit pose="wave" className="mt-3 w-20" />}
      <p aria-live="polite" className={`mt-2 text-xs ${state.ok ? "text-sage" : "text-emergency"}`}>
        {state.message}
      </p>
      <p className="mt-1 text-xs text-muted">One short email now and then. Unsubscribe any time.</p>
    </form>
  );
}
