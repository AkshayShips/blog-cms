// Home page for the pet health site. Posts come from cached queries
// (src/lib/posts.ts), so the page is prerendered; Suspense is a safety net.
import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  Activity,
  ArrowRight,
  Search,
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
      <section className="border-b border-line">
        <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-4 py-14 md:grid-cols-[1.1fr_1fr] md:py-24">
          <div className="hero-in">
            <h1 className="text-[clamp(2.5rem,6vw,4.25rem)] font-medium leading-[1.05]">
              Know what&apos;s normal. Know when to call the vet.
            </h1>
            <p className="mt-6 max-w-xl text-xl leading-relaxed text-muted">
              Clear answers on vaccines, food, dental care, parasites and behavior for dog and cat owners, based on
              veterinary guidelines.
            </p>
            <Link
              href="/resources/toxic-foods"
              className="mt-8 flex min-h-14 max-w-lg items-center gap-3 rounded-full border border-line bg-surface px-5 text-muted hover:border-accent"
            >
              <Search className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span className="flex-1">Is chocolate safe for my dog?</span>
              <span className="rounded-full bg-accent px-4 py-1.5 text-sm font-medium text-on-accent">Check</span>
            </Link>
            <p className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[0.95rem]">
              <Link href="/dogs" className="inline-flex min-h-11 items-center gap-1.5 text-accent underline-offset-4 hover:underline">
                Dog health guides <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href="/cats" className="inline-flex min-h-11 items-center gap-1.5 text-accent underline-offset-4 hover:underline">
                Cat health guides <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </p>
          </div>
          <HeroArt />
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
              <h2 id="emergency-heading" className="flex items-center gap-3 text-3xl font-medium">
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
                    <a href={`tel:${l.tel}`} className="flex min-h-11 items-center gap-2 rounded-lg px-2 py-1.5 font-medium hover:bg-emergency-soft">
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

        {/* Resources */}
        <section aria-labelledby="tools-heading" className="mt-20">
          <h2 id="tools-heading" className="text-3xl font-medium sm:text-4xl">Free quick-reference tools</h2>
          <p className="mt-2 max-w-2xl text-muted">Fast checks you can use in the moment. Always confirm with your vet.</p>
          <div className="mt-8 grid gap-x-10 gap-y-2 md:grid-cols-2">
            <Link href="/resources/toxic-foods" className="group border-t border-line py-6">
              <Bone className="h-6 w-6 text-accent" strokeWidth={1.5} aria-hidden="true" />
              <h3 className="mt-3 font-display text-2xl group-hover:underline decoration-1 underline-offset-4">Toxic foods and plants checker</h3>
              <p className="mt-1 text-muted">Search foods, plants and medicines that can harm dogs or cats, with signs to watch for and what to do.</p>
              <span className="mt-3 inline-flex items-center gap-1.5 font-medium text-accent">Open the checker <ArrowRight className="h-4 w-4" aria-hidden="true" /></span>
            </Link>
            <Link href="/resources/emergency-signs" className="group border-t border-line py-6">
              <Stethoscope className="h-6 w-6 text-emergency" strokeWidth={1.5} aria-hidden="true" />
              <h3 className="mt-3 font-display text-2xl group-hover:underline decoration-1 underline-offset-4">Emergency signs guide</h3>
              <p className="mt-1 text-muted">A clear list of symptoms that need a vet right away, and what to do on the way.</p>
              <span className="mt-3 inline-flex items-center gap-1.5 font-medium text-emergency">Read the guide <ArrowRight className="h-4 w-4" aria-hidden="true" /></span>
            </Link>
          </div>
        </section>

        {/* How we work */}
        <section aria-labelledby="trust-heading" className="mt-20 rounded-3xl bg-sage-soft p-6 sm:p-10">
          <h2 id="trust-heading" className="text-3xl font-medium sm:text-4xl">How we keep guides trustworthy</h2>
          <div className="mt-8 grid gap-8 md:grid-cols-3">
            {[
              { icon: ClipboardCheck, title: "Primary sources", text: "Claims are checked against veterinary association guidelines, university veterinary centers and published research, and linked at the end of each article." },
              { icon: Sparkles, title: "Honest about how it is made", text: "Drafts use AI assistance and are edited and fact-checked by a person. We say so in our editorial policy." },
              { icon: ShieldCheck, title: "Vet review, clearly labeled", text: "A named veterinary reviewer is shown only when a licensed veterinarian has reviewed that article. No reviewer, no badge." },
            ].map(({ icon: Icon, title, text }) => (
              <div key={title}>
                <Icon className="h-6 w-6 text-sage" strokeWidth={1.5} aria-hidden="true" />
                <h3 className="mt-3 font-display text-2xl">{title}</h3>
                <p className="mt-1 leading-relaxed text-foreground/80">{text}</p>
              </div>
            ))}
          </div>
          <Link href="/editorial-policy" className="mt-8 inline-flex min-h-11 items-center gap-1.5 font-medium text-sage underline-offset-4 hover:underline">
            Read the editorial policy <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </section>

        {/* FAQ */}
        <section aria-labelledby="faq-heading" className="mt-20">
          <h2 id="faq-heading" className="text-3xl font-medium sm:text-4xl">Frequently asked questions</h2>
          <div className="mt-8 max-w-3xl">
            <Faq items={FAQ} />
          </div>
        </section>

        {/* Reader questions and RSS */}
        <section className="mt-20 rounded-3xl bg-sunken p-8 sm:p-12">
          <h2 className="max-w-xl text-3xl font-medium sm:text-4xl">Is there a question we haven&apos;t answered yet?</h2>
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

