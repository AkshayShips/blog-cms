import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: `Which cookies ${SITE_NAME} and its advertising partners use, and how to control them.`,
  alternates: { canonical: "/cookie-policy" },
};

export default function CookiePolicyPage() {
  return (
    <LegalPage title="Cookie policy" updated="December 12, 2026">
      <p>
        Cookies are small files a website stores in your browser. This page lists the kinds {SITE_NAME} uses. It
        should be read with our <Link href="/privacy">privacy policy</Link>.
      </p>
      <h2>Cookies we use</h2>
      <ul>
        <li>
          <strong>Essential.</strong> Needed for the site to work, for example keeping the site owner signed in to
          the admin area. Visitors do not get an account cookie.
        </li>
        <li>
          <strong>Advertising.</strong> Google and its partners may set cookies to show and measure ads, including
          ads based on your earlier visits. See{" "}
          <a href="https://policies.google.com/technologies/partner-sites" rel="noopener noreferrer">
            how Google uses data from sites that use its services
          </a>
          .
        </li>
        <li>
          <strong>Affiliate.</strong> When you click an affiliate link, the seller may set a cookie that records the
          referral so a commission can be paid.
        </li>
      </ul>
      <h2>Your choices</h2>
      <ul>
        <li>
          Turn off personalised ads in{" "}
          <a href="https://adssettings.google.com" rel="noopener noreferrer">Google Ads Settings</a>.
        </li>
        <li>
          Visitors in the UK, the European Economic Area and Switzerland are asked for consent before advertising
          cookies are used.
        </li>
        <li>Block or delete cookies in your browser settings. Some features may stop working.</li>
      </ul>
      <h2>Questions</h2>
      <p><Link href="/contact">Contact us</Link> if you have a question about cookies on this site.</p>
    </LegalPage>
  );
}
