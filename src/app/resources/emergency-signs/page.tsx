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
    text: "Open-mouth breathing in a cat, labored or noisy breathing, gasping, or blue, purple or very pale gums or tongue.",
    detail:
      "You may see the belly and chest working hard, a pet that will not lie down or settle, or one that stands with its head up and front legs apart. Cats do not normally breathe with their mouth open, so a panting or open-mouth cat should be treated as an emergency. Go straight to a vet and call from the car.",
    prevent: [
      "Keep regular check-ups, and ask your vet about any cough, noisy breathing or tiring easily.",
      "Flat-faced breeds such as pugs, bulldogs and Persian cats cannot cool themselves by panting as well. Ask your vet how to manage exercise and heat for yours.",
      "Learn your pet's normal resting breathing rate (often 15 to 30 breaths a minute, counted while asleep or calm). A rate that stays above 40 to 60 is a reason to call your vet.",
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
    text: "A seizure lasting 5 minutes or more, several in a row, or a first seizure.",
    detail:
      "During a seizure a pet may fall, paddle, drool or lose control of the bladder. Keep your hands away from the mouth, clear nearby objects and time it. Do not restrain your pet, wrap them up or put anything in their mouth. Call your vet once it stops. A first seizure still needs a vet exam, even if your pet seems normal afterwards.",
    prevent: [
      "If your pet has epilepsy, give the prescribed medicine on schedule and never stop or change it without your vet.",
      "Keep a short diary of seizures (date, length, what happened before) to show your vet.",
      "Store toxins such as xylitol products, rodent bait and human medicines out of reach, because poisoning can cause seizures.",
      "Keep your pet away from stairs, pools and open balconies where you can, so a seizure does not become an injury.",
    ],
  },
  {
    title: "Suspected poisoning",
    text: "Your pet ate chocolate, xylitol, grapes, lilies, medication, rat bait or anything else toxic. Call right away, even if they seem fine.",
    detail:
      "Signs can take hours or even days to appear, so a pet that looks fine may still be in danger. Call a vet or poison helpline right away. Do not try to make your pet vomit unless a vet or poison service tells you to, and never at home with a cat. Keep the packaging, or take photos, so you can tell them what was eaten and how much.",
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
      "If you have a large or deep-chested breed, or a relative had bloat, ask your vet about a preventive stomach-tacking surgery (gastropexy), often done at spay or neuter. It lowers the risk of the stomach twisting but does not stop it filling with gas.",
      "Feed two or more smaller meals a day instead of one big meal, slow down fast eaters, and limit activity soon after meals.",
      "Keep food bins locked so your dog cannot gorge.",
      "Know the signs now, so you act within minutes.",
    ],
  },
  {
    title: "Straining to urinate",
    text: "Repeated trips to the litter box or outside with little or no urine, crying, or licking the area. In male cats this can mean a blockage and is an emergency.",
    detail:
      "A pet may squat again and again, pass only drops, or cry. A blocked cat can become life-threatening within about 24 to 48 hours. Do not wait to see if it passes.",
    prevent: [
      "Keep fresh, clean water available at all times.",
      "Ask your vet about wet or urinary diets, especially for a male cat that has had urinary trouble before, and keep feeding routines steady.",
      "Keep litter boxes clean and in quiet spots, one per cat plus one extra.",
      "Help an overweight cat slim down with your vet, and limit stress and big changes at home.",
      "Give dogs regular toilet breaks.",
    ],
  },
  {
    title: "Heavy or uncontrolled bleeding, or major trauma",
    text: "Being hit by a car, a fall, a serious bite, or any wound that will not stop bleeding.",
    detail:
      "Internal bleeding may not show on the outside, so any major trauma needs a vet check. Press a clean cloth firmly on bleeding and add more cloth rather than lifting it to look. Call ahead on the way.",
    prevent: [
      "Walk dogs on a leash near roads, and use a secure, well-fenced yard.",
      "Keep cats indoors or in a secure outdoor enclosure to cut the risk of cars and fights.",
      "Use a carrier or a car harness for travel, and keep windows and balcony doors secure. These are general safety steps.",
      "See a vet after any bite, even if the wound looks small. Bites are often more serious than they look and can get infected.",
    ],
  },
  {
    title: "Heatstroke",
    text: "Heavy panting, drooling, bright red gums, vomiting or collapse after heat or exercise. Start cooling with cool (not ice-cold) water and go to a vet.",
    detail:
      "Pets cool down mainly by panting, which stops working well in hot, humid air. Use cool water and a fan, and do not use ice or ice baths. Keep cooling on the way. Contact a vet even if your pet seems to improve, because problems can follow.",
    prevent: [
      "Never leave a pet in a parked car, even in the shade or with the windows cracked.",
      "Walk early or late on hot days, carry water, and avoid hot pavement.",
      "Give shade, fresh water and airflow at all times outdoors.",
      "Take extra care with short-nosed breeds such as pugs, bulldogs and Persian cats, and with thick-coated, overweight, senior and heart or breathing-impaired pets.",
    ],
  },
  {
    title: "Eye injury",
    text: "A bulging, cloudy or squinting eye, or anything stuck in the eye.",
    detail:
      "Eye problems can worsen fast and may threaten sight. Try to stop your pet pawing or rubbing the eye, which can make an injury worse. Do not put drops, ointment or home remedies in the eye unless a vet tells you to.",
    prevent: [
      "Keep dogs away from sticks, thorny bushes and fights with other animals.",
      "Introduce pets to each other gradually, and ask your vet about hair that touches the eyes.",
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
      "Change foods gradually over several days, and ask your vet before feeding table scraps or fatty foods.",
      "Keep bins closed and small objects such as socks, toys and string away from pets.",
      "Always have fresh water out.",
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
      "If your cat is overweight, ask your vet to plan the weight loss. Crash diets and long spells without food can be dangerous for cats.",
    ],
  },
  {
    title: "Difficult labor or other pregnancy trouble",
    text: "Strong straining for 20 to 30 minutes with no baby, green discharge with no baby born, a long gap between babies, or a very weak or ill mother. These timings come from dog sources; ask your vet what applies to your pet.",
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
