// Home page for the pet health site. Posts come from cached queries
// (src/lib/posts.ts), so the page is prerendered; Suspense is a safety net.
import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  Baby,
  Bone,
  Brain,
  Bug,
  Check,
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

// Pastel tint per topic card (always ink text). No red tints: red means danger.
const TINTS = ["bg-sky", "bg-peach", "bg-honey", "bg-mint", "bg-teal", "bg-rose", "bg-lime", "bg-peach", "bg-sky"];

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
        <div className="relative mx-auto w-full max-w-6xl px-4 pb-16 pt-14 text-center md:pt-20">
          <div className="hero-in">
            <h1 className="mx-auto max-w-4xl text-[clamp(2.5rem,6vw,4.5rem)] leading-[1.02]">
              Clear answers for{" "}
              <em className="serif underline decoration-amber decoration-[3px] underline-offset-[10px]">a healthier pet.</em>
            </h1>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-muted">
              Guides on vaccines, food, dental care and behavior for dog and cat owners, with sources you can check.
              Know what&apos;s normal and when to call the vet.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link href="/dogs" className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-accent px-6 font-semibold text-on-accent hover:opacity-90">
                Dog guides <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href="/cats" className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-edge bg-surface px-6 font-semibold hover:bg-sunken">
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
              <Link href="/resources/emergency-signs" className="mt-4 inline-flex min-h-11 items-center gap-1.5 font-semibold text-emergency underline-offset-4 hover:underline">
                See the full list of emergency signs
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="rounded-2xl bg-surface p-5">
              <p className="font-semibold">Suspected poisoning (US and Canada, 24/7)</p>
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
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-forest">Trust and limits</p>
          <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
            <h2 id="trust-heading" className="max-w-2xl text-[clamp(2rem,4.5vw,3.25rem)] leading-[1.05]">
              Independent by design. <em className="serif">Honest about limits.</em>
            </h2>
            <Link href="/editorial-policy" className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-accent px-5 font-semibold text-on-accent hover:opacity-90">
              Read the editorial policy <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {[
              { icon: ClipboardCheck, tint: "bg-mint", title: "Primary sources", text: "Claims are checked against veterinary association guidelines, university veterinary centers and published research, and linked at the end of each article." },
              { icon: Sparkles, tint: "bg-honey", title: "Honest about how it is made", text: "Drafts use AI assistance and are edited and fact-checked by a person. We say so in our editorial policy." },
              { icon: ShieldCheck, tint: "bg-sky", title: "Vet review, clearly labeled", text: "A named veterinary reviewer is shown only when a licensed veterinarian has reviewed that article. No reviewer, no badge." },
            ].map(({ icon: Icon, tint, title, text }) => (
              <div key={title} className="rounded-2xl border border-line bg-surface p-6">
                <span className={`grid h-11 w-11 place-items-center rounded-xl ${tint}`}>
                  <Icon className="h-5 w-5 text-forest" strokeWidth={1.75} aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-xl">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section aria-labelledby="faq-heading" className="mt-20 grid gap-10 md:grid-cols-[1fr_1.5fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-forest">Good questions</p>
            <h2 id="faq-heading" className="mt-3 text-[clamp(2rem,4.5vw,3.25rem)] leading-[1.05]">
              Frequently asked <em className="serif">questions.</em>
            </h2>
            <p className="mt-4 text-muted">Everything to know before you trust a guide.</p>
            <p className="mt-6 text-sm">
              Still have questions?{" "}
              <Link href="/contact" className="font-semibold underline underline-offset-4">Contact us</Link>
            </p>
          </div>
          <Faq items={FAQ} />
        </section>
      </div>

      {/* Newsletter: deep forest band */}
      <section aria-labelledby="news-heading" className="mt-20 bg-forest text-on-forest">
        <div className="mx-auto grid w-full max-w-6xl items-center gap-8 px-4 py-14 md:grid-cols-2 md:py-16">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-amber">Newsletter</p>
            <h2 id="news-heading" className="mt-3 text-[clamp(2rem,4.5vw,3.25rem)] leading-[1.05]">
              New guides, <em className="serif">straight to your inbox.</em>
            </h2>
            <ul className="mt-6 space-y-3">
              {["A short email when we publish something worth reading", "Written with sources, labeled when AI helped", "No spam. Unsubscribe any time"].map((t) => (
                <li key={t} className="flex items-center gap-3">
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-amber text-[#10201a]">
                    <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden="true" />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl bg-surface p-6 text-foreground sm:p-8">
            <NewsletterForm source="home" />
          </div>
        </div>
      </section>

      {/* Reader questions: honey band with Biscuit */}
      <section className="bg-honey text-[#10201a]">
        <div className="mx-auto grid w-full max-w-6xl items-center gap-8 px-4 py-14 md:grid-cols-[auto_1fr] md:gap-16">
          <div className="relative mx-auto w-48 pt-14 md:mx-0">
            <p className="serif absolute left-0 top-0 whitespace-nowrap rounded-2xl border border-[#10201a]/15 bg-white px-4 py-2 text-lg">What&apos;s your question?</p>
            <Biscuit pose="wave" className="w-44" />
          </div>
          <div className="text-center md:text-left">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1b4a35]">Ask us</p>
            <h2 className="mt-2 text-[clamp(2rem,4.5vw,3.25rem)] leading-[1.05]">Question not here?</h2>
            <p className="mt-3 max-w-xl text-[#10201a]/85">
              Tell us about your dog or cat and what you&apos;re weighing up. Reader questions decide what we write next.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3 md:justify-start">
              <Link href="/contact" className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-[#111a16] px-6 font-semibold text-white hover:opacity-90">
                Suggest a topic <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a href="/feed.xml" className="inline-flex min-h-12 items-center rounded-xl border border-[#10201a]/20 bg-white px-6 font-semibold hover:bg-white/80">
                Follow with RSS
              </a>
            </div>
          </div>
        </div>
      </section>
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
  const [featured, ...rest] = posts;
  const bySlug = new Map<string, typeof posts>();
  for (const p of posts) {
    const slug = p.categories?.slug;
    if (slug) bySlug.set(slug, [...(bySlug.get(slug) ?? []), p]);
  }

  return (
    <>
      {hubs}

      {featured ? (
        <section id="latest" aria-labelledby="latest-heading" className="mt-20 scroll-mt-20">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-forest">Newest first</p>
          <h2 id="latest-heading" className="mt-3 text-[clamp(2rem,4.5vw,3.25rem)] leading-[1.05]">
            Just added, <em className="serif">step by step.</em>
          </h2>
          <article className="group relative mt-8 grid gap-8 rounded-3xl border border-line bg-surface p-4 sm:p-5 md:grid-cols-[1.1fr_1fr] md:items-center">
            <div className="aspect-[16/10] overflow-hidden rounded-2xl bg-mist">
              {featured.cover_image_url ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={featured.cover_image_url} alt="" className="h-full w-full object-cover" />
              ) : (
                <CoverArt seed={featured.slug} />
              )}
            </div>
            <div className="md:pr-6">
              <div className="flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-honey px-3 py-1 text-xs font-semibold uppercase tracking-wide text-[#10201a]">
                  <span className="h-1.5 w-1.5 rounded-full bg-amber" aria-hidden="true" /> Latest guide
                </span>
                {featured.categories && (
                  <Link href={`/category/${featured.categories.slug}`} className="relative z-10 rounded-full bg-mint px-3 py-1 text-sm font-medium text-[#10201a] hover:brightness-95">
                    {featured.categories.name}
                  </Link>
                )}
              </div>
              <h3 className="mt-4 text-[clamp(1.75rem,3.2vw,2.5rem)] leading-[1.12]">
                <Link href={`/blog/${featured.slug}`} className="after:absolute after:inset-0 after:rounded-3xl">
                  {featured.title}
                </Link>
              </h3>
              {featured.excerpt && <p className="mt-3 text-lg leading-relaxed text-muted">{featured.excerpt}</p>}
              <div className="mt-6 flex items-center justify-between gap-4 border-t border-line pt-5">
                {featured.published_at && (
                  <time dateTime={featured.published_at} className="text-sm text-muted">
                    {formatDate(featured.published_at)}
                  </time>
                )}
                <span className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-accent px-5 font-semibold text-on-accent group-hover:opacity-90">
                  Read the guide <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
            </div>
          </article>

          {rest.length > 0 && (
            <ul className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {rest.map((post) => (
                <li key={post.id} className="group relative flex flex-col overflow-hidden rounded-3xl border border-line bg-surface">
                  <div className="aspect-[16/10] overflow-hidden bg-mist">
                    {post.cover_image_url ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={post.cover_image_url} alt="" loading="lazy" className="h-full w-full object-cover" />
                    ) : (
                      <CoverArt seed={post.slug} />
                    )}
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    {post.categories && <p className="w-fit rounded-full bg-mint px-3 py-1 text-xs font-semibold text-[#10201a]">{post.categories.name}</p>}
                    <h3 className="mt-3 text-xl leading-snug">
                      <Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0">
                        {post.title}
                      </Link>
                    </h3>
                    {post.excerpt && <p className="mt-2 line-clamp-2 text-sm text-muted">{post.excerpt}</p>}
                    <div className="mt-auto flex items-center justify-between border-t border-line pt-4 text-sm text-muted">
                      {post.published_at ? <time dateTime={post.published_at}>{formatDate(post.published_at)}</time> : <span />}
                      <span className="grid h-9 w-9 place-items-center rounded-full border border-edge text-foreground">
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      ) : (
        <p className="mt-20 text-muted">New guides are on the way. Check back soon.</p>
      )}

      <section aria-labelledby="topics-heading" className="mt-20">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-forest">Topics</p>
        <h2 id="topics-heading" className="mt-3 text-[clamp(2rem,4.5vw,3.25rem)] leading-[1.05]">
          Browse by topic, <em className="serif">find your answer.</em>
        </h2>
        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {TOPICS.map(({ slug, label, icon: Icon, blurb }, i) => {
            const list = bySlug.get(slug) ?? [];
            const live = list.length > 0;
            const newest = list[0];
            const card = (
              <>
                <div className={`relative flex min-h-44 flex-col justify-between overflow-hidden p-5 text-[#10201a] ${TINTS[i % TINTS.length]}`}>
                  <Icon className="absolute -bottom-4 -right-3 h-32 w-32 text-foreground/10" strokeWidth={1.25} aria-hidden="true" />
                  <div className="relative flex items-start justify-between">
                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-white">
                      <Icon className="h-5 w-5 text-forest" strokeWidth={1.75} aria-hidden="true" />
                    </span>
                    <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold">
                      {live ? `${list.length} ${list.length === 1 ? "guide" : "guides"}` : "Coming soon"}
                    </span>
                  </div>
                  <h3 className="relative mt-6 text-2xl leading-tight">{label}</h3>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <p className="text-muted">{blurb}</p>
                  {newest && (
                    <div className="mt-4 rounded-2xl bg-sunken p-4">
                      <p className="text-xs font-semibold uppercase tracking-wide text-forest">Newest guide</p>
                      <p className="mt-1 line-clamp-2 font-semibold leading-snug">{newest.title}</p>
                    </div>
                  )}
                  <div className="mt-auto flex items-center justify-between border-t border-line pt-4 font-semibold">
                    <span className={`mt-4 ${live ? "" : "text-muted"}`}>{live ? `Explore ${list.length} ${list.length === 1 ? "guide" : "guides"}` : "Guides on the way"}</span>
                    {live && (
                      <span className="mt-4 grid h-9 w-9 place-items-center rounded-full border border-edge">
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </span>
                    )}
                  </div>
                </div>
              </>
            );
            return (
              <li key={slug}>
                {live ? (
                  <Link href={`/category/${slug}`} className="flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-surface hover:border-foreground">
                    {card}
                  </Link>
                ) : (
                  <div className="flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-surface">{card}</div>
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
    <section aria-label="Start here" className="mt-16 grid gap-4 md:grid-cols-6">
      <Link href="/dogs" className="group relative min-h-64 overflow-hidden rounded-3xl bg-honey p-7 text-[#10201a] md:col-span-3">
        <h2 className="text-3xl">Dogs</h2>
        <p className="mt-2 max-w-[16rem]">Vaccines, parasites, training and the foods dogs must not eat.</p>
        <span className="relative mt-5 inline-flex min-h-11 items-center gap-1.5 rounded-xl bg-white px-5 font-semibold">
          Dog health guides <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </span>
        <Biscuit pose="idle" className="absolute -bottom-3 -right-2 w-40 sm:w-48" />
      </Link>
      <Link href="/cats" className="group relative min-h-64 overflow-hidden rounded-3xl bg-sky p-7 text-[#10201a] md:col-span-3">
        <h2 className="text-3xl">Cats</h2>
        <p className="mt-2 max-w-[16rem]">Dental care, litter habits, senior comfort and plants toxic to cats.</p>
        <span className="relative mt-5 inline-flex min-h-11 items-center gap-1.5 rounded-xl bg-white px-5 font-semibold">
          Cat health guides <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </span>
        <Miso pose="idle" className="absolute -bottom-3 -right-2 w-40 sm:w-48" />
      </Link>
      <Link href="/resources/toxic-foods" className="rounded-3xl bg-mint p-7 text-[#10201a] md:col-span-4">
        <span className="grid h-11 w-11 place-items-center rounded-xl bg-white">
          <Bone className="h-5 w-5 text-forest" strokeWidth={1.75} aria-hidden="true" />
        </span>
        <h2 className="mt-4 text-2xl">Toxic foods and plants checker</h2>
        <p className="mt-2 max-w-md">Search any food, plant or medicine and see the signs to watch for and what to do next.</p>
      </Link>
      <Link href="/resources/emergency-signs" className="rounded-3xl border border-emergency/30 bg-emergency-soft p-7 md:col-span-2">
        <span className="grid h-11 w-11 place-items-center rounded-xl bg-white">
          <Stethoscope className="h-5 w-5 text-emergency" strokeWidth={1.75} aria-hidden="true" />
        </span>
        <h2 className="mt-4 text-2xl">Emergency signs</h2>
        <p className="mt-2 text-foreground/85">Symptoms that need a vet right away.</p>
      </Link>
    </section>
  );
}
