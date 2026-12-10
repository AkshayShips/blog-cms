import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: "Editorial Policy",
  description: `How ${SITE_NAME} researches, writes, reviews and corrects its dog and cat health guides, including how AI is used.`,
  alternates: { canonical: "/editorial-policy" },
};

export default function EditorialPolicyPage() {
  return (
    <LegalPage title="Editorial policy" updated="December 6, 2026">
      <p>
        Health information needs to be accurate and honest about where it comes from. This page explains how every guide
        on {SITE_NAME} is made.
      </p>
      <h2>How articles are made</h2>
      <ol>
        <li>A topic is chosen because pet owners ask about it, not just because it is searched.</li>
        <li>
          The editor gathers primary sources: veterinary association guidelines (for example AAHA, AVMA and CAPC),
          university veterinary centers and published research.
        </li>
        <li>
          A first draft is written with the help of AI. AI is used to organize and draft text, not as a source of facts.
        </li>
        <li>
          The editor checks claims, numbers and recommendations against the sources, removes anything that cannot be
          supported, and links the sources at the end of the article.
        </li>
        <li>Where it applies, the article states when to see a veterinarian.</li>
      </ol>
      <h2>Veterinary review</h2>
      <p>
        A named reviewer appears under an article only when a licensed veterinarian has really reviewed it. Articles
        without a named reviewer have not had a veterinary review, and should be read as general information.
      </p>
      <h2>Independence and advertising</h2>
      <p>
        Advertising and any affiliate links never decide what we write or recommend. Ads are labeled and kept separate
        from article text. We will not publish product recommendations in exchange for payment without saying so.
      </p>
      <h2>Corrections and updates</h2>
      <p>
        We update guides when guidelines change and fix errors as soon as they are confirmed. To report a mistake,{" "}
        <Link href="/contact">contact us</Link> with the article link and what should change.
      </p>
      <h2>Not veterinary advice</h2>
      <p>
        Please read the <Link href="/medical-disclaimer">medical disclaimer</Link>.
      </p>
    </LegalPage>
  );
}
