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
    <LegalPage title="Corrections policy" updated="December 13, 2026">
      <p>
        Pet health guidance changes as research and guidelines change, and a small independent site will sometimes get
        things wrong. This page says how to tell us, what we do about it and how we keep readers informed.
      </p>

      <h2>What counts as a correction</h2>
      <ul>
        <li>A factual error, such as a wrong interval, food, symptom or number.</li>
        <li>Advice that has become out of date because guidelines changed.</li>
        <li>A source that was misread, does not say what we said or no longer exists.</li>
        <li>A broken or misleading link, image or label.</li>
        <li>An unclear passage that could lead an owner to do the wrong thing.</li>
      </ul>

      <h2>How to report one</h2>
      <p>
        <Link href="/contact">Contact us</Link> with the page address, the sentence that looks wrong and, if you have
        it, a source. You do not need to be an expert. Veterinary professionals are especially welcome to write in.
      </p>

      <h2>What we do</h2>
      <ol>
        <li>Reports about safety, such as a wrong food or an incorrect warning sign, are checked first.</li>
        <li>We compare the claim with primary sources, such as veterinary associations and university veterinary schools.</li>
        <li>If the guide is wrong or unclear, we fix it and change the &ldquo;Updated&rdquo; date shown on the page.</li>
        <li>If the error could have affected a pet&rsquo;s safety, we add a short note to the top of the guide saying what changed.</li>
        <li>If we cannot support a claim, we remove it.</li>
        <li>We reply to the person who reported it, unless they asked us not to.</li>
      </ol>
      <p>
        Small fixes, such as typos and formatting, are made without a note. We do not silently change the meaning
        of a health recommendation.
      </p>

      <h2>If we disagree</h2>
      <p>
        Sometimes sources disagree, or evidence is limited. In that case we may keep the text but explain the
        uncertainty. We will tell you why, and we will not claim more certainty than the evidence supports.
      </p>

      <h2>Keeping guides current</h2>
      <p>
        We re-check guides against their sources on a regular basis and when guidelines change. The date on each guide
        shows its last update. How guides are made is explained in our <Link href="/editorial-policy">editorial policy</Link>.
      </p>
    </LegalPage>
  );
}
