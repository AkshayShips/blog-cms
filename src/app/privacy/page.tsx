import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { ADS_PROVIDER, GA_ID, GROW_SITE_ID, SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${SITE_NAME} handles visitor data, cookies and advertising.`,
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy policy" updated="January 2, 2027">
      <p>
        This policy explains what information {SITE_NAME} (&ldquo;we&rdquo;) collects when you visit this website, why,
        who we share it with, and the choices you have. We keep data collection small: you do not need an account to
        read the site, and we do not sell your personal information.
      </p>
      <p>
        {SITE_NAME} is run by Akshay Singh, an individual based in India, who is responsible for the information
        described here. You can reach him through the <Link href="/contact">contact page</Link>.
      </p>

      <h2>Information we collect</h2>
      <ul>
        <li>
          <strong>Server and device data.</strong> Our hosting provider, Vercel, records technical data such as your IP
          address, browser type, device type, pages requested and the time of the request. This is needed to deliver
          and secure the site.
        </li>
        <li>
          <strong>Messages you send.</strong> If you email us, we keep your message and email address so we can reply
          and keep a record of corrections.
        </li>
        <li>
          <strong>Newsletter.</strong> If you subscribe to our email list, we store your email address and the page you
          signed up from. You can unsubscribe at any time using the link in any email.
        </li>
        <li>
          <strong>Site-owner accounts.</strong> Visitors cannot create accounts. Sign-in exists only for the site owner
          and uses Supabase for authentication and data storage.
        </li>
        {GA_ID && (
          <li>
            <strong>Analytics.</strong> We use Google Analytics 4 to count visits and see which guides are read. It
            uses cookies and collects data such as pages viewed, approximate location, device and browser. Google
            explains its handling{" "}
            <a href="https://policies.google.com/technologies/partner-sites" rel="noopener noreferrer">here</a>.
          </li>
        )}
        {GROW_SITE_ID && (
          <li>
            <strong>Grow.</strong> Grow, a service from Mediavine, adds features such as saving and sharing pages. It
            uses cookies or similar storage and records how you use the site. If you sign up to Grow, it also receives
            the details you give it, and its own{" "}
            <a href="https://mediavine.com/privacy-policy/" rel="noopener noreferrer">privacy policy</a> applies.
          </li>
        )}
        <li>
          <strong>Storage in your browser.</strong> Your cookie choice and the products you add to your Shop kit are
          saved on your own device and are not sent to us.
        </li>
      </ul>
      <p>
        In the UK, the European Economic Area and Switzerland, analytics and Grow stay off unless you accept them. You
        can change your choice with &ldquo;Cookie settings&rdquo; at the bottom of any page.
      </p>

      <h2>How we use it</h2>
      <ul>
        <li>To run, secure and fix the site.</li>
        <li>To understand which guides are read, so we can improve them.</li>
        <li>To answer messages and handle correction and privacy requests.</li>
        <li>To send the newsletter, if you asked for it.</li>
        {ADS_PROVIDER && <li>To show advertising that helps pay for the site.</li>}
      </ul>
      <p>
        If you are in the UK or European Economic Area, our legal bases are our legitimate interest in running and
        improving a secure website, your consent where we ask for it (for example for advertising cookies and the
        newsletter), and, for messages, taking steps you asked us to take.
      </p>

      <h2>Cookies, advertising and partners</h2>
      {!ADS_PROVIDER && (
        <p>
          The site does not show ads today, so no advertising partner collects data through it. We will update this
          policy before ads start.
        </p>
      )}
      {ADS_PROVIDER && (
        <>
      <p>
        Cookies are small text files placed on your device. First-party cookies are set by this site. Third-party
        cookies, tags and pixels are set by other companies, such as advertising partners. Ads here are served by {ADS_PROVIDER} and its partners. Third-party vendors, including Google, use cookies to serve ads
        based on your previous visits to this and other websites. Google&rsquo;s use of advertising cookies lets it and its
        partners serve ads to you based on your visit to this site and other sites on the internet.
      </p>
      <p>
        To show and measure ads, our advertising partners may collect information such as your IP address, device and
        operating system type, browser type, site language and approximate location. Partners may link this
        information to other data they hold, for example through advertising IDs or pixels.
      </p>
      <p>Your choices:</p>
      <ul>
        <li>
          Turn off personalised ads from Google in{" "}
          <a href="https://adssettings.google.com" rel="noopener noreferrer">Google Ads Settings</a>.
        </li>
        <li>
          Opt out of many third-party advertising networks through the{" "}
          <a href="https://optout.aboutads.info" rel="noopener noreferrer">Digital Advertising Alliance</a> or the{" "}
          <a href="https://optout.networkadvertising.org" rel="noopener noreferrer">Network Advertising Initiative</a>.
        </li>
        <li>On mobile, use your device&rsquo;s advertising controls or the DAA AppChoices app.</li>
        <li>Block or delete cookies in your browser settings. Opting out stops personalised ads, not ads in general.</li>
        <li>
          Read how Google uses data from sites that use its services at{" "}
          <a href="https://policies.google.com/technologies/partner-sites" rel="noopener noreferrer">
            policies.google.com/technologies/partner-sites
          </a>
          .
        </li>
      </ul>
        </>
      )}

      <h2>Affiliate links</h2>
      <p>
        Some links on the site are affiliate links, and the seller may set a cookie so that a commission can be
        credited. We do not receive personal information about you from sellers. See the{" "}
        <Link href="/affiliate-disclosure">affiliate disclosure</Link> and <Link href="/advertising-policy">advertising policy</Link>.
      </p>

      <h2>Who we share data with</h2>
      <ul>
        <li>Hosting and database providers that run the site (Vercel and Supabase).</li>
        <li>Analytics, Grow and advertising providers, where described above.</li>
        <li>Email service providers, if and when we send the newsletter.</li>
        <li>Authorities, where the law requires it.</li>
      </ul>
      <p>We do not sell your personal information and we do not share it for the purpose of unrelated marketing.</p>

      <h2>Where data is processed and how long we keep it</h2>
      <p>
        The site&rsquo;s service providers operate internationally, so data may be processed outside your country,
        including in the United States. We keep messages for as long as needed to deal with them and for our records of
        corrections, and newsletter addresses until you unsubscribe. Server logs are kept for a short period by our
        hosting provider.
      </p>

      <h2>Your rights</h2>
      <p>
        Depending on where you live, for example the UK, the European Economic Area, California, Canada or Australia,
        you may have the right to access, correct or delete personal information we hold about you, to object to or
        restrict some uses, to withdraw consent, and to complain to your data protection authority. Californian
        residents may also opt out of the &ldquo;sale&rdquo; or &ldquo;sharing&rdquo; of personal information for
        cross-context behavioral advertising; use the opt-out links above. To make a request,{" "}
        <Link href="/contact">contact us</Link>. We may need to confirm who you are first.
      </p>

      <h2>Security</h2>
      <p>
        The site uses HTTPS, and the admin area is protected by authentication. No system is perfectly secure, so we
        cannot guarantee absolute security.
      </p>

      <h2>Children</h2>
      <p>
        This site is for adults and is not directed at children under 13. We do not knowingly collect their personal
        information. If you think a child has sent us information, contact us and we will delete it.
      </p>

      <h2>Third-party links</h2>
      <p>
        Articles link to other websites. We do not control them and are not responsible for their privacy practices.
      </p>

      <h2>Changes to this policy</h2>
      <p>
        We may update this policy. The date at the top shows when it last changed. If a change is significant we will
        make that clear on the site.
      </p>
    </LegalPage>
  );
}
