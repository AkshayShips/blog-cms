import type { Metadata } from "next";
import Link from "next/link";
import { SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: "Free Pet Health Tools and Resources",
  description: `Free ${SITE_NAME} tools: a toxic food checker for dogs and cats and a guide to emergency signs that need a vet now.`,
  alternates: { canonical: "/resources" },
};

const tools = [
  {
    href: "/resources/toxic-foods",
    title: "Toxic food checker",
    body: "Search a food and see whether it is safe, risky or toxic for dogs and cats.",
    tone: "bg-mint",
  },
  {
    href: "/resources/emergency-signs",
    title: "Emergency signs",
    body: "Signs that mean call a vet or an emergency clinic now, not tomorrow.",
    tone: "bg-emergency-soft",
  },
];

export default function ResourcesPage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-12">
      <h1 className="font-display text-[clamp(2.25rem,5vw,3.25rem)] font-bold leading-[1.1] tracking-tight">
        Free tools and resources
      </h1>
      <p className="mt-3 max-w-2xl text-lg text-muted">
        Quick references for pet owners. They give general information only and never replace your vet.
      </p>
      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        {tools.map((t) => (
          <Link
            key={t.href}
            href={t.href}
            className={`${t.tone} rounded-3xl p-7 text-foreground transition-opacity hover:opacity-90`}
          >
            <h2 className="font-display text-2xl font-bold tracking-tight">{t.title}</h2>
            <p className="mt-2 text-foreground/85">{t.body}</p>
          </Link>
        ))}
      </div>
    </main>
  );
}
