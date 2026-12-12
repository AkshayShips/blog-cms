import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: "Corrections Policy",
  description: `How to report a mistake in a ${SITE_NAME} guide and what we do when we find one.`,
  alternates: { canonical: "/corrections-policy" },
};

export default function CorrectionsPolicyPage() {
  return (
    <LegalPage title="Corrections policy" updated="December 12, 2026">
      <p>
        Pet health guidance changes as research and guidelines change, and we sometimes make mistakes. When we find
        one, we fix it and say so.
      </p>
      <h2>How to report a mistake</h2>
      <p>
        <Link href="/contact">Contact us</Link> with the page address, the sentence that looks wrong and, if you have
        it, a source. Reports about safety, such as a wrong food or symptom, are checked first.
      </p>
      <h2>What we do</h2>
      <ol>
        <li>We check the claim against primary sources, such as veterinary associations and university veterinary centers.</li>
        <li>If it is wrong or unclear, we correct the guide and update the &ldquo;Updated&rdquo; date shown on the page.</li>
        <li>For a change that affects a pet&rsquo;s safety, we add a note at the top of the guide describing what changed.</li>
        <li>If we cannot support a claim, we remove it.</li>
      </ol>
      <h2>Keeping guides current</h2>
      <p>
        We re-check guides against their sources on a regular basis. The date on each guide shows its last update.
        Read how guides are made in our <Link href="/editorial-policy">editorial policy</Link>.
      </p>
    </LegalPage>
  );
}
