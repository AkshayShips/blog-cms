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
import { CoverArt } from "@/components/CoverArt";
import { Faq, type FaqItem } from "@/components/Faq";
import { HeroSwitcher } from "@/components/HeroSwitcher";
import { PostCard } from "@/components/PostCard";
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
      <section className="relative overflow-hidden border-b border-line bg-gradient-to-b from-accent-soft via-background to-background">
        <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-teal/15 blur-3xl" />
        <div className="relative mx-auto grid w-full max-w-6xl items-center gap-10 px-4 py-14 md:grid-cols-[1.15fr_1fr] md:py-20">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 text-sm font-medium text-foreground/75">
              <ShieldCheck className="h-4 w-4 text-teal" aria-hidden="true" />
              Source-backed guides for dogs and cats
            </p>
            <h1 className="mt-5 text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
              Know what&apos;s normal. Know when to call the vet.
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-foreground/70">
              Clear answers on vaccines, food, dental care, parasites and behavior, written for worried and curious pet
              owners and based on veterinary guidelines.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="#latest" className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-accent/25 hover:brightness-110">
                Read the latest guides
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href="/resources/emergency-signs" className="inline-flex items-center gap-2 rounded-xl border border-line bg-surface px-5 py-3 text-sm font-semibold hover:border-coral hover:text-coral">
                <TriangleAlert className="h-4 w-4" aria-hidden="true" />
                Emergency signs
              </Link>
            </div>
          </div>
          <HeroSwitcher />
        </div>
      </section>

      {/* Sources strip */}
      <section aria-label="Sources" className="border-b border-line bg-surface">
        <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-center gap-x-8 gap-y-2 px-4 py-5 text-sm text-foreground/60">
          <span className="font-medium text-foreground/80">Our guides cite guidance from</span>
          <span>AAHA</span>
          <span>AVMA</span>
          <span>Cornell Feline Health Center</span>
          <span>Merck Veterinary Manual</span>
          <span>CAPC</span>
        </div>
      </section>

      <div className="mx-auto w-full max-w-6xl px-4">
        {/* Emergency */}
        <section aria-labelledby="emergency-heading" className="mt-12 overflow-hidden rounded-3xl border border-coral/30 bg-coral-soft p-6 sm:p-8">
          <div className="grid gap-6 md:grid-cols-[1.3fr_1fr] md:items-center">
            <div>
              <h2 id="emergency-heading" className="flex items-center gap-2 text-2xl font-extrabold tracking-tight">
                <TriangleAlert className="h-6 w-6 text-coral" aria-hidden="true" />
                Is it an emergency?
              </h2>
              <p className="mt-2 max-w-prose text-foreground/80">
                Trouble breathing, collapse, seizures, pale gums, heavy bleeding, a swollen belly, or something your pet
                should not have eaten: call your vet or the nearest emergency clinic now. Don&apos;t wait to see if it passes.
              </p>
              <Link href="/resources/emergency-signs" className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-coral hover:underline">
                See the full list of emergency signs
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="rounded-2xl bg-surface p-4">
              <p className="text-sm font-semibold">Suspected poisoning (US and Canada, 24/7)</p>
              <ul className="mt-2 space-y-2 text-sm">
                {POISON_LINES.map((l) => (
                  <li key={l.tel}>
                    <a href={`tel:${l.tel}`} className="flex items-center gap-2 rounded-lg px-2 py-1.5 font-medium hover:bg-coral-soft">
                      <Phone className="h-4 w-4 text-coral" aria-hidden="true" />
                      <span className="flex-1">{l.name}</span>
                      <span className="font-semibold">{l.phone}</span>
                    </a>
                  </li>
                ))}
              </ul>
              <p className="mt-2 text-xs text-foreground/55">A consultation fee may apply. Outside North America, call your local vet or emergency clinic.</p>
            </div>
          </div>
        </section>

        <Suspense fallback={<p className="py-16 text-foreground/50">Loading guides…</p>}>
          <HomeContent />
        </Suspense>

        {/* Resources */}
        <section aria-labelledby="tools-heading" className="mt-16">
          <h2 id="tools-heading" className="text-2xl font-extrabold tracking-tight sm:text-3xl">Free quick-reference tools</h2>
          <p className="mt-2 max-w-2xl text-foreground/70">Fast checks you can use in the moment. Always confirm with your vet.</p>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <Link href="/resources/toxic-foods" className="group rounded-2xl border border-line bg-surface p-6 transition-shadow hover:shadow-lg hover:shadow-accent/10">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-soft text-accent"><Bone className="h-5 w-5" aria-hidden="true" /></span>
              <h3 className="mt-4 text-xl font-bold">Toxic foods and plants checker</h3>
              <p className="mt-1 text-foreground/70">Search foods, plants and medicines that can harm dogs or cats, with signs to watch for and what to do.</p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-accent">Open the checker <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" /></span>
            </Link>
            <Link href="/resources/emergency-signs" className="group rounded-2xl border border-line bg-surface p-6 transition-shadow hover:shadow-lg hover:shadow-coral/10">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-coral-soft text-coral"><Stethoscope className="h-5 w-5" aria-hidden="true" /></span>
              <h3 className="mt-4 text-xl font-bold">Emergency signs guide</h3>
              <p className="mt-1 text-foreground/70">A clear list of symptoms that need a vet right away, and what to do on the way.</p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-coral">Read the guide <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" /></span>
            </Link>
          </div>
        </section>

        {/* How we work */}
        <section aria-labelledby="trust-heading" className="mt-16 rounded-3xl border border-line bg-surface p-6 sm:p-10">
          <h2 id="trust-heading" className="text-2xl font-extrabold tracking-tight sm:text-3xl">How we keep guides trustworthy</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {[
              { icon: ClipboardCheck, title: "Primary sources", text: "Claims are checked against veterinary association guidelines, university veterinary centers and published research, and linked at the end of each article." },
              { icon: Sparkles, title: "Honest about how it is made", text: "Drafts use AI assistance and are edited and fact-checked by a person. We say so in our editorial policy." },
              { icon: Stethoscope, title: "Vet review, clearly labeled", text: "A named veterinary reviewer is shown only when a licensed veterinarian has reviewed that article. No reviewer, no badge." },
            ].map(({ icon: Icon, title, text }) => (
              <div key={title}>
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-soft text-teal"><Icon className="h-5 w-5" aria-hidden="true" /></span>
                <h3 className="mt-3 font-bold">{title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-foreground/70">{text}</p>
              </div>
            ))}
          </div>
          <Link href="/editorial-policy" className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline">
            Read the editorial policy <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </section>

        {/* FAQ */}
        <section aria-labelledby="faq-heading" className="mt-16">
          <h2 id="faq-heading" className="text-2xl font-extrabold tracking-tight sm:text-3xl">Frequently asked questions</h2>
          <div className="mt-6 max-w-3xl">
            <Faq items={FAQ} />
          </div>
        </section>

        {/* CTA */}
        <section className="mt-16 rounded-3xl bg-gradient-to-br from-accent to-violet-600 p-8 text-white sm:p-12">
          <h2 className="max-w-xl text-2xl font-extrabold tracking-tight sm:text-3xl">Is there a question we haven&apos;t answered yet?</h2>
          <p className="mt-2 max-w-xl text-white/85">Tell us what you want to know about your dog or cat. Reader questions decide what we write next.</p>
          <Link href="/contact" className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-accent hover:bg-white/90">
            Suggest a topic <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </section>
      </div>
    </main>
  );
}

