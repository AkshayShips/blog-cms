// Accessible FAQ accordion (native <details>) used on the homepage.
import { Plus } from "lucide-react";

export type FaqItem = { q: string; a: string };

export function Faq({ items }: { items: FaqItem[] }) {
  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((item) => (
        <details key={item.q} className="group py-5">
          <summary className="flex min-h-11 cursor-pointer items-center justify-between gap-4 font-display text-xl">
            {item.q}
            <Plus className="h-5 w-5 shrink-0 text-muted transition-transform group-open:rotate-45" aria-hidden="true" />
          </summary>
          <p className="mt-2 max-w-2xl leading-relaxed text-muted">{item.a}</p>
        </details>
      ))}
    </div>
  );
}
