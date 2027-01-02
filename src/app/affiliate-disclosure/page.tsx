import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { AMAZON_TAG } from "@/lib/shop/amazon";
import { SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: "Affiliate Disclosure",
  description: `How ${SITE_NAME} earns money from affiliate links, and how that does and does not affect what we recommend.`,
  alternates: { canonical: "/affiliate-disclosure" },
};

export default function AffiliateDisclosurePage() {
  return (
    <LegalPage title="Affiliate disclosure" updated="January 2, 2027">
      <p>
        Some links on {SITE_NAME} are affiliate links. If you click one and buy something, the seller may pay us a
        commission. The price you pay is the same, and you are under no obligation to use our links. This page
        explains how that works so you can decide how much weight to give a recommendation.
      </p>

      <h2>How to recognise an affiliate link</h2>
      <p>
        {AMAZON_TAG ? "Affiliate links are either the Amazon buttons" : "The Amazon buttons"} on our <Link href="/shop">Shop page</Link>
        {AMAZON_TAG ? " or a short " : " are ordinary links today and earn us nothing. Affiliate links use a short "}
        <code>/go/</code> address on our own domain, which then sends you to the seller. Any guide that contains one carries a notice near the top. Some programs ask us to use
        specific wording. For example, retailers&rsquo; programs may require a statement of the kind &ldquo;As an Associate we
        earn from qualifying purchases.&rdquo; Where a program requires it, the statement appears next to the links.
      </p>

      <h2>How we decide what to mention</h2>
      <ul>
        <li>We write the guide first. Products are added only where they help the reader do what the guide describes.</li>
        <li>We do not take payment to mention a product, and we do not rank products by commission rate.</li>
        <li>We say what a product is for and what its limits are. If a product has little evidence behind it, we say that.</li>
        <li>We do not recommend products as a treatment or cure for illness. Treatment is a decision for your vet.</li>
        <li>Veterinary guidance in a guide is never changed to suit a product or a seller.</li>
      </ul>

      <h2>What the money does</h2>
      <p>
        Commissions, together with advertising, pay for hosting, software and the time it takes to research, write and
        check each guide. They do not change the price of the item for you. Read more on the{" "}
        <Link href="/advertising-policy">advertising policy</Link>.
      </p>

      <h2>Sponsored content and free products</h2>
      <p>
        If we are ever paid, or given a product, to publish content about it, we will label it as sponsored at the top
        of the page. At the time of writing we have published no sponsored content.
      </p>

      <h2>Questions</h2>
      <p>
        Not sure whether a link is an affiliate link? {AMAZON_TAG ? "Shop buttons and links" : "Links"} starting with{" "}
        <code>/go/</code> may earn us a commission. You can also <Link href="/contact">ask us</Link>. Remember that no product replaces a visit
        to your vet.
      </p>
    </LegalPage>
  );
}
