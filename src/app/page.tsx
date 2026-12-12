// Home page for the pet health site. Posts come from cached queries
// (src/lib/posts.ts), so the page is prerendered; Suspense is a safety net.
import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  Activity,
  ArrowRight,
  Bone,
  Brain,
  Bug,
  ClipboardCheck,
  Heart,
  Phone,
  ShieldCheck,
  Smile,
  Sparkles,
  Stethoscope,
  Syringe,
  TriangleAlert,
  Utensils,
  Baby,
} from "lucide-react";
import { Biscuit, Miso } from "@/components/Mascot";
import { HeroChecker } from "@/components/HeroChecker";
import { CoverArt } from "@/components/CoverArt";
import { NewsletterForm } from "@/components/NewsletterForm";
import { Faq, type FaqItem } from "@/components/Faq";
import { SetupNotice } from "@/components/SetupNotice";
import { formatDate } from "@/lib/format";
import { getPublishedPosts, isSupabaseConfigured } from "@/lib/posts";
import { POISON_LINES, SITE_DESCRIPTION, SITE_NAME, SITE_TAGLINE, siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: `${SITE_NAME}: ${SITE_TAGLINE}` },
  description: SITE_DESCRIPTION,
  alternates: { canonical: "/" },
};

const TOPICS = [
  { slug: "vaccines-and-prevention", label: "Vaccines and prevention", icon: Syringe, blurb: "Core shots, boosters and checkups" },
  { slug: "nutrition", label: "Nutrition and feeding", icon: Utensils, blurb: "What, how much and how often" },
  { slug: "parasites", label: "Fleas, ticks and worms", icon: Bug, blurb: "Spot them, treat them, stop them returning" },
  { slug: "dental-care", label: "Dental care", icon: Smile, blurb: "Brushing, bad breath and cleanings" },
  { slug: "skin-and-allergies", label: "Skin and allergies", icon: Activity, blurb: "Itching, hot spots and coat health" },
  { slug: "behavior-and-training", label: "Behavior and training", icon: Brain, blurb: "Habits, stress and everyday manners" },
  { slug: "puppy-and-kitten-care", label: "Puppy and kitten care", icon: Baby, blurb: "The first year, week by week" },
  { slug: "senior-care", label: "Senior pet care", icon: Heart, blurb: "Comfort and checks for older pets" },
  { slug: "emergencies", label: "Emergencies and poisons", icon: TriangleAlert, blurb: "Know the signs and act fast" },
] as const;

const FAQ: FaqItem[] = [
  {
    q: "How do I know if my pet's symptom is an emergency?",
    a: "Trouble breathing, collapse, seizures, pale or blue gums, uncontrolled bleeding, a swollen hard belly, repeated vomiting, inability to pass urine, or suspected poisoning all need a vet immediately. If you are unsure, call your vet or an emergency clinic and describe what you see. It is always fine to ask.",
  },
  {
    q: "How often should dogs and cats see a vet?",
    a: "Healthy adult pets are typically seen at least once a year for a checkup and any vaccines or preventive treatment that are due. Puppies, kittens, seniors and pets with health conditions usually need visits more often. Your vet will set the schedule that fits your pet.",
  },
  {
    q: "Are your articles written or reviewed by veterinarians?",
    a: "Articles are drafted with AI assistance and checked by the editor against primary sources such as veterinary association guidelines. A named veterinary reviewer appears on an article only when a licensed veterinarian has actually reviewed it. Read the editorial policy for the full process.",
  },
  {
    q: "Can I use this site to diagnose my pet?",
    a: "No. The guides explain what is common, what to watch for and when to seek care, but only a veterinarian who has examined your pet can diagnose or treat a condition.",
  },
  {
    q: "Do you cover other animals?",
    a: "Not yet. The site focuses on dogs and cats so every guide can go deep. Other pets may be added later.",
  },
];

/* Playful paw prints in the hero corners. Decorative only. */
function Paw({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className={`pointer-events-none absolute hidden fill-rose sm:block ${className}`}>
      <ellipse cx="32" cy="42" rx="14" ry="12" />
      <ellipse cx="14" cy="28" rx="6" ry="8" transform="rotate(-18 14 28)" />
      <ellipse cx="26" cy="15" rx="6" ry="8" transform="rotate(-6 26 15)" />
      <ellipse cx="40" cy="15" rx="6" ry="8" transform="rotate(6 40 15)" />
      <ellipse cx="52" cy="28" rx="6" ry="8" transform="rotate(18 52 28)" />
    </svg>
  );
}
function Paws() {
  return (
    <>
      <Paw className="left-[6%] top-24 h-14 w-14 -rotate-12" />
      <Paw className="right-[7%] top-40 h-12 w-12 rotate-12" />
      <Paw className="left-[14%] top-[26rem] h-9 w-9 rotate-6" />
      <Paw className="right-[16%] top-[30rem] h-10 w-10 -rotate-6" />
    </>
  );
}

