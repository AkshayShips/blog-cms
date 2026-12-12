import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: "Affiliate Disclosure",
  description: `How ${SITE_NAME} earns money from affiliate links, and how that does and does not affect what we recommend.`,
  alternates: { canonical: "/affiliate-disclosure" },
};

export default function AffiliateDisclosurePage() {
  return (
    <LegalPage title="Affiliate disclosure" updated="December 12, 2026">
      <p>
        Some links on {SITE_NAME} are affiliate links. If you buy something after clicking one, we may earn a commission
        from the seller. It costs you nothing extra, and the price you pay is the same.
      </p>
      <h2>How to spot an affiliate link</h2>
      <p>
        Affiliate links on this site go through a <code>/go/</code> address on our own domain. Pages that contain
        them show a notice near the top of the article. Where a program requires its own wording, such as the
        statement Amazon asks its Associates to show, we place that wording next to the links.
      </p>
      <h2>What affiliate income does not change</h2>
      <ul>
        <li>Medical advice. Health guidance in our guides comes from veterinary sources, never from a seller.</li>
        <li>What we say about a product. We mention a product because it fits the topic, not because it pays.</li>
        <li>Our corrections. If a link or claim is wrong, <Link href="/corrections-policy">we fix it</Link>.</li>
      </ul>
      <h2>What it pays for</h2>
      <p>
        Commissions and ads help cover hosting, tools and the time it takes to research and check each guide. Read
        more on our <Link href="/advertising-policy">advertising policy</Link>.
      </p>
      <h2>Questions</h2>
      <p>
        If you are unsure whether a link is an affiliate link, <Link href="/contact">ask us</Link>. Pet products are
        never a replacement for a veterinary visit.
      </p>
    </LegalPage>
  );
}