async function HomeContent() {
  if (!isSupabaseConfigured()) return <SetupNotice />;

  const posts = await getPublishedPosts();
  const withPosts = new Set(posts.map((p) => p.categories?.slug).filter(Boolean));

  const [featured, ...rest] = posts;

  return (
    <>
      <section aria-labelledby="topics-heading" className="mt-16">
        <h2 id="topics-heading" className="text-2xl font-extrabold tracking-tight sm:text-3xl">Browse by topic</h2>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {TOPICS.map(({ slug, label, icon: Icon, blurb }) => {
            const live = withPosts.has(slug);
            const inner = (
              <>
                <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${live ? "bg-accent-soft text-accent" : "bg-foreground/5 text-foreground/40"}`}>
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block font-semibold">{label}</span>
                  <span className="block text-sm text-foreground/60">{live ? blurb : "Guides coming soon"}</span>
                </span>
              </>
            );
            return live ? (
              <Link key={slug} href={`/category/${slug}`} className="flex items-center gap-4 rounded-2xl border border-line bg-surface p-4 transition-colors hover:border-accent hover:bg-accent-soft">
                {inner}
              </Link>
            ) : (
              <div key={slug} className="flex items-center gap-4 rounded-2xl border border-dashed border-line bg-surface/60 p-4">
                {inner}
              </div>
            );
          })}
        </div>
      </section>

      {featured && (
        <section id="latest" aria-labelledby="latest-heading" className="mt-16 scroll-mt-20">
          <h2 id="latest-heading" className="text-2xl font-extrabold tracking-tight sm:text-3xl">Latest guides</h2>
          <article className="group relative mt-6 grid overflow-hidden rounded-3xl border border-line bg-surface md:grid-cols-2">
            <div className="aspect-[16/10] bg-accent-soft md:aspect-auto md:min-h-72">
              {featured.cover_image_url ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={featured.cover_image_url} alt="" className="h-full w-full object-cover" />
              ) : (
                <CoverArt seed={featured.slug} />
              )}
            </div>
            <div className="flex flex-col justify-center p-6 sm:p-10">
              {featured.categories && (
                <Link href={`/category/${featured.categories.slug}`} className="relative z-10 w-fit rounded-full bg-accent-soft px-2.5 py-0.5 text-xs font-semibold text-accent">
                  {featured.categories.name}
                </Link>
              )}
              <h3 className="mt-3 text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl">
                <Link href={`/blog/${featured.slug}`} className="after:absolute after:inset-0">
                  {featured.title}
                </Link>
              </h3>
              {featured.excerpt && <p className="mt-3 leading-relaxed text-foreground/70">{featured.excerpt}</p>}
              {featured.published_at && (
                <time dateTime={featured.published_at} className="mt-4 text-sm text-foreground/50">
                  {formatDate(featured.published_at)}
                </time>
              )}
            </div>
          </article>

          {rest.length > 0 && (
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {rest.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          )}
        </section>
      )}

      {!featured && (
        <p className="mt-16 text-foreground/60">New guides are on the way. Check back soon.</p>
      )}
    </>
  );
}