export default function Home() {
  const origin = siteUrl();
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Organization", "@id": `${origin}/#org`, name: SITE_NAME, url: origin, description: SITE_DESCRIPTION },
      { "@type": "WebSite", "@id": `${origin}/#site`, url: origin, name: SITE_NAME, description: SITE_DESCRIPTION, publisher: { "@id": `${origin}/#org` }, inLanguage: "en" },
      {
        "@type": "FAQPage",
        mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
    ],
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-line">
        <div className="hero-glow" aria-hidden="true" />
        <Paws />
        <div className="relative mx-auto w-full max-w-6xl px-4 pb-16 pt-16 text-center md:pt-24">
          <div className="hero-in">
            <Link
              href="/resources/toxic-foods"
              className="inline-flex min-h-9 items-center gap-2 rounded-full border border-line bg-surface px-3.5 text-sm font-medium hover:border-accent"
            >
              <span className="rounded-full bg-rose px-2 py-0.5 text-xs font-semibold text-foreground">New</span>
              Toxic food checker for dogs and cats
              <ArrowRight className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
            </Link>
            <h1 className="mx-auto mt-6 max-w-3xl text-[clamp(2.5rem,6vw,4.25rem)] leading-[1.03]">
              Clear answers for a healthier, happier pet.
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-muted">
              Guides on vaccines, food, dental care and behavior for dog and cat owners, with sources you can check.
              Know what&apos;s normal and when to call the vet.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link href="/dogs" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-accent px-7 font-semibold text-on-accent hover:brightness-110">
                Dog guides <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href="/cats" className="inline-flex min-h-12 items-center gap-2 rounded-full border border-edge bg-surface px-7 font-semibold hover:border-accent">
                Cat guides
              </Link>
            </div>
          </div>
          <HeroChecker />
        </div>
      </section>

      {/* Sources */}
      <section aria-label="Sources" className="border-b border-line">
        <p className="mx-auto w-full max-w-6xl px-4 py-5 text-center text-sm text-muted">
          Our guides cite guidance from AAHA, AVMA, Cornell Feline Health Center, Merck Veterinary Manual and CAPC.
        </p>
      </section>

      <div className="mx-auto w-full max-w-6xl px-4">
        <Suspense fallback={<p className="py-16 text-muted">Loading guides…</p>}>
          <HomeContent />
        </Suspense>

        {/* Emergency */}
        <section aria-labelledby="emergency-heading" className="mt-20 rounded-3xl border border-emergency/30 bg-emergency-soft p-6 sm:p-10">
          <div className="grid gap-8 md:grid-cols-[1.3fr_1fr] md:items-center">
            <div>
              <h2 id="emergency-heading" className="flex items-center gap-3 text-3xl">
                <TriangleAlert className="h-7 w-7 text-emergency" aria-hidden="true" />
                Is it an emergency?
              </h2>
              <p className="mt-3 max-w-prose text-foreground/85">
                Trouble breathing, collapse, seizures, pale gums, heavy bleeding, a swollen belly, or something your pet
                should not have eaten: call your vet or the nearest emergency clinic now. Don&apos;t wait to see if it passes.
              </p>
              <Link href="/resources/emergency-signs" className="mt-4 inline-flex min-h-11 items-center gap-1.5 font-medium text-emergency underline-offset-4 hover:underline">
                See the full list of emergency signs
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="rounded-2xl bg-surface p-5">
              <p className="font-medium">Suspected poisoning (US and Canada, 24/7)</p>
              <ul className="mt-2 space-y-1 text-sm">
                {POISON_LINES.map((l) => (
                  <li key={l.tel}>
                    <a href={`tel:${l.tel}`} className="flex min-h-11 items-center gap-2 rounded-xl px-2 py-1.5 font-medium hover:bg-emergency-soft">
                      <Phone className="h-4 w-4 text-emergency" aria-hidden="true" />
                      <span className="flex-1">{l.name}</span>
                      <span>{l.phone}</span>
                    </a>
                  </li>
                ))}
              </ul>
              <p className="mt-2 text-xs text-muted">A consultation fee may apply. Outside North America, call your local vet or emergency clinic.</p>
            </div>
          </div>
        </section>

        {/* How we work */}
        <section aria-labelledby="trust-heading" className="mt-20 rounded-3xl bg-mist p-6 sm:p-10">
          <h2 id="trust-heading" className="text-3xl sm:text-4xl">How we keep guides trustworthy</h2>
          <div className="mt-8 grid gap-8 md:grid-cols-3">
            {[
              { icon: ClipboardCheck, title: "Primary sources", text: "Claims are checked against veterinary association guidelines, university veterinary centers and published research, and linked at the end of each article." },
              { icon: Sparkles, title: "Honest about how it is made", text: "Drafts use AI assistance and are edited and fact-checked by a person. We say so in our editorial policy." },
              { icon: ShieldCheck, title: "Vet review, clearly labeled", text: "A named veterinary reviewer is shown only when a licensed veterinarian has reviewed that article. No reviewer, no badge." },
            ].map(({ icon: Icon, title, text }) => (
              <div key={title}>
                <Icon className="h-6 w-6 text-accent" strokeWidth={1.5} aria-hidden="true" />
                <h3 className="mt-3 font-display text-2xl">{title}</h3>
                <p className="mt-1 leading-relaxed text-muted">{text}</p>
              </div>
            ))}
          </div>
          <Link href="/editorial-policy" className="mt-8 inline-flex min-h-11 items-center gap-1.5 font-medium text-accent underline-offset-4 hover:underline">
            Read the editorial policy <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </section>

        {/* FAQ */}
        <section aria-labelledby="faq-heading" className="mt-20">
          <h2 id="faq-heading" className="text-3xl sm:text-4xl">Frequently asked questions</h2>
          <div className="mt-8 max-w-3xl">
            <Faq items={FAQ} />
          </div>
        </section>

        {/* Newsletter */}
        <section aria-labelledby="news-heading" className="mt-20 grid items-center gap-6 rounded-3xl bg-rose p-8 sm:p-12 md:grid-cols-2">
          <div>
            <h2 id="news-heading" className="text-3xl sm:text-4xl">New guides, straight to your inbox</h2>
            <p className="mt-3 text-muted">A short email when we publish something worth reading. No spam, unsubscribe any time.</p>
          </div>
          <NewsletterForm source="home" />
        </section>

        {/* Reader questions and RSS */}
        <section className="mt-20 rounded-3xl bg-peach p-8 sm:p-12">
          <h2 className="max-w-xl text-3xl sm:text-4xl">Is there a question we haven&apos;t answered yet?</h2>
          <p className="mt-3 max-w-xl text-muted">Tell us what you want to know about your dog or cat. Reader questions decide what we write next.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/contact" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-accent px-6 font-medium text-on-accent hover:brightness-110">
              Suggest a topic
            </Link>
            <a href="/feed.xml" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line bg-surface px-6 font-medium hover:border-accent">
              Follow with RSS
            </a>
          </div>
        </section>
      </div>
    </main>
  );
}

