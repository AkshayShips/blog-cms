import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { ADS_PROVIDER, SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: `Who runs ${SITE_NAME}, why it covers only dogs and cats, how each guide is researched and checked, and how the site pays for itself.`,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <LegalPage title={`About ${SITE_NAME}`} updated="January 2, 2027">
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
      <div className="not-prose my-6 flex items-center gap-5 rounded-2xl border border-line bg-surface p-5">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/akshay-singh.jpg"
          alt="Akshay Singh, founder and editor of PawPath"
          width={96}
          height={96}
          className="h-24 w-24 shrink-0 rounded-2xl object-cover"
        />
        <div>
          <p className="font-display text-xl font-bold tracking-tight">Akshay Singh</p>
          <p className="text-sm text-muted">Founder and editor</p>
          <p className="mt-1 text-sm">
            <a href="mailto:akshaywritesai@gmail.com">akshaywritesai@gmail.com</a>
          </p>
        </div>
      </div>
      <p>
        Hi, I&rsquo;m Akshay Singh. I&rsquo;m a college student and independent builder, and I started {SITE_NAME} because
        I wanted pet health information that is easy to read and honest about where it comes from. I plan the topics,
        edit every guide, check the claims against their sources and answer the messages that arrive. I also built the
        site itself.
      </p>
      <p>
        I am not a veterinarian, and there is no vet on staff. I say so up front, because it should shape how you use
        what you read here. Articles show a veterinary reviewer only when a licensed veterinarian has really reviewed
        that specific article, and today none do. Until that changes, treat every guide as carefully researched general
        information, not professional advice.
      </p>
      <p>
        Bringing in a qualified veterinary reviewer is the most useful improvement I can make, and it is on the list.
        If you are a licensed vet and would like to help, please <Link href="/contact">get in touch</Link>. When a
        reviewer joins, their name and credentials will appear here and on each article they check.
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
          We draft the guide, using writing tools that are explained in the editorial policy. Tools are never treated
          as a source of facts.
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
        {SITE_NAME} is free to read. {ADS_PROVIDER ? "It is funded by display advertising and may earn" : "It does not show display ads yet. It plans to fund itself with advertising and may earn"}{" "}
        affiliate commissions on some product links. Neither buys influence over what we write. The rules are on our{" "}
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
