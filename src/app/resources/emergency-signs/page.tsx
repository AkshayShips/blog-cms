import type { Metadata } from "next";
import Link from "next/link";
import { Phone, TriangleAlert } from "lucide-react";
import { POISON_LINES } from "@/lib/site";

export const metadata: Metadata = {
  title: "Dog and Cat Emergency Signs: When to Go to the Vet Now",
  description:
    "The symptoms in dogs and cats that need a vet right away, from breathing trouble and collapse to straining to urinate, plus what to do on the way.",
  alternates: { canonical: "/resources/emergency-signs" },
};

const SIGNS: { title: string; text: string }[] = [
  { title: "Trouble breathing", text: "Open-mouth breathing in a cat, labored or noisy breathing, gasping, or blue, gray or very pale gums." },
  { title: "Collapse or unresponsiveness", text: "Cannot stand, suddenly very weak, or hard to wake." },
  { title: "Seizures", text: "A seizure lasting more than a few minutes, several in a row, or a first seizure." },
  { title: "Suspected poisoning", text: "Your pet ate chocolate, xylitol, grapes, lilies, medication, rat bait or anything else toxic. Call right away, even if they seem fine." },
  { title: "Swollen, hard belly with retching", text: "Especially in large, deep-chested dogs. Unproductive retching with a bloated belly can be a life-threatening twist (bloat)." },
  { title: "Straining to urinate", text: "Repeated trips to the litter box or outside with little or no urine, crying, or licking the area. In male cats this can mean a blockage and is an emergency." },
  { title: "Heavy or uncontrolled bleeding, or major trauma", text: "Being hit by a car, a fall, a serious bite, or any wound that will not stop bleeding." },
  { title: "Heatstroke", text: "Heavy panting, drooling, bright red gums, vomiting or collapse after heat or exercise. Start cooling with room-temperature water and go to a vet." },
  { title: "Eye injury", text: "A bulging, cloudy or squinting eye, or anything stuck in the eye." },
  { title: "Repeated vomiting or diarrhea with lethargy", text: "Especially with blood, in puppies and kittens, or if your pet cannot keep water down." },
  { title: "Not eating", text: "A cat that has not eaten for a day or more should be seen, because cats can develop serious liver problems when they stop eating." },
  { title: "Difficult labor or other pregnancy trouble", text: "Strong contractions for a long time with no baby, green discharge with no birth, or a very weak mother." },
];

export default function EmergencySignsPage() {
  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-12">
      <h1 className="text-4xl font-medium tracking-tight sm:text-5xl">Emergency signs in dogs and cats</h1>
      <p className="mt-4 text-lg leading-relaxed text-foreground/75">
        If you see any of these, contact your vet or the nearest emergency clinic immediately. If you are not sure, call
        and describe what you see. Vets would rather hear from you early.
      </p>

      <ul className="mt-8 space-y-3">
        {SIGNS.map((s) => (
          <li key={s.title} className="flex gap-3 rounded-2xl border border-line bg-surface p-4">
            <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emergency-soft text-emergency">
              <TriangleAlert className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <h2 className="font-semibold">{s.title}</h2>
              <p className="mt-0.5 text-sm leading-relaxed text-foreground/75">{s.text}</p>
            </div>
          </li>
        ))}
      </ul>

      <section className="mt-10 rounded-2xl border border-line bg-surface p-5">
        <h2 className="text-xl font-semibold">On the way to the vet</h2>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-foreground/80">
          <li>Call ahead so the clinic can prepare. Know your pet&apos;s age, weight and any medicines they take.</li>
          <li>Keep your pet calm and warm. Use a carrier for cats and small dogs, and a second person to help with large dogs.</li>
          <li>Bring packaging for anything your pet may have eaten.</li>
          <li>Do not give human medicines or home remedies unless a vet tells you to.</li>
        </ul>
      </section>

      <section className="mt-6 rounded-2xl border border-emergency/30 bg-emergency-soft p-5">
        <h2 className="text-xl font-semibold">Poison helplines (US and Canada, 24/7)</h2>
        <ul className="mt-2 space-y-1 text-sm">
          {POISON_LINES.map((l) => (
            <li key={l.tel}>
              <a href={`tel:${l.tel}`} className="inline-flex items-center gap-2 font-semibold hover:underline">
                <Phone className="h-4 w-4 text-emergency" aria-hidden="true" />
                {l.name}: {l.phone}
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-2 text-xs text-foreground/60">A consultation fee may apply. Elsewhere, call your local vet or emergency clinic.</p>
      </section>

      <p className="mt-8 text-sm text-foreground/60">
        This page is general information and not a substitute for professional care. See the{" "}
        <Link href="/medical-disclaimer" className="underline">medical disclaimer</Link>.
      </p>
    </main>
  );
}