async function HomeContent() {
  const hubs = <Hubs />;
  if (!isSupabaseConfigured()) {
    return (
      <>
        <SetupNotice />
        {hubs}
      </>
    );
  }

  const posts = await getPublishedPosts();
  const withPosts = new Set(posts.map((p) => p.categories?.slug).filter(Boolean));
  const [featured, ...rest] = posts;

  return (
    <>
      {featured ? (
        <section id="latest" aria-labelledby="latest-heading" className="mt-20 scroll-mt-20">
          <h2 id="latest-heading" className="text-3xl sm:text-4xl">Latest guides</h2>
          <article className="group relative mt-8 grid gap-8 md:grid-cols-[1.1fr_1fr] md:items-center">
            <div className="aspect-[16/10] overflow-hidden rounded-2xl bg-accent-soft">
              {featured.cover_image_url ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={featured.cover_image_url} alt="" className="h-full w-full object-cover" />
              ) : (
                <CoverArt seed={featured.slug} />
              )}
            </div>
            <div>
              {featured.categories && (
                <Link href={`/category/${featured.categories.slug}`} className="relative z-10 rounded-full bg-accent-soft px-3 py-1 text-sm font-medium text-accent">
                  {featured.categories.name}
                </Link>
              )}
              <h3 className="mt-4 text-[clamp(1.875rem,3.5vw,2.75rem)] font-medium leading-[1.12]">
                <Link href={`/blog/${featured.slug}`} className="after:absolute after:inset-0 group-hover:underline decoration-1 underline-offset-4">
                  {featured.title}
                </Link>
              </h3>
              {featured.excerpt && <p className="mt-4 text-lg leading-relaxed text-muted">{featured.excerpt}</p>}
              {featured.published_at && (
                <time dateTime={featured.published_at} className="mt-4 block text-sm text-muted">
                  {formatDate(featured.published_at)}
                </time>
              )}
            </div>
          </article>

          {rest.length > 0 && (
            <ul className="mt-10 divide-y divide-line border-y border-line">
              {rest.map((post) => (
                <li key={post.id} className="group relative grid gap-4 py-6 sm:grid-cols-[11rem_1fr] sm:items-center">
                  <div className="aspect-[16/10] overflow-hidden rounded-xl bg-accent-soft">
                    {post.cover_image_url ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={post.cover_image_url} alt="" loading="lazy" className="h-full w-full object-cover" />
                    ) : (
                      <CoverArt seed={post.slug} />
                    )}
                  </div>
                  <div>
                    {post.categories && <p className="text-sm text-accent">{post.categories.name}</p>}
                    <h3 className="mt-1 font-display text-2xl font-medium leading-snug">
                      <Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0 group-hover:underline decoration-1 underline-offset-4">
                        {post.title}
                      </Link>
                    </h3>
                    {post.excerpt && <p className="mt-1 line-clamp-2 text-muted">{post.excerpt}</p>}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      ) : (
        <p className="mt-20 text-muted">New guides are on the way. Check back soon.</p>
      )}

      {hubs}

      <section aria-labelledby="topics-heading" className="mt-20">
        <h2 id="topics-heading" className="text-3xl sm:text-4xl">Browse by topic</h2>
        <ul className="mt-8 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
          {TOPICS.map(({ slug, label, icon: Icon, blurb }) => {
            const live = withPosts.has(slug);
            const inner = (
              <>
                <Icon className={`mt-1 h-5 w-5 shrink-0 ${live ? "text-accent" : "text-muted"}`} strokeWidth={1.5} aria-hidden="true" />
                <span className="min-w-0">
                  <span className={`block font-display text-xl ${live ? "group-hover:underline decoration-1 underline-offset-4" : "text-muted"}`}>{label}</span>
                  <span className="block text-sm text-muted">{live ? blurb : "Guides coming soon"}</span>
                </span>
              </>
            );
            return (
              <li key={slug} className="border-t border-line">
                {live ? (
                  <Link href={`/category/${slug}`} className="group flex min-h-11 gap-3 py-4">
                    {inner}
                  </Link>
                ) : (
                  <div className="flex gap-3 py-4">{inner}</div>
                )}
              </li>
            );
          })}
        </ul>
      </section>
    </>
  );
}

/* Bento grid: one tile per job. Mascots live in the two pet tiles only. */
function Hubs() {
  return (
    <section aria-label="Start here" className="mt-20 grid gap-4 md:grid-cols-6">
      <Link href="/dogs" className="group relative min-h-64 overflow-hidden rounded-3xl bg-honey p-7 md:col-span-3">
        <h2 className="text-3xl">Dogs</h2>
        <p className="mt-2 max-w-[16rem] text-foreground/85">Vaccines, parasites, training and the foods dogs must not eat.</p>
        <span className="relative mt-5 inline-flex min-h-11 items-center gap-1.5 rounded-full bg-surface px-5 font-semibold text-foreground">
          Dog health guides <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </span>
        <Biscuit pose="idle" className="absolute -bottom-3 -right-2 w-40 sm:w-48" />
      </Link>
      <Link href="/cats" className="group relative min-h-64 overflow-hidden rounded-3xl bg-sky p-7 md:col-span-3">
        <h2 className="text-3xl">Cats</h2>
        <p className="mt-2 max-w-[16rem] text-foreground/85">Dental care, litter habits, senior comfort and plants toxic to cats.</p>
        <span className="relative mt-5 inline-flex min-h-11 items-center gap-1.5 rounded-full bg-surface px-5 font-semibold text-foreground">
          Cat health guides <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </span>
        <Miso pose="idle" className="absolute -bottom-3 -right-2 w-40 sm:w-48" />
      </Link>
      <Link href="/resources/toxic-foods" className="rounded-3xl bg-mint p-7 md:col-span-4">
        <Bone className="h-6 w-6 text-accent" strokeWidth={1.75} aria-hidden="true" />
        <h2 className="mt-4 text-2xl">Toxic foods and plants checker</h2>
        <p className="mt-2 max-w-md text-muted">Search any food, plant or medicine and see the signs to watch for and what to do next.</p>
      </Link>
      <Link href="/resources/emergency-signs" className="rounded-3xl border border-emergency/30 bg-emergency-soft p-7 md:col-span-2">
        <Stethoscope className="h-6 w-6 text-emergency" strokeWidth={1.75} aria-hidden="true" />
        <h2 className="mt-4 text-2xl">Emergency signs</h2>
        <p className="mt-2 text-foreground/85">Symptoms that need a vet right away.</p>
      </Link>
    </section>
  );
}
