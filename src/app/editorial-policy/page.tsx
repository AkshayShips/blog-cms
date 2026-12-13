import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: "Editorial Policy",
  description: `How ${SITE_NAME} researches, writes, checks, reviews and corrects its dog and cat health guides, including how AI is used.`,
  alternates: { canonical: "/editorial-policy" },
};

export default function EditorialPolicyPage() {
  return (
    <LegalPage title="Editorial policy" updated="December 13, 2026">
      <p>
        Pet health information is only useful if you can trust it. This page explains, in plain terms, how a guide on{" "}
        {SITE_NAME} goes from an idea to a published page, who is responsible for it, what we will not do, and how we
        deal with mistakes.
      </p>

      <h2>Who is responsible</h2>
      <p>
        {SITE_NAME} is edited by its founder, Akshay Singh, who is accountable for everything published. There is no
        separate newsroom. Articles are credited to the {SITE_NAME} Editorial Team, which means the guide has been
        through the process below. Nothing is published under a made-up name, and we never present a writer or
        reviewer with credentials they do not hold. Akshay is not a veterinarian.
      </p>

      <h2>How we choose topics</h2>
      <p>
        We start with questions owners actually have: what to do when a dog vomits, how often a cat needs a vaccine,
        which foods are dangerous. We do not chase a topic only because it gets search traffic, and we skip topics
        where we cannot find solid sources. We keep a list of areas we will not cover, such as drug dosing and home
        treatment of serious illness.
      </p>

      <h2>How we research</h2>
      <p>
        Research starts with primary and expert sources, in roughly this order of weight:
      </p>
      <ol>
        <li>Guidelines from veterinary associations, for example AAHA, AVMA, WSAVA and the AAFP.</li>
        <li>University veterinary schools and teaching hospitals, such as the Cornell Feline Health Center.</li>
        <li>Specialist bodies, such as the Companion Animal Parasite Council for fleas, ticks and worms.</li>
        <li>Reference works such as the Merck Veterinary Manual, and government sources such as the FDA.</li>
        <li>Peer-reviewed studies, used carefully and described honestly. A single small study is not treated as settled fact.</li>
      </ol>
      <p>
        Blogs, forums, product pages and social media are not used as sources for health claims. Brand pages may be
        linked only to show what a product is.
      </p>

      <h2>How we write</h2>
      <p>
        We write for a worried pet owner with no medical training. That means short sentences, defined terms, and the
        practical answer first. Every health guide includes a &ldquo;When to see a vet&rdquo; section and a list of
        sources. Where a number matters, such as a vaccine interval, we say which organization it comes from and
        note that your vet may advise differently for your pet.
      </p>

      <h2>How we use AI</h2>
      <p>
        We use AI tools to help organize research notes and produce first drafts. We tell you this because you should
        know it. The rules are strict:
      </p>
      <ul>
        <li>AI is never treated as a source. A claim must be traceable to a source a person can open.</li>
        <li>Every claim, figure and recommendation is checked by the editor against that source before publishing.</li>
        <li>Anything that cannot be confirmed is removed, however well it reads.</li>
        <li>Text is edited by a person for accuracy, clarity and tone, not published as generated.</li>
        <li>AI is not used to invent experts, quotes, studies, reviews or images of real animals.</li>
      </ul>

      <h2>Veterinary review</h2>
      <p>
        An article shows &ldquo;Medically reviewed by&rdquo; only when a licensed veterinarian has really read that
        article and signed it off. Articles without that line have not had a veterinary review. They are checked
        against veterinary sources by the editor and should be read as general information. We plan to add
        qualified reviewers, and we will describe their role and credentials on this page when we do.
      </p>

      <h2>Independence</h2>
      <p>
        Advertisers, affiliate partners and product makers cannot pay for, approve or edit a guide. If we ever publish
        sponsored content it will be labelled at the top of the page. Money is explained on our{" "}
        <Link href="/advertising-policy">advertising policy</Link> and{" "}
        <Link href="/affiliate-disclosure">affiliate disclosure</Link>. If we recommend a product, it is because it fits
        the topic, not because it pays.
      </p>

      <h2>Updates and corrections</h2>
      <p>
        Each guide shows its published and updated dates. We revisit guides when guidance changes, when a reader
        reports a problem, and as part of regular checks. Mistakes are handled under our{" "}
        <Link href="/corrections-policy">corrections policy</Link>. To report one, use the{" "}
        <Link href="/contact">contact page</Link>.
      </p>

      <h2>What we will not do</h2>
      <ul>
        <li>Give drug doses, or tell you to treat a serious condition at home.</li>
        <li>Promise outcomes, cures or guaranteed results.</li>
        <li>Diagnose your pet. Only a vet who has examined your pet can do that.</li>
        <li>Copy other sites. Guides are written for this site and credit the sources they rely on.</li>
        <li>Publish fake reviews, testimonials or credentials.</li>
      </ul>
      <p>
        Read the <Link href="/medical-disclaimer">medical disclaimer</Link> for the limits of what this site can offer.
      </p>
    </LegalPage>
  );
}
