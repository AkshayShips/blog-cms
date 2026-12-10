// Accessible FAQ accordion (native <details>) used on the homepage.
import { ChevronDown } from "lucide-react";

export type FaqItem = { q: string; a: string };

export function Faq({ items }: { items: FaqItem[] }) {
  return (
    <div className="divide-y divide-line rounded-2xl border border-line bg-surface">
      {items.map((item) => (
        <details key={item.q} className="group px-5 py-4">
          <summary className="flex cursor-pointer items-center justify-between gap-4 font-semibold">
            {item.q}
            <ChevronDown className="h-5 w-5 shrink-0 text-foreground/50 transition-transform group-open:rotate-180" aria-hidden="true" />
          </summary>
          <p className="mt-3 leading-relaxed text-foreground/75">{item.a}</p>
        </details>
      ))}
    </div>
  );
}
