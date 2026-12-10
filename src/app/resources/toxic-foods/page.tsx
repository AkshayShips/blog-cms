import type { Metadata } from "next";
import { ToxicFoods } from "@/components/ToxicFoods";
import { siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Toxic Foods for Dogs and Cats: Searchable Checker",
  description:
    "Search foods, plants and medicines that are toxic to dogs and cats, with the signs to watch for and what to do if your pet eats them.",
  alternates: { canonical: "/resources/toxic-foods" },
};

export default function ToxicFoodsPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Toxic foods for dogs and cats",
    url: `${siteUrl()}/resources/toxic-foods`,
    about: ["Pet poisoning", "Dog health", "Cat health"],
  };
  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-12">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">Toxic foods for dogs and cats</h1>
      <p className="mt-4 text-lg leading-relaxed text-foreground/75">
        Choose your pet and search for a food, plant or medicine. This is a quick reference, not a complete list. If
        you are unsure about anything your pet has eaten, call your vet.
      </p>
      <div className="mt-8">
        <ToxicFoods />
      </div>
      <p className="mt-10 text-sm text-foreground/60">
        Sources for general guidance:{" "}
        <a className="underline" href="https://www.aspca.org/pet-care/animal-poison-control" rel="noopener noreferrer">
          ASPCA Animal Poison Control
        </a>{" "}
        and{" "}
        <a className="underline" href="https://www.petpoisonhelpline.com" rel="noopener noreferrer">
          Pet Poison Helpline
        </a>
        . Reviewed against general veterinary guidance by the editor. Not reviewed by a named veterinarian.
      </p>
    </main>
  );
}
