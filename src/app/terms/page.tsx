import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: `The terms for using ${SITE_NAME}: what the content is, how you may use it, links and advertising, and the limits of our responsibility.`,
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <LegalPage title="Terms of use" updated="December 13, 2026">
      <p>
        These terms apply when you visit or use {SITE_NAME}. By using the site you agree to them. If you do not agree,
        please do not use the site.
      </p>

      <h2>What the site is</h2>
      <p>
        {SITE_NAME} publishes general information about dog and cat health and care. It is provided for education only.
        It is not veterinary advice, diagnosis or treatment, and you should not rely on it in place of a veterinarian.
        Please read the <Link href="/medical-disclaimer">medical disclaimer</Link>.
      </p>

      <h2>Using the site</h2>
      <p>You agree to use the site lawfully. You must not:</p>
      <ul>
        <li>Try to break, overload, probe or gain unauthorised access to the site or its systems.</li>
        <li>Use automated tools to copy the site at scale, or to scrape it for training data, without our written permission.</li>
        <li>Submit false, abusive or unlawful material through any form on the site.</li>
        <li>Use the site to harass others or to send unsolicited advertising.</li>
      </ul>

      <h2>Ownership and reuse</h2>
      <p>
        Unless noted otherwise, the text, design, graphics and code of the site belong to its owner and are protected
        by copyright. You may:
      </p>
      <ul>
        <li>Read, print and share links to pages for your own non-commercial use.</li>
        <li>Quote short excerpts with a clear credit and a link back to the original page.</li>
      </ul>
      <p>
        You may not republish whole articles, or sell or sublicense our content, without written permission. Quoted
        sources and the names of other organizations belong to their owners.
      </p>

      <h2>Accuracy</h2>
      <p>
        We work hard to keep guides accurate and current, and we explain how in our{" "}
        <Link href="/editorial-policy">editorial policy</Link>. We cannot promise that every page is complete, error
        free or up to date. Veterinary guidance, products and rules change and differ between countries. If you find
        a mistake, see our <Link href="/corrections-policy">corrections policy</Link>.
      </p>

      <h2>Advertising, affiliate links and third parties</h2>
      <p>
        The site shows advertising and contains some affiliate links. We explain both on the{" "}
        <Link href="/advertising-policy">advertising policy</Link> and{" "}
        <Link href="/affiliate-disclosure">affiliate disclosure</Link> pages. Advertisers, other websites and products
        we link to are separate from us. We do not control them, and a link or an ad is not an endorsement. Any
        purchase or agreement you make with a third party is between you and them.
      </p>

      <h2>Your messages</h2>
      <p>
        If you send us a message, you let us read it and use it to reply and to improve the site. We will not publish
        your name or message without asking you first.
      </p>

      <h2>No warranty and limit of liability</h2>
      <p>
        The site and its content are provided &ldquo;as is&rdquo; and &ldquo;as available,&rdquo; without warranties of any
        kind. To the fullest extent the law permits, we are not liable for any loss, injury to a pet or person,
        or damage that arises from using the site or relying on its content. Nothing in these terms limits any right
        you have by law that cannot be limited.
      </p>

      <h2>Changes and availability</h2>
      <p>
        We may change the site or these terms at any time. The date at the top shows when they last changed. Using the
        site after a change means you accept the new terms. We may also remove pages or suspend the site without notice.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about these terms? Use the <Link href="/contact">contact page</Link>.
      </p>
    </LegalPage>
  );
}
