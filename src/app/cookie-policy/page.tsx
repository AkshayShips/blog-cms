import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { ADS_PROVIDER, GA_ID, GROW_SITE_ID, SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: `Which cookies ${SITE_NAME} and its advertising partners use, and how to control them.`,
  alternates: { canonical: "/cookie-policy" },
};

export default function CookiePolicyPage() {
  return (
    <LegalPage title="Cookie policy" updated="January 2, 2027">
      <p>
        Cookies are small text files that a website stores in your browser. Similar technologies, such as pixels and
        local storage, do the same kind of job. This page lists what {SITE_NAME} and its partners use them for and how
        you can control them. Please read it together with the <Link href="/privacy">privacy policy</Link>.
      </p>

      <h2>First-party and third-party</h2>
      <p>
        First-party cookies are set by this site. Third-party cookies are set by other companies whose code runs on
        our pages, such as an advertising partner. We do not control third-party cookies, but we explain them here.
      </p>

      <h2>Cookies we use</h2>
      <ul>
        <li>
          <strong>Strictly necessary.</strong> Needed for the site to work, for example keeping the site owner signed in
          to the admin area. Visitors do not get an account cookie.
        </li>
        {GA_ID && (
          <li>
            <strong>Analytics.</strong> Google Analytics sets cookies named <code>_ga</code> and{" "}
            <code>_ga_</code> followed by an ID, which tell visits apart. They can last up to two years.
          </li>
        )}
        {GROW_SITE_ID && (
          <li>
            <strong>Features.</strong> Grow, from Mediavine, uses cookies or browser storage to remember saved pages
            and your sign-in.
          </li>
        )}
        <li>
          <strong>Preferences.</strong> Your cookie choice and Shop kit are kept in your browser&rsquo;s local storage.
        </li>
        {ADS_PROVIDER && (
        <li>
          <strong>Advertising.</strong> Google and other partners may set cookies to show ads, limit how often you see
          one, measure results and, if you have not opted out, personalise ads using your earlier visits. Read{" "}
          <a href="https://policies.google.com/technologies/partner-sites" rel="noopener noreferrer">
            how Google uses data from sites that use its services
          </a>
          .
        </li>
        )}
        <li>
          <strong>Affiliate.</strong> When you click an affiliate link, the seller may set a cookie to record the
          referral so a commission can be paid. See the <Link href="/affiliate-disclosure">affiliate disclosure</Link>.
        </li>
      </ul>

      <h2>Your choices</h2>
      <ul>
        <li>
          In the UK, the European Economic Area and Switzerland, optional cookies stay off unless you accept them. Use
          &ldquo;Cookie settings&rdquo; at the bottom of any page to change your choice.
        </li>
        <li>
          Turn off personalised ads in{" "}
          <a href="https://adssettings.google.com" rel="noopener noreferrer">Google Ads Settings</a>, or opt out through{" "}
          <a href="https://optout.aboutads.info" rel="noopener noreferrer">the DAA</a> or{" "}
          <a href="https://optout.networkadvertising.org" rel="noopener noreferrer">the NAI</a>.
        </li>
        <li>
          Block or delete cookies in your browser. Instructions are at{" "}
          <a href="https://allaboutcookies.org" rel="noopener noreferrer">allaboutcookies.org</a>. Some features may
          stop working, and you will still see ads, though they may be less relevant to you.
        </li>
      </ul>

      <h2>Changes and questions</h2>
      <p>
        We update this page if the cookies we use change. For questions, <Link href="/contact">contact us</Link>.
      </p>
    </LegalPage>
  );
}