/* Hand-drawn style line art: a dog and a cat in ink, with one clay accent each. */
function HeroArt() {
  return (
    <div className="hero-in rounded-[2rem] bg-sunken p-6 sm:p-10" aria-hidden="true">
      <svg viewBox="0 0 480 420" className="h-auto w-full text-foreground" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M24 400H456" />
        {/* dog */}
        <path d="M80 300C70 350 68 380 68 400M220 300C230 350 232 380 232 400" />
        <ellipse cx="150" cy="238" rx="78" ry="74" />
        <path d="M84 196C52 204 40 266 66 298C84 294 92 258 96 222" />
        <path d="M216 196C248 204 260 266 234 298C216 294 208 258 204 222" />
        <circle cx="122" cy="226" r="4.5" fill="currentColor" stroke="none" />
        <circle cx="178" cy="226" r="4.5" fill="currentColor" stroke="none" />
        <ellipse cx="150" cy="262" rx="32" ry="24" />
        <ellipse cx="150" cy="250" rx="11" ry="8" fill="var(--accent)" stroke="none" />
        <path d="M150 258V272M150 272C142 282 130 282 125 274M150 272C158 282 170 282 175 274" />
        <path d="M150 300V318" stroke="var(--accent)" />
        <circle cx="150" cy="330" r="12" stroke="var(--accent)" />
        {/* cat */}
        <path d="M296 296C288 346 288 380 288 400M412 296C420 346 420 380 420 400" />
        <ellipse cx="354" cy="262" rx="70" ry="60" />
        <path d="M296 226L290 166L336 202M412 226L418 166L372 202" />
        <path d="M328 254Q336 246 344 254M364 254Q372 246 380 254" />
        <path d="M347 272H361L354 281Z" fill="var(--accent)" stroke="var(--accent)" />
        <path d="M354 281V288M354 288C348 294 340 292 337 288M354 288C360 294 368 292 371 288" />
        <path d="M304 276L262 268M304 286L264 290M404 276L446 268M404 286L444 290" />
      </svg>
    </div>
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
          <h2 id="latest-heading" className="text-3xl font-medium sm:text-4xl">Latest guides</h2>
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
        <h2 id="topics-heading" className="text-3xl font-medium sm:text-4xl">Browse by topic</h2>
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

/* Two large soft panels: the main entry points for each pet. */
function Hubs() {
  const panels = [
    { href: "/dogs", name: "Dogs", tint: "bg-accent-soft", ink: "text-accent", items: ["Vaccines and puppy shots", "Fleas, ticks and worms", "Foods dogs must not eat"] },
    { href: "/cats", name: "Cats", tint: "bg-sage-soft", ink: "text-sage", items: ["Dental care and bad breath", "Fleas and parasite control", "Plants and foods toxic to cats"] },
  ];
  return (
    <section aria-label="Choose your pet" className="mt-20 grid gap-5 md:grid-cols-2">
      {panels.map((p) => (
        <Link key={p.href} href={p.href} className={`group rounded-3xl ${p.tint} p-8 sm:p-10`}>
          <h2 className="text-4xl font-medium">{p.name}</h2>
          <ul className="mt-4 space-y-1.5 text-foreground/80">
            {p.items.map((i) => (
              <li key={i}>{i}</li>
            ))}
          </ul>
          <span className={`mt-6 inline-flex items-center gap-1.5 font-medium ${p.ink}`}>
            All {p.name.toLowerCase().slice(0, -1)} health guides <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </span>
        </Link>
      ))}
    </section>
  );
}
