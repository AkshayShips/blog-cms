import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${SITE_NAME} handles visitor data, cookies and advertising.`,
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" updated="December 12, 2026">
      <p>
        This policy explains what information {SITE_NAME} (&ldquo;we&rdquo;)
        collects when you visit this website, and how it is used.
      </p>
      <h2>Information we collect</h2>
      <ul>
        <li>
          <strong>Server logs.</strong> Our hosting provider (Vercel) records
          technical data such as IP address, browser type, pages requested and
          time of the request, to deliver the site and keep it secure.
        </li>
        <li>
          <strong>Messages you send us.</strong> If you email us, we keep your
          message and address so we can reply.
        </li>
        <li>
          <strong>Accounts.</strong> Visitors cannot create accounts. Sign-in
          exists only for the site owner and uses Supabase for authentication.
        </li>
      </ul>
      <h2>Cookies and advertising</h2>
      <p>
        We may show ads served by Google AdSense. Third-party vendors, including
        Google, use cookies to serve ads based on your previous visits to this
        and other websites. Google&rsquo;s use of advertising cookies enables it
        and its partners to serve ads to you based on your visit to this site
        and/or other sites on the Internet.
      </p>
      <ul>
        <li>
          You can opt out of personalised advertising in{" "}
          <a href="https://adssettings.google.com" rel="noopener noreferrer">
            Google Ads Settings
          </a>
          .
        </li>
        <li>
          You can also opt out of some third-party vendors&rsquo; use of cookies
          at{" "}
          <a href="https://www.aboutads.info" rel="noopener noreferrer">
            aboutads.info
          </a>
          .
        </li>
        <li>
          Learn how Google uses data from sites that use its services at{" "}
          <a
            href="https://policies.google.com/technologies/partner-sites"
            rel="noopener noreferrer"
          >
            policies.google.com/technologies/partner-sites
          </a>
          .
        </li>
        <li>
          Most browsers let you block or delete cookies. Doing so may change how
          some sites work.
        </li>
      </ul>
      <p>
        Some links are affiliate links, and the seller may set a cookie to record the referral. See our{" "}
        <Link href="/cookie-policy">cookie policy</Link>, <Link href="/affiliate-disclosure">affiliate disclosure</Link>{" "}
        and <Link href="/advertising-policy">advertising policy</Link>.
      </p>
      <h2>How we use information</h2>
      <p>
        We use the information above to run and secure the site, understand how
        it is used, answer messages, and show advertising. We do not sell your
        personal information.
      </p>
      <h2>Your rights</h2>
      <p>
        Depending on where you live (for example the UK, the European Economic
        Area, California, Canada or Australia), you may have the right to access,
        correct or delete personal information we hold about you, and to object
        to certain processing. To make a request, <Link href="/contact">contact us</Link>.
      </p>
      <h2>Third-party links</h2>
      <p>
        Articles may link to other websites. We are not responsible for their
        content or privacy practices.
      </p>
      <h2>Children</h2>
      <p>
        This site is not directed at children under 13, and we do not knowingly
        collect their personal information.
      </p>
      <h2>Changes to this policy</h2>
      <p>
        We may update this policy from time to time. The date above shows when
        it last changed.
      </p>
    </LegalPage>
  );
}
