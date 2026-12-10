import Link from "next/link";
import { PawPrint } from "lucide-react";
import { SITE_NAME } from "@/lib/site";

const cols: { title: string; links: [string, string][] }[] = [
  {
    title: "Pets",
    links: [
      ["Dog health", "/dogs"],
      ["Cat health", "/cats"],
    ],
  },
  {
    title: "Resources",
    links: [
      ["Toxic foods checker", "/resources/toxic-foods"],
      ["Emergency signs", "/resources/emergency-signs"],
      ["RSS feed", "/feed.xml"],
    ],
  },
  {
    title: "Company",
    links: [
      ["About", "/about"],
      ["Editorial policy", "/editorial-policy"],
      ["Contact", "/contact"],
    ],
  },
  {
    title: "Legal",
    links: [
      ["Medical disclaimer", "/medical-disclaimer"],
      ["Privacy policy", "/privacy"],
      ["Terms of use", "/terms"],
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-line bg-surface">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-12 md:grid-cols-[1.4fr_repeat(4,1fr)]">
        <div>
          <p className="flex items-center gap-2 text-lg font-extrabold tracking-tight">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent text-white">
              <PawPrint className="h-5 w-5" aria-hidden="true" />
            </span>
            {SITE_NAME}
          </p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-foreground/65">
            Plain-language health and care guides for dogs and cats, with sources you can check.
          </p>
        </div>
        {cols.map((c) => (
          <nav key={c.title} aria-label={c.title}>
            <p className="text-sm font-semibold">{c.title}</p>
            <ul className="mt-3 space-y-2 text-sm text-foreground/70">
              {c.links.map(([label, href]) => (
                <li key={href}>
                  {href.endsWith(".xml") ? (
                    <a href={href} className="hover:text-accent">{label}</a>
                  ) : (
                    <Link href={href} className="hover:text-accent">{label}</Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="border-t border-line">
        <p className="mx-auto w-full max-w-6xl px-4 py-5 text-xs leading-relaxed text-foreground/55">
          {SITE_NAME} provides general information for pet owners and is not a substitute for professional veterinary
          advice, diagnosis or treatment. If your pet is unwell, contact your veterinarian. This site may show ads.
        </p>
      </div>
    </footer>
  );
}
