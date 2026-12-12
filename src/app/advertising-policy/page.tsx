import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: "Advertising Policy",
  description: `How ${SITE_NAME} makes money, and the rules that keep ads and affiliate links separate from our health guidance.`,
  alternates: { canonical: "/advertising-policy" },
};

export default function AdvertisingPolicyPage() {
  return (
    <LegalPage title="Advertising policy" updated="December 12, 2026">
      <p>
        {SITE_NAME} is free to read. It is paid for by display ads and affiliate commissions. This page sets out the
        rules we follow so money never decides what a guide says.
      </p>
      <h2>How we make money</h2>
      <ul>
        <li>
          <strong>Display ads.</strong> Ads may be served by Google AdSense. We do not pick individual advertisers, and
          an ad is not an endorsement. Ad cookies are explained in our <Link href="/cookie-policy">cookie policy</Link>.
        </li>
        <li>
          <strong>Affiliate links.</strong> We may earn a commission on purchases made through some links. See our{" "}
          <Link href="/affiliate-disclosure">affiliate disclosure</Link>.
        </li>
      </ul>
      <h2>Our rules</h2>
      <ol>
        <li>Advertisers and sellers cannot pay for, edit or approve a guide.</li>
        <li>Health advice is based on veterinary sources and is never changed to suit a product.</li>
        <li>Ads are kept apart from the text and are never written to look like a guide.</li>
        <li>We do not accept ads for products that claim to cure or prevent disease without evidence.</li>
        <li>
          If we ever publish sponsored content, it will be labelled as sponsored at the top of the page. We have not
          published any.
        </li>
      </ol>
      <h2>Report an ad</h2>
      <p>
        If you see a misleading or harmful ad, <Link href="/contact">tell us</Link> with the page address and a
        description, and we will review it. You can also report it to Google from the ad itself.
      </p>
    </LegalPage>
  );
}
