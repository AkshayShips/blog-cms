import type { Metadata } from "next";
import { SpeciesHub } from "@/components/SpeciesHub";

export const metadata: Metadata = {
  title: "Dog Health and Care Guides",
  description:
    "Vet-guideline-based guides on dog vaccines, parasites, nutrition, dental care and behavior. Know what is normal and when to see your vet.",
  alternates: { canonical: "/dogs" },
};

export default function DogsPage() {
  return (
    <SpeciesHub
      species="dogs"
      title="Dog health and care"
      intro="Everything we publish for dog owners in one place: vaccines and puppy shots, flea and worm control, feeding, dental care, behavior and senior care. Each guide explains what is normal, what you can do at home and when to call your vet."
      bullets={[
        "Core and lifestyle vaccines explained",
        "Flea, tick and worm prevention",
        "Foods and household items that are dangerous",
        "Signs that need a vet right away",
      ]}
    />
  );
}
