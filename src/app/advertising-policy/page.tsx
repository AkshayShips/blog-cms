import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { ADS_PROVIDER, SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: "Advertising Policy",
  description: `How ${SITE_NAME} makes money, and the rules that keep ads and affiliate links separate from our health guidance.`,
  alternates: { canonical: "/advertising-policy" },
};

export default function AdvertisingPolicyPage() {
  return (
    <LegalPage title="Advertising policy" updated="January 2, 2027">
      <p>
        {SITE_NAME} is free to read. Running it costs money, and it is paid for, or planned to be paid for, by display advertising and
        affiliate commissions. This page explains how each works and the rules we follow so that money never decides
        what a guide says.
      </p>

      <h2>How the site earns money</h2>
      <ul>
        <li>
          <strong>Display ads.</strong>{" "}
          {ADS_PROVIDER ? `Ads on the site are served by ${ADS_PROVIDER} and its partners.` : "The site does not show display ads yet. When it does, they will be served by an ad service such as Journey by Mediavine or Google AdSense."}
          Partners choose which ads to show, often based on the page or on your browsing history. We do not choose
          individual advertisers, and an ad is not an endorsement. How ad cookies work is explained in the{" "}
          <Link href="/cookie-policy">cookie policy</Link> and <Link href="/privacy">privacy policy</Link>.
        </li>
        <li>
          <strong>Affiliate links.</strong> We may earn a commission when you buy through some links. See the{" "}
          <Link href="/affiliate-disclosure">affiliate disclosure</Link>.
        </li>
      </ul>

      <h2>Our rules</h2>
      <ol>
        <li>Advertisers and sellers cannot pay for, edit, approve or remove a guide.</li>
        <li>Health information is based on veterinary sources and is never changed to suit a product or advertiser.</li>
        <li>Ads are placed apart from the article text, so they are easy to tell from the guide. We do not write text to look like an ad, or an ad to look like a guide.</li>
        <li>We do not place ads in a way that is meant to trick you into clicking, and we ask no one to click them.</li>
        <li>We do not accept ads for products that claim to cure or prevent disease without evidence, and we remove ads we find that do.</li>
        <li>Sponsored content, if we ever publish any, will be labelled as sponsored at the top of the page. We have published none.</li>
        <li>Content comes first. We do not add ads to pages that have nothing useful to say.</li>
      </ol>

      <h2>Emergency and health pages</h2>
      <p>
        We try to keep ads away from the parts of a page where you need to act fast, such as warning signs and
        emergency numbers. Ad placement can vary, so if an ad ever gets in the way of safety information, tell us.
      </p>

      <h2>Report an ad</h2>
      <p>
        If you see an ad that is misleading, offensive or harmful to animals, <Link href="/contact">contact us</Link>{" "}
        with the page address and a description or screenshot. You can also report it from the ad itself. We will
        review it and ask our advertising partners to block it where we can.
      </p>
    </LegalPage>
  );
}
