import type { Metadata } from "next";
import { SpeciesHub } from "@/components/SpeciesHub";

export const metadata: Metadata = {
  title: "Cat Health and Care Guides",
  description:
    "Vet-guideline-based guides on cat dental care, parasites, nutrition, vaccines and behavior. Learn the signs that matter and when to see your vet.",
  alternates: { canonical: "/cats" },
};

export default function CatsPage() {
  return (
    <SpeciesHub
      species="cats"
      title="Cat health and care"
      intro="Cats hide illness well, so small changes matter. These guides cover dental care, fleas and parasites, feeding, vaccines, litter box problems and senior care, with clear advice on when a change is worth a vet visit."
      bullets={[
        "Dental disease: signs and daily care",
        "Flea control that is safe for cats",
        "Plants and foods toxic to cats",
        "Subtle signs your cat may be unwell",
      ]}
    />
  );
}
