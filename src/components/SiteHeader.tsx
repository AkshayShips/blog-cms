import Link from "next/link";
import { ChevronDown, Menu, PawPrint } from "lucide-react";
import { SITE_NAME } from "@/lib/site";

const link = "rounded-lg px-3 py-2 text-sm font-medium text-foreground/75 hover:bg-accent-soft hover:text-accent";

const NAV = [
  { href: "/dogs", label: "Dogs" },
  { href: "/cats", label: "Cats" },
  { href: "/resources/toxic-foods", label: "Toxic foods" },
  { href: "/resources/emergency-signs", label: "Emergency signs" },
  { href: "/about", label: "About" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-background/85 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Link href="/" className="flex items-center gap-2 text-lg font-extrabold tracking-tight">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent text-white">
            <PawPrint className="h-5 w-5" aria-hidden="true" />
          </span>
          {SITE_NAME}
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className={link}>
              {n.label}
            </Link>
          ))}
        </nav>

        <details className="relative md:hidden">
          <summary
            aria-label="Menu"
            className="flex cursor-pointer items-center gap-1 rounded-lg border border-line bg-surface px-3 py-2 text-sm font-medium"
          >
            <Menu className="h-4 w-4" aria-hidden="true" />
            Menu
            <ChevronDown className="h-4 w-4" aria-hidden="true" />
          </summary>
          <nav
            aria-label="Mobile"
            className="absolute right-0 mt-2 w-56 rounded-xl border border-line bg-surface p-2 shadow-xl"
          >
            {NAV.map((n) => (
              <Link key={n.href} href={n.href} className={`block ${link}`}>
                {n.label}
              </Link>
            ))}
          </nav>
        </details>
      </div>
    </header>
  );
}
