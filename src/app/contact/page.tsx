import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { getSettings } from "@/lib/settings";
import { CONTACT_EMAIL as ENV_EMAIL, SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `How to reach ${SITE_NAME} with questions, corrections or business enquiries.`,
  alternates: { canonical: "/contact" },
};

export default async function ContactPage() {
  const CONTACT_EMAIL = (await getSettings()).site.contactEmail || ENV_EMAIL;
  return (
    <LegalPage title="Contact">
      <p>
        Questions, corrections, topic suggestions and business enquiries are all welcome. Email is
        the best way to reach us.
      </p>
      {CONTACT_EMAIL ? (
        <p>
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        </p>
      ) : (
        <p>The contact address is being set up. Please check back soon.</p>
      )}
      <h2>What to expect</h2>
      <ul>
        <li>We read every message and aim to reply within a few working days.</li>
        <li>For a correction, include the article link and what should change.</li>
        <li>We cannot diagnose your pet or give individual veterinary advice by email. If your pet is unwell, contact your vet.</li>
      </ul>
    </LegalPage>
  );
}
