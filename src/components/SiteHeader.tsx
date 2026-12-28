import Link from "next/link";
import { Menu, PawPrint, X } from "lucide-react";
import { SITE_NAME } from "@/lib/site";

const link = "rounded-full px-3.5 py-2 text-[0.95rem] text-muted hover:bg-sunken hover:text-foreground";

const NAV = [
  { href: "/dogs", label: "Dogs" },
  { href: "/cats", label: "Cats" },
  { href: "/resources/toxic-foods", label: "Toxic foods" },
  { href: "/resources/emergency-signs", label: "Emergency signs" },
  { href: "/shop", label: "Shop" },
  { href: "/about", label: "About" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Link href="/" className="flex items-center gap-2.5 font-display text-xl font-bold tracking-tight">
          <span className="grid h-8 w-8 place-items-center rounded-xl bg-accent text-on-accent">
            <PawPrint className="h-[18px] w-[18px]" strokeWidth={2} aria-hidden="true" />
          </span>
          {SITE_NAME}
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className={link}>
              {n.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/resources/toxic-foods"
          className="hidden rounded-full bg-accent px-5 py-2.5 text-[0.95rem] font-medium text-on-accent font-semibold hover:brightness-110 lg:inline-flex"
        >
          Toxic food checker
        </Link>

        {/* Mobile menu: native <details>, opens as a full-width sheet under the bar. */}
        <details className="group lg:hidden">
          <summary
            aria-label="Menu"
            className="flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-line bg-surface px-4 text-[0.95rem] font-medium"
          >
            <Menu className="h-4 w-4 group-open:hidden" aria-hidden="true" />
            <X className="hidden h-4 w-4 group-open:block" aria-hidden="true" />
            Menu
          </summary>
          <nav
            aria-label="Mobile"
            className="absolute inset-x-0 top-full border-b border-line bg-background px-4 pb-5 pt-2"
          >
            {NAV.map((n) => (
              <Link key={n.href} href={n.href} className="block border-b border-line py-3.5 text-lg font-semibold">
                {n.label}
              </Link>
            ))}
            <Link
              href="/resources/toxic-foods"
              className="mt-4 flex min-h-11 items-center justify-center rounded-full bg-accent px-5 font-medium text-on-accent"
            >
              Toxic food checker
            </Link>
          </nav>
        </details>
      </div>
    </header>
  );
}
