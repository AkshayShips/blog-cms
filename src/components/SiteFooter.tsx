import Link from "next/link";
import { PawPrint } from "lucide-react";
import { CookieSettings } from "@/components/Tracking";
import { NewsletterForm } from "@/components/NewsletterForm";
import { SITE_NAME } from "@/lib/site";

const cols: { title: string; links: [string, string][] }[] = [
  {
    title: "Pets",
    links: [
      ["Dog health", "/dogs"],
      ["Cat health", "/cats"],
      ["All guides", "/blog"],
      ["Shop", "/shop"],
    ],
  },
  {
    title: "Resources",
    links: [
      ["All tools", "/resources"],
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
      ["Corrections policy", "/corrections-policy"],
      ["Contact", "/contact"],
    ],
  },
  {
    title: "Legal",
    links: [
      ["Medical disclaimer", "/medical-disclaimer"],
      ["Privacy policy", "/privacy"],
      ["Cookie policy", "/cookie-policy"],
      ["Affiliate disclosure", "/affiliate-disclosure"],
      ["Advertising policy", "/advertising-policy"],
      ["Terms of use", "/terms"],
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-line">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-12 md:grid-cols-[1.4fr_repeat(4,1fr)]">
        <div>
          <p className="flex items-center gap-2.5 font-display text-xl font-bold tracking-tight">
            <span className="grid h-8 w-8 place-items-center rounded-xl bg-accent text-on-accent">
              <PawPrint className="h-[18px] w-[18px]" strokeWidth={2} aria-hidden="true" />
            </span>
            {SITE_NAME}
          </p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted">
            Plain-language health and care guides for dogs and cats, with sources you can check.
          </p>
          <p className="mt-6 text-base font-semibold">Get new guides by email</p>
          <div className="mt-2"><NewsletterForm source="footer" /></div>
        </div>
        {cols.map((c) => (
          <nav key={c.title} aria-label={c.title}>
            <p className="text-base font-semibold">{c.title}</p>
            <ul className="mt-3 space-y-2 text-sm text-muted">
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
        <p className="mx-auto w-full max-w-6xl px-4 py-5 text-xs leading-relaxed text-muted">
          {SITE_NAME} provides general information for pet owners and is not a substitute for professional veterinary
          advice, diagnosis or treatment. If your pet is unwell, contact your veterinarian. This site may show ads.{" "}
          <CookieSettings />
        </p>
      </div>
    </footer>
  );
}
