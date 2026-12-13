import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: `Who runs ${SITE_NAME}, why it covers only dogs and cats, how each guide is researched and checked, and how the site pays for itself.`,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <LegalPage title={`About ${SITE_NAME}`} updated="December 13, 2026">
      <p>
        {SITE_NAME} is an independent website about the health and everyday care of dogs and cats. It exists for one
        reason: when your pet is off their food at 9pm, or you are staring at a vaccine card you do not understand, you
        should be able to find a clear answer written in normal language, with the sources shown so you can check it.
      </p>
      <p>
        Most pet health pages fall into two groups. Some are written by clinics and read like a brochure. Others are
        thin pages built to catch search traffic, packed with keywords and short on substance. We are trying to be a
        third thing: guides that explain what is going on, what is usually safe to do at home, and exactly when the
        answer is &ldquo;stop reading and call your vet.&rdquo;
      </p>

      <h2>Who runs the site</h2>
      <p>
        {SITE_NAME} is run by one person, not a clinic or a media company. The site owner plans the topics, edits every
        guide, checks claims against the sources, and handles reader messages. There is no veterinarian on staff, and
        we do not claim there is. Articles show a veterinary reviewer only when a licensed veterinarian has really
        reviewed that specific article, and today none do. Until that changes, treat every guide as careful general
        information, not as professional advice.
      </p>
      <p>
        Adding a qualified veterinary reviewer is the single most useful improvement we can make, and it is on the
        list. When it happens, the reviewer&rsquo;s name and credentials will appear on this page and on each article
        they check.
      </p>

      <h2>What we cover, and what we do not</h2>
      <p>
        Dogs and cats only. Focusing on two species lets each guide go deeper than a page that tries to cover every
        animal. The topics we write about are:
      </p>
      <ul>
        <li>Vaccines and preventive care, including what is core, what is optional and why schedules differ.</li>
        <li>Parasites such as fleas, ticks, heartworm and intestinal worms.</li>
        <li>Food and nutrition, including the common foods that are dangerous to dogs and cats.</li>
        <li>Dental care, skin and allergies, senior pets and puppy and kitten care.</li>
        <li>Behavior and training, where it affects health or welfare.</li>
        <li>Emergencies: the signs that need a vet right now.</li>
      </ul>
      <p>
        We do not write about exotic pets, horses or livestock, and we do not recommend drug doses. Doses depend on
        your pet&rsquo;s weight, age, other medicines and health history, and getting them wrong can be dangerous.
        That decision belongs to your vet.
      </p>

      <h2>How a guide gets made</h2>
      <p>
        Every guide follows the same path, which is described in full in our{" "}
        <Link href="/editorial-policy">editorial policy</Link>. In short:
      </p>
      <ol>
        <li>We choose a question that pet owners really ask, then read what the main veterinary bodies say about it.</li>
        <li>
          We draft the guide. We use AI tools to help organize and draft text. We say so openly, because you should
          know. AI is not treated as a source of facts.
        </li>
        <li>
          The editor checks each claim, number and recommendation against the sources, rewrites what is unclear and
          deletes anything that cannot be backed up.
        </li>
        <li>Sources are listed at the end of the article so you can read them yourself.</li>
        <li>The guide says when to see a vet, and the date shows when it was last updated.</li>
      </ol>
      <p>
        We mainly rely on veterinary associations and guideline groups such as AAHA, AVMA and WSAVA, university
        veterinary schools such as Cornell, parasite experts such as the Companion Animal Parasite Council, and
        references such as the Merck Veterinary Manual. Where sources disagree, or where evidence is thin, we say so
        instead of picking a side quietly.
      </p>

      <h2>How the site pays for itself</h2>
      <p>
        {SITE_NAME} is free to read. It is funded by display advertising and by affiliate commissions on some product
        links. Neither buys influence over what we write. The rules are on our{" "}
        <Link href="/advertising-policy">advertising policy</Link> and{" "}
        <Link href="/affiliate-disclosure">affiliate disclosure</Link> pages. Nobody pays to have a guide written,
        changed or removed.
      </p>

      <h2>When we get it wrong</h2>
      <p>
        We will. Veterinary guidance changes, and a one-person site makes slips. If you spot an error, an out-of-date
        recommendation or a broken link, tell us through the <Link href="/contact">contact page</Link>. We check the
        claim, fix it and record the change, as set out in our <Link href="/corrections-policy">corrections policy</Link>.
      </p>

      <h2>Please read this part</h2>
      <p>
        Nothing on this site replaces a veterinarian who has examined your animal. If your pet is struggling to
        breathe, collapsing, bleeding, has eaten something toxic or is in obvious pain, do not look for answers
        online. Call your vet or the nearest emergency clinic now. Our{" "}
        <Link href="/medical-disclaimer">medical disclaimer</Link> has the details.
      </p>
    </LegalPage>
  );
}
