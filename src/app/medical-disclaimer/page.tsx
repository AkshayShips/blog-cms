import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: "Medical Disclaimer",
  description: `${SITE_NAME} provides general pet health information, not veterinary advice, diagnosis or treatment.`,
  alternates: { canonical: "/medical-disclaimer" },
};

export default function MedicalDisclaimerPage() {
  return (
    <LegalPage title="Medical disclaimer" updated="December 6, 2026">
      <p>
        The content on {SITE_NAME} is for general information and education only. It is not veterinary advice, and it
        does not create a veterinarian-client-patient relationship.
      </p>
      <h2>See a veterinarian</h2>
      <ul>
        <li>Only a veterinarian who has examined your pet can diagnose a condition or recommend treatment.</li>
        <li>
          Never delay or skip professional care because of something you read here. If you think your pet has an
          emergency, contact a vet or emergency clinic immediately.
        </li>
        <li>Do not give your pet human medicines, supplements or home remedies unless your vet tells you to.</li>
      </ul>
      <h2>Accuracy</h2>
      <p>
        We work to base our guides on reliable sources and say how they are made in our{" "}
        <Link href="/editorial-policy">editorial policy</Link>. Veterinary knowledge, products and local rules change,
        and every pet is different, so information may be incomplete or out of date for your pet.
      </p>
      <h2>Emergency numbers</h2>
      <p>
        The poison helplines listed on this site are for the US and Canada and may charge a consultation fee. If you are
        elsewhere, call your local veterinarian or emergency clinic.
      </p>
    </LegalPage>
  );
}
