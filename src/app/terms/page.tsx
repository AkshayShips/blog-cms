import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: `The terms for using ${SITE_NAME}, including the financial-information disclaimer.`,
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Use" updated="December 6, 2026">
      <p>
        By using {SITE_NAME} you agree to these terms. If you do not agree,
        please do not use the site.
      </p>
      <h2>Information only</h2>
      <p>
        Content on this site is general information for pet owners. It is not veterinary advice, diagnosis or treatment.
        Always consult a licensed veterinarian about your pet, and never delay seeking care because of something you
        read here. See the <Link href="/medical-disclaimer">medical disclaimer</Link>.
      </p>
      <h2>Accuracy</h2>
      <p>
        We work to keep articles accurate and up to date, but we do not
        guarantee that they are complete or current. Veterinary guidance, products
        and rules change and differ between countries.
      </p>
      <h2>Intellectual property</h2>
      <p>
        Unless stated otherwise, the articles and design are owned by the site
        owner. You may quote short excerpts with a link back to the source. You
        may not republish whole articles without permission.
      </p>
      <h2>Advertising and links</h2>
      <p>
        The site may display advertisements and link to third-party websites.
        We do not endorse or control them and are not responsible for what you
        find there. See the <Link href="/privacy">Privacy Policy</Link>.
      </p>
      <h2>Limitation of liability</h2>
      <p>
        To the fullest extent permitted by law, the site and its content are
        provided &ldquo;as is&rdquo; without warranties, and we are not liable
        for any loss arising from your use of, or reliance on, the site.
      </p>
      <h2>Changes</h2>
      <p>
        We may change these terms. Continued use of the site after a change
        means you accept the updated terms.
      </p>
      <h2>Contact</h2>
      <p>
        Questions about these terms? <Link href="/contact">Get in touch</Link>.
      </p>
    </LegalPage>
  );
}
