// Accessible FAQ accordion (native <details>) used on the homepage.
import { Plus } from "lucide-react";

export type FaqItem = { q: string; a: string };

export function Faq({ items }: { items: FaqItem[] }) {
  return (
    <div className="divide-y divide-line border-y border-line self-start">
      {items.map((item) => (
        <details key={item.q} className="group py-4">
          <summary className="flex min-h-11 cursor-pointer items-center justify-between gap-4 text-lg font-semibold">
            {item.q}
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-edge">
              <Plus className="h-4 w-4 transition-transform group-open:rotate-45" aria-hidden="true" />
            </span>
          </summary>
          <p className="mt-2 max-w-2xl leading-relaxed text-muted">{item.a}</p>
        </details>
      ))}
    </div>
  );
}
