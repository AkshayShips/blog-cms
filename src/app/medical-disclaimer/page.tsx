import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: "Medical Disclaimer",
  description: `${SITE_NAME} provides general pet health information, not veterinary advice, diagnosis or treatment. Read what that means for you and your pet.`,
  alternates: { canonical: "/medical-disclaimer" },
};

export default function MedicalDisclaimerPage() {
  return (
    <LegalPage title="Medical disclaimer" updated="December 13, 2026">
      <p>
        Everything on {SITE_NAME} is general information for pet owners. It is written to help you understand a topic
        and ask better questions. It is not veterinary advice, and reading it does not create a
        veterinarian-client-patient relationship between you and us.
      </p>

      <h2>Only a vet can diagnose your pet</h2>
      <p>
        Many illnesses look alike. Vomiting can mean a mild stomach upset or a blocked intestine. Only a veterinarian
        who has examined your animal, and often run tests, can tell the difference. Our guides cannot, and a guide
        describing signs you recognise does not mean your pet has that condition.
      </p>

      <h2>Do not delay care</h2>
      <ul>
        <li>Never put off or skip veterinary care because of something you read here.</li>
        <li>
          If you think your pet may be having an emergency, contact your vet or an emergency clinic immediately. Do
          not wait to see whether it passes. Our <Link href="/resources/emergency-signs">emergency signs</Link> page
          lists common warning signs.
        </li>
        <li>If you are not sure whether something is serious, calling your vet to ask is always reasonable.</li>
      </ul>

      <h2>Medicines and home remedies</h2>
      <p>
        We do not give medicine doses. Do not give your pet human medicines, supplements, essential oils or home
        remedies unless your vet tells you to. Some common human painkillers, foods and plants are dangerous to dogs
        and cats, and a safe amount for one animal can be harmful to another. Follow the instructions on your vet&rsquo;s
        prescription label, and ask your vet or pharmacist if you are unsure.
      </p>

      <h2>Information can be incomplete or out of date</h2>
      <p>
        We base guides on veterinary sources and explain our process in the{" "}
        <Link href="/editorial-policy">editorial policy</Link>. Even so, guidance changes, products and rules differ
        between countries, and every pet has its own age, breed, history and risks. A recommendation that suits most
        healthy adult dogs may not suit your puppy, your senior cat or an animal with an existing condition. Where
        this page and your vet disagree, follow your vet.
      </p>

      <h2>Veterinary review</h2>
      <p>
        A guide shows a named reviewer only if a licensed veterinarian has reviewed that guide. If no reviewer is
        shown, the guide has not had a veterinary review.
      </p>

      <h2>Emergency numbers and helplines</h2>
      <p>
        Poison helplines mentioned on this site are for the United States and Canada, and they may charge a
        consultation fee. If you live elsewhere, call your local vet, an emergency clinic or your national animal
        poison service.
      </p>

      <h2>Links and products</h2>
      <p>
        We link to outside websites and, sometimes, to products. We do not control those sites and are not responsible
        for their content. A mention is not a veterinary endorsement. See the{" "}
        <Link href="/affiliate-disclosure">affiliate disclosure</Link> for how we earn from some links.
      </p>

      <h2>Limits of liability</h2>
      <p>
        To the extent the law allows, {SITE_NAME} and its owner are not responsible for any loss or harm that results
        from relying on this information. Your use of the site is also governed by our <Link href="/terms">terms of use</Link>.
      </p>
    </LegalPage>
  );
}
