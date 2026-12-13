import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { getSettings } from "@/lib/settings";
import { CONTACT_EMAIL as ENV_EMAIL, SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `How to reach ${SITE_NAME} with a correction, a question, a topic suggestion or a business enquiry.`,
  alternates: { canonical: "/contact" },
};

export default async function ContactPage() {
  const CONTACT_EMAIL = (await getSettings()).site.contactEmail || ENV_EMAIL;
  return (
    <LegalPage title="Contact" updated="December 13, 2026">
      <p>
        Email is the best way to reach {SITE_NAME}. A real person reads every message.
      </p>
      {CONTACT_EMAIL ? (
        <p>
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        </p>
      ) : (
        <p>The contact address is being set up. Please check back soon.</p>
      )}
      <h2>What to write to us about</h2>
      <ul>
        <li>
          <strong>A correction.</strong> Send the page address, the sentence you think is wrong and, if you can, a
          source. Safety-related reports are looked at first. See the <Link href="/corrections-policy">corrections policy</Link>.
        </li>
        <li>
          <strong>A topic suggestion.</strong> Tell us what you wish you had been able to find. Reader questions shape
          what we write next.
        </li>
        <li>
          <strong>Privacy requests.</strong> To see, correct or delete personal information, see the{" "}
          <Link href="/privacy">privacy policy</Link> and mention it in your message.
        </li>
        <li>
          <strong>Business and press.</strong> Say who you are and what you propose. We do not sell article
          placements, and any sponsored content would be labelled as such. See the{" "}
          <Link href="/advertising-policy">advertising policy</Link>.
        </li>
        <li>
          <strong>Veterinary professionals.</strong> If you are a licensed vet and would like to review a guide or
          point out an error, we would be glad to hear from you.
        </li>
      </ul>
      <h2>What to expect</h2>
      <p>
        We aim to reply within a few working days. This is a small independent site, so a reply can take longer
        at busy times.
      </p>
      <h2>What we cannot do</h2>
      <p>
        We cannot diagnose your pet, interpret test results, or tell you what to give or do for an individual animal.
        If your pet is unwell, call your vet. If it is an emergency, do not email us. Phone a vet or an emergency
        clinic now. In the US or Canada, poison helplines are listed on our{" "}
        <Link href="/resources/emergency-signs">emergency signs</Link> page.
      </p>
    </LegalPage>
  );
}
