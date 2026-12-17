import type { Metadata } from "next";
import Link from "next/link";
import { ChevronDown, Phone, TriangleAlert } from "lucide-react";
import { POISON_LINES } from "@/lib/site";

export const metadata: Metadata = {
  title: "Dog and Cat Emergency Signs: When to Go to the Vet Now",
  description:
    "The symptoms in dogs and cats that need a vet right away, from breathing trouble and collapse to straining to urinate, plus what to do on the way.",
  alternates: { canonical: "/resources/emergency-signs" },
};

type Sign = {
  title: string;
  text: string;
  /** Longer plain-language detail: what you may see and why it cannot wait. */
  detail: string;
  /** General ways to lower the risk. Never a reason to delay care. */
  prevent: string[];
};

const SIGNS: Sign[] = [
  {
    title: "Trouble breathing",
    text: "Open-mouth breathing in a cat, labored or noisy breathing, gasping, or blue, gray or very pale gums.",
    detail:
      "You may see the belly and chest working hard, a stretched-out neck, elbows held away from the body, or a pet that will not lie down. Cats rarely pant, so open-mouth breathing in a cat is always worth a call. Pet owners often miss how quickly breathing trouble gets worse.",
    prevent: [
      "Keep regular check-ups. Heart, lung and airway problems are easier to manage when found early.",
      "Keep your pet away from smoke, strong sprays and very hot, humid rooms.",
      "Flat-faced breeds such as pugs, bulldogs and Persians tire quickly in heat. Ask your vet how to manage exercise for yours.",
      "Learn what your pet's normal breathing looks like at rest so a change stands out.",
    ],
  },
  {
    title: "Collapse or unresponsiveness",
    text: "Cannot stand, suddenly very weak, or hard to wake.",
    detail:
      "Collapse is a symptom, not a diagnosis. It can come from heart trouble, bleeding, poisoning, low blood sugar, heat and many other causes, so the cause is for a vet to find.",
    prevent: [
      "Keep up yearly check-ups, and twice yearly for seniors, so hidden problems are found early.",
      "Give any prescribed heart or other medicine exactly as your vet directs.",
      "Keep medicines, cleaners and other toxins out of reach.",
      "Do not push a tired, older or overweight pet into hard exercise, especially in heat.",
    ],
  },
  {
    title: "Seizures",
    text: "A seizure lasting more than a few minutes, several in a row, or a first seizure.",
    detail:
      "During a seizure a pet may fall, paddle, drool or lose control of the bladder. Keep your hands away from the mouth, clear nearby objects and note when it started. A first seizure still needs a vet visit, even if your pet seems normal afterwards.",
    prevent: [
      "If your pet has epilepsy, give the prescribed medicine on schedule and never stop or change it without your vet.",
      "Keep a short diary of seizures (date, length, what happened before) to show your vet.",
      "Store toxins such as xylitol products, rodent bait and human medicines out of reach, because poisoning can cause seizures.",
      "Block access to stairs, pools and balconies, so a seizure does not become an injury.",
    ],
  },
  {
    title: "Suspected poisoning",
    text: "Your pet ate chocolate, xylitol, grapes, lilies, medication, rat bait or anything else toxic. Call right away, even if they seem fine.",
    detail:
      "Signs can be delayed by hours or days, so a pet that looks fine can still be in danger. Do not wait for symptoms and do not try to make your pet vomit unless a vet or poison service tells you to. Keep the packaging so you can tell them exactly what was eaten and how much.",
    prevent: [
      "Store human foods, medicines, cleaners, rodent bait and antifreeze in closed cupboards, out of reach.",
      "Check our toxic foods guide, and keep lilies away from cats.",
      "Use bins with lids, and do not leave food or candy within reach on counters.",
      "Save your vet's number and a poison helpline in your phone before you need them.",
    ],
  },
  {
    title: "Swollen, hard belly with retching",
    text: "Especially in large, deep-chested dogs. Unproductive retching with a bloated belly can be a life-threatening twist (bloat).",
    detail:
      "A pet may pace, drool, look uncomfortable and try to vomit without bringing anything up. The belly can look tight and enlarged. This can become fatal within hours, so go straight to a vet.",
    prevent: [
      "If you have a large, deep-chested breed, ask your vet about bloat risk and whether a preventive surgery is worth discussing.",
      "Ask your vet about meal size and timing, and about exercise around mealtimes.",
      "Avoid sudden diet changes and stressful mealtimes, and keep food bins locked.",
      "Know the signs now, so you act within minutes.",
    ],
  },
  {
    title: "Straining to urinate",
    text: "Repeated trips to the litter box or outside with little or no urine, crying, or licking the area. In male cats this can mean a blockage and is an emergency.",
    detail:
      "A pet may squat again and again, pass only drops, or cry. A blocked cat can become critically ill within a day or so. Do not wait to see if it passes.",
    prevent: [
      "Keep fresh water available, and consider several water bowls or a fountain for cats.",
      "Ask your vet whether wet food or a urinary diet suits your cat, especially a male cat that has had urinary problems before.",
      "Keep litter boxes clean and in quiet spots, with at least one box per cat plus one spare.",
      "Help overweight pets reach a healthy weight with your vet, and reduce stress at home.",
      "Let dogs out often, since holding urine for long periods can cause trouble.",
    ],
  },
  {
    title: "Heavy or uncontrolled bleeding, or major trauma",
    text: "Being hit by a car, a fall, a serious bite, or any wound that will not stop bleeding.",
    detail:
      "Internal injuries can hide behind a pet that looks fairly normal, so any major trauma needs a vet check even if there is no visible wound. Press a clean cloth on bleeding on the way and call ahead.",
    prevent: [
      "Walk dogs on a leash near roads, and use a secure, well-fenced yard.",
      "Keep cats indoors or in a secure outdoor enclosure to cut the risk of cars and fights.",
      "Use a carrier or a car harness for travel, and keep windows and balcony doors secure.",
      "Keep vaccinations up to date, and see a vet after any bite, since bite wounds can hide deep damage and infection.",
    ],
  },
  {
    title: "Heatstroke",
    text: "Heavy panting, drooling, bright red gums, vomiting or collapse after heat or exercise. Start cooling with room-temperature water and go to a vet.",
    detail:
      "Pets cool down mainly by panting, which stops working well in hot, humid air. Use room-temperature water, not ice, and keep cooling on the way. Even a pet that seems to recover needs a vet check.",
    prevent: [
      "Never leave a pet in a parked car, even for a few minutes and even with a window cracked.",
      "Walk early or late on hot days, carry water, and avoid hot pavement.",
      "Give shade, fresh water and airflow at all times outdoors.",
      "Take extra care with flat-faced breeds, thick-coated dogs, seniors and overweight pets.",
    ],
  },
  {
    title: "Eye injury",
    text: "A bulging, cloudy or squinting eye, or anything stuck in the eye.",
    detail:
      "Eye problems can worsen fast and may threaten sight. Stop your pet pawing or rubbing the eye, and do not use human eye drops unless a vet says so.",
    prevent: [
      "Keep dogs away from sticks, thorny bushes and fights with other animals.",
      "Keep cats' claws trimmed and introduce pets to each other gradually.",
      "Ask your vet or groomer about trimming hair that touches the eyes.",
      "Do not let dogs hang their heads out of moving car windows.",
    ],
  },
  {
    title: "Repeated vomiting or diarrhea with lethargy",
    text: "Especially with blood, in puppies and kittens, or if your pet cannot keep water down.",
    detail:
      "Young, small and older pets can become dehydrated quickly. Black, tarry stool, blood, a swollen belly or a pet that seems very weak all raise the urgency.",
    prevent: [
      "Keep up vaccinations, parasite control and deworming on the schedule your vet sets.",
      "Change foods gradually over several days, and avoid table scraps and fatty foods.",
      "Keep bins closed and small objects such as socks, toys and string away from pets.",
      "Always have fresh water out, and wash hands and bowls to limit germs.",
    ],
  },
  {
    title: "Not eating",
    text: "A cat that has not eaten for a day or more should be seen, because cats can develop serious liver problems when they stop eating.",
    detail:
      "A pet that refuses food along with hiding, vomiting or low energy needs a call to your vet. In cats, even a short break from eating can be serious, especially in overweight cats.",
    prevent: [
      "Keep regular check-ups, including dental checks, since mouth pain is a common cause of eating less.",
      "Keep feeding times and foods steady, and avoid sudden changes.",
      "Weigh your pet regularly so changes are noticed early.",
      "Ask your vet before putting an overweight cat on a diet, because it must be gradual.",
    ],
  },
  {
    title: "Difficult labor or other pregnancy trouble",
    text: "Strong contractions for a long time with no baby, green discharge with no birth, or a very weak mother.",
    detail:
      "Call your vet as soon as labor looks stalled or the mother seems distressed. Waiting can put both the mother and the young at risk.",
    prevent: [
      "Ask your vet about spaying and neutering, which prevents unplanned pregnancy.",
      "If your pet is pregnant, book a prenatal check and agree an emergency plan, including the after-hours clinic.",
      "Keep the vet's and an emergency clinic's numbers on hand before the due date.",
      "Provide a quiet, clean, warm spot for the birth.",
    ],
  },
];

