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
  PawPrint,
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
        <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-4 py-12 md:grid-cols-[1.1fr_1fr] md:py-20">
          <div className="hero-in">
            <h1 className="text-[clamp(2.5rem,6vw,4.25rem)] leading-[1.05]">
              Happy, healthy pets start with clear answers.
            </h1>
            <p className="mt-6 max-w-xl text-xl leading-relaxed text-muted">
              Vet-guideline-based guides on vaccines, food, dental care, parasites and behavior for dog and cat owners.
              Know what&apos;s normal, and when to call the vet.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/dogs" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-accent px-7 font-semibold text-on-accent hover:brightness-110">
                Dog guides <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href="/cats" className="inline-flex min-h-12 items-center gap-2 rounded-full border-2 border-accent px-7 font-semibold text-accent hover:bg-accent-soft">
                Cat guides <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <Link
              href="/resources/toxic-foods"
              className="mt-6 flex min-h-14 max-w-lg items-center gap-3 rounded-full border border-line bg-surface px-5 text-muted hover:border-accent"
            >
              <Search className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span className="flex-1">Is chocolate safe for my dog?</span>
              <span className="rounded-full bg-sun px-4 py-1.5 text-sm font-semibold text-[#12332d]">Check</span>
            </Link>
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
        <section aria-labelledby="emergency-heading" className="mt-20 rounded-[2rem] border border-emergency/30 bg-emergency-soft p-6 sm:p-10">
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
          <h2 id="tools-heading" className="text-3xl sm:text-4xl">Free quick-reference tools</h2>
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
        <section aria-labelledby="trust-heading" className="mt-20 rounded-[2rem] bg-sage-soft p-6 sm:p-10">
          <h2 id="trust-heading" className="text-3xl sm:text-4xl">How we keep guides trustworthy</h2>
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
          <h2 id="faq-heading" className="text-3xl sm:text-4xl">Frequently asked questions</h2>
          <div className="mt-8 max-w-3xl">
            <Faq items={FAQ} />
          </div>
        </section>

        {/* Newsletter */}
        <section aria-labelledby="news-heading" className="mt-20 grid items-center gap-6 rounded-[2rem] bg-accent-soft p-8 sm:p-12 md:grid-cols-2">
          <div>
            <h2 id="news-heading" className="text-3xl sm:text-4xl">New guides, straight to your inbox</h2>
            <p className="mt-3 text-muted">A short email when we publish something worth reading. No spam, unsubscribe any time.</p>
          </div>
          <NewsletterForm source="home" />
        </section>

        {/* Reader questions and RSS */}
        <section className="mt-20 rounded-[2rem] bg-sunken p-8 sm:p-12">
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

/* Colour-blocked illustration: a dog on a sun-yellow disc, a cat on a sky-blue tile. */
function HeroArt() {
  return (
    <div className="hero-in relative" aria-hidden="true">
      <div className="absolute -left-3 top-6 h-24 w-24 rounded-full bg-blush-soft" />
      <div className="relative grid grid-cols-2 gap-4">
        <div className="col-span-2 rounded-[2.5rem] bg-sky-soft p-6">
          <svg viewBox="0 0 480 300" className="h-auto w-full text-foreground" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="150" cy="150" r="130" fill="var(--sun)" stroke="none" />
            <path d="M24 280H456" />
            {/* dog */}
            <ellipse cx="150" cy="150" rx="70" ry="66" fill="var(--surface)" />
            <path d="M92 108C62 116 52 176 76 206C92 202 98 170 102 134" fill="var(--surface)" />
            <path d="M208 108C238 116 248 176 224 206C208 202 202 170 198 134" fill="var(--surface)" />
            <circle cx="126" cy="140" r="5" fill="currentColor" stroke="none" />
            <circle cx="174" cy="140" r="5" fill="currentColor" stroke="none" />
            <ellipse cx="150" cy="172" rx="28" ry="21" fill="var(--surface)" />
            <ellipse cx="150" cy="162" rx="10" ry="7" fill="currentColor" stroke="none" />
            <path d="M150 168V180M150 180C143 189 133 189 128 182M150 180C157 189 167 189 172 182" />
            <path d="M150 214V228" stroke="var(--accent)" />
            <circle cx="150" cy="240" r="11" stroke="var(--accent)" fill="var(--sun-soft)" />
            {/* cat */}
            <ellipse cx="354" cy="190" rx="68" ry="58" fill="var(--surface)" />
            <path d="M298 156L292 100L336 132M410 156L416 100L372 132" fill="var(--surface)" />
            <path d="M330 182Q338 174 346 182M362 182Q370 174 378 182" />
            <path d="M347 200H361L354 209Z" fill="var(--emergency)" stroke="var(--emergency)" />
            <path d="M354 209V216M354 216C348 222 340 220 337 216M354 216C360 222 368 220 371 216" />
            <path d="M306 204L266 196M306 214L268 218M402 204L442 196M402 214L440 218" />
          </svg>
        </div>
        <div className="rounded-[2rem] bg-sun-soft p-5 text-sm font-semibold">Sources linked in every guide</div>
        <div className="rounded-[2rem] bg-blush-soft p-5 text-sm font-semibold">Emergency signs, in plain words</div>
      </div>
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

/* Two large colour-blocked panels: the main entry points for each pet. */
function Hubs() {
  const panels = [
    { href: "/dogs", name: "Dogs", tint: "bg-sun-soft", items: ["Vaccines and puppy shots", "Fleas, ticks and worms", "Foods dogs must not eat"] },
    { href: "/cats", name: "Cats", tint: "bg-sky-soft", items: ["Dental care and bad breath", "Fleas and parasite control", "Plants and foods toxic to cats"] },
  ];
  return (
    <section aria-label="Choose your pet" className="mt-20 grid gap-5 md:grid-cols-2">
      {panels.map((p) => (
        <Link key={p.href} href={p.href} className={`group relative overflow-hidden rounded-[2rem] ${p.tint} p-8 sm:p-10`}>
          <PawPrint className="absolute -bottom-6 -right-4 h-40 w-40 rotate-[-14deg] text-foreground/10" strokeWidth={1.25} aria-hidden="true" />
          <h2 className="text-4xl">{p.name}</h2>
          <ul className="relative mt-4 space-y-1.5 text-foreground/85">
            {p.items.map((i) => (
              <li key={i}>{i}</li>
            ))}
          </ul>
          <span className="relative mt-6 inline-flex items-center gap-1.5 rounded-full bg-surface px-5 py-2 font-semibold text-accent">
            All {p.name.toLowerCase().slice(0, -1)} health guides <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </span>
        </Link>
      ))}
    </section>
  );
}
