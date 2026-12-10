import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: `What ${SITE_NAME} is, who it is for, how its dog and cat health guides are made, and how the site is funded.`,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <LegalPage title={`About ${SITE_NAME}`}>
      <p>
        {SITE_NAME} publishes clear, source-backed guides on the health and care of dogs and cats: vaccines, nutrition,
        dental care, fleas and worms, behavior and the signs that mean it is time to call the vet. The aim is to help
        owners understand what is normal, what they can do at home and when to get professional help.
      </p>
      <h2>Why dogs and cats only</h2>
      <p>
        Focusing on two species lets every guide go deeper, with advice that fits the animal in front of you.
      </p>
      <h2>How guides are made</h2>
      <p>
        Guides are drafted with AI assistance, then edited and fact-checked by a person against primary sources such as
        veterinary association guidelines. Sources are linked at the end of each article. A named veterinary reviewer is
        shown only when a licensed veterinarian has really reviewed that article. Read the full{" "}
        <Link href="/editorial-policy">editorial policy</Link>.
      </p>
      <h2>Not veterinary advice</h2>
      <p>
        Everything here is general information. Please read the <Link href="/medical-disclaimer">medical disclaimer</Link>{" "}
        and always speak to your veterinarian about your own pet.
      </p>
      <h2>How the site is funded</h2>
      <p>
        {SITE_NAME} may show advertising, including ads served by Google AdSense. Ads are labeled and kept separate from
        article text, and they do not influence what is written. See the <Link href="/privacy">Privacy Policy</Link> for
        how advertising uses cookies.
      </p>
      <h2>Corrections</h2>
      <p>
        If you spot a mistake, please <Link href="/contact">tell us</Link>. Errors are fixed as soon as they are
        confirmed.
      </p>
    </LegalPage>
  );
}