export default function EmergencySignsPage() {
  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-12">
      <h1 className="text-4xl font-medium tracking-tight sm:text-5xl">Emergency signs in dogs and cats</h1>
      <p className="mt-4 text-lg leading-relaxed text-muted">
        If you see any of these, contact your vet or the nearest emergency clinic immediately. If you are not sure, call
        and describe what you see. Vets would rather hear from you early.
      </p>

      <ul className="mt-8 space-y-3">
        {SIGNS.map((s) => (
          <li key={s.title} className="flex gap-3 rounded-2xl border border-line bg-surface p-4">
            <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-emergency-soft text-emergency">
              <TriangleAlert className="h-4 w-4" aria-hidden="true" />
            </span>
            <div className="min-w-0 flex-1">
              <h2 className="font-semibold">{s.title}</h2>
              <p className="mt-0.5 text-sm leading-relaxed text-muted">{s.text}</p>
              <p className="mt-2 text-sm leading-relaxed text-foreground/85">{s.detail}</p>
              <details className="group mt-3 rounded-xl border border-line bg-sunken">
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-2 rounded-xl px-3 py-2 text-sm font-semibold marker:hidden [&::-webkit-details-marker]:hidden">
                  <span>How to lower the risk</span>
                  <ChevronDown className="h-4 w-4 shrink-0 transition-transform group-open:rotate-180" aria-hidden="true" />
                </summary>
                <div className="px-3 pb-3">
                  <ul className="list-disc space-y-1 pl-5 text-sm leading-relaxed text-foreground/85">
                    {s.prevent.map((tip) => (
                      <li key={tip}>{tip}</li>
                    ))}
                  </ul>
                  <p className="mt-2 text-xs text-muted">
                    Prevention lowers risk but never removes it. If you see this sign, call a vet now.
                  </p>
                </div>
              </details>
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
        <p className="mt-2 text-xs text-muted">A consultation fee may apply. Elsewhere, call your local vet or emergency clinic.</p>
      </section>

      <p className="mt-8 text-sm text-muted">
        This page is general information and not a substitute for professional care. See the{" "}
        <Link href="/medical-disclaimer" className="underline">medical disclaimer</Link>.
      </p>
    </main>
  );
}
