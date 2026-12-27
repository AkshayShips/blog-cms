// A single blog post at /blog/[slug].
// generateStaticParams prebuilds every published post at deploy time. Posts
// published later are rendered on first visit and then cached.
import { stripImageSlots } from "@/lib/image-slots";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AdSlot } from "@/components/AdSlot";
import { ArticleBanner } from "@/components/ArticleBanner";
import { ArticleToc } from "@/components/ArticleToc";
import { PostCard } from "@/components/PostCard";
import { Markdown, extractHeadings } from "@/components/Markdown";
import { formatDate } from "@/lib/format";
import { getPostBySlug, getPublishedPosts, getPublishedSlugs } from "@/lib/posts";
import { DEFAULT_DISCLOSURE, getSettings } from "@/lib/settings";
import { SITE_NAME, siteUrl } from "@/lib/site";
import { ArrowRight, Clock, ShieldCheck } from "lucide-react";

function absolute(url: string, base: string): string {
  return url.startsWith("/") ? `${base}${url}` : url;
}

export async function generateStaticParams() {
  const slugs = await getPublishedSlugs();
  // Cache Components needs at least one prebuilt path. With no published posts
  // yet, prebuild one placeholder path; the page answers it with a 404.
  if (slugs.length === 0) return [{ slug: "no-posts-yet" }];
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return {};

  // Dedicated SEO fields win; fall back to the normal title and excerpt.
  const title = post.seo_title ?? post.title;
  const description = post.seo_description ?? post.excerpt ?? undefined;

  return {
    title,
    description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title,
      description,
      url: `/blog/${post.slug}`,
      publishedTime: post.published_at ?? undefined,
      modifiedTime: post.updated_at,
      images: [post.cover_image_url ?? `/covers/${post.slug}`],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export default async function BlogPostPage({
  params,
}: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) notFound();
  const publishedSlugs = await getPublishedSlugs();

  const tags = post.post_tags
    .map((link) => link.tags)
    .filter((tag): tag is NonNullable<typeof tag> => tag !== null);

  const hasAffiliate = post.content.includes("](/go/");
  const disclosure = hasAffiliate ? ((await getSettings()).affiliate.disclosure || DEFAULT_DISCLOSURE) : "";
  const base = siteUrl();
  // A linked reviewer profile wins over the free-text "reviewed by" field.
  const reviewerName = post.reviewer
    ? [post.reviewer.name, post.reviewer.credentials].filter(Boolean).join(", ")
    : post.reviewed_by;
  const url = `${base}/blog/${post.slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        headline: post.seo_title ?? post.title,
        description: post.seo_description ?? post.excerpt ?? undefined,
        image: [absolute(post.cover_image_url ?? `/covers/${post.slug}`, base)],
        datePublished: post.published_at ?? undefined,
        dateModified: post.updated_at,
        mainEntityOfPage: url,
        url,
        articleSection: post.categories?.name,
        keywords: tags.length ? tags.map((t) => t.name).join(", ") : undefined,
        author: post.byline
          ? { "@type": "Person", name: post.byline.name }
          : { "@type": "Organization", name: `${SITE_NAME} Editorial Team`, url: `${base}/editorial-policy` },
        publisher: { "@type": "Organization", name: SITE_NAME, url: base },
      },
      ...(reviewerName
        ? [
            {
              "@type": "WebPage",
              "@id": `${url}#page`,
              url,
              reviewedBy: { "@type": "Person", name: reviewerName },
              lastReviewed: post.updated_at,
            },
          ]
        : []),
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: base },
          ...(post.categories
            ? [
                {
                  "@type": "ListItem",
                  position: 2,
                  name: post.categories.name,
                  item: `${base}/category/${post.categories.slug}`,
                },
              ]
            : []),
          {
            "@type": "ListItem",
            position: post.categories ? 3 : 2,
            name: post.title,
            item: url,
          },
        ],
      },
    ],
  };

  const headings = extractHeadings(post.content);
  const minutes = Math.max(1, Math.round(stripImageSlots(post.content).split(/\s+/).length / 220));
  const latest = (await getPublishedPosts()).filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <main className="mx-auto w-full max-w-[62rem] px-4 py-10">
      <script
        type="application/ld+json"
        // "<" is escaped so post text can never close the script tag early.
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <nav aria-label="Breadcrumb" className="mb-8 text-sm text-muted">
        <Link href="/" className="hover:text-accent">Home</Link>
        {post.categories && (
          <>
            <span aria-hidden="true"> / </span>
            <Link href={`/category/${post.categories.slug}`} className="hover:text-accent">{post.categories.name}</Link>
          </>
        )}
      </nav>
      <header className="max-w-3xl">
        {post.categories && (
        <Link
            href={`/category/${post.categories.slug}`}
            className="rounded-full bg-mint px-3 py-1 text-sm font-medium text-foreground hover:brightness-95"
          >
            {post.categories.name}
        </Link>
        )}
      <h1 className="mt-4 text-[clamp(2.25rem,5vw,3.5rem)] font-medium leading-[1.1] tracking-tight">
          {post.title}
      </h1>
      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted">
        <span>
            By{" "}
            {post.byline ? (
            <span className="font-medium text-foreground">{post.byline.name}</span>
            ) : (
            <Link href="/editorial-policy" className="font-medium text-foreground hover:text-accent">{SITE_NAME} Editorial Team</Link>
            )}
        </span>
        <span className="inline-flex items-center gap-1">
          <Clock className="h-3.5 w-3.5" aria-hidden="true" /> {minutes} min read
        </span>
          {post.published_at && (
          <span>
              Published <time dateTime={post.published_at}>{formatDate(post.published_at)}</time>
          </span>
          )}
          {post.updated_at && post.published_at && formatDate(post.updated_at) !== formatDate(post.published_at) && (
          <span>
              Updated <time dateTime={post.updated_at}>{formatDate(post.updated_at)}</time>
          </span>
          )}
      </div>
      <p className="mt-3 flex items-start gap-2 rounded-xl bg-sage-soft px-3.5 py-2.5 text-sm text-foreground/80">
        <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-sage" aria-hidden="true" />
          {reviewerName ? (
          <span>
              Medically reviewed by <strong>{reviewerName}</strong>. See our <Link href="/editorial-policy" className="underline">editorial policy</Link>.
          </span>
          ) : (
          <span>
              Fact-checked against veterinary sources. Not a substitute for advice from your vet. <Link href="/editorial-policy" className="underline">How we make guides</Link>.
          </span>
          )}
      </p>
      </header>
      <ArticleBanner src={post.cover_image_url} alt={post.cover_image_alt} slug={post.slug} />
      {headings.length > 2 && <div className="mt-6 lg:hidden"><ArticleToc headings={headings} variant="mobile" /></div>}
      <div className="mt-10 grid gap-12 lg:grid-cols-[minmax(0,43rem)_15rem] lg:justify-center">
      <article data-article>
        {disclosure && (
          <p className="mb-6 rounded-xl bg-sunken px-3.5 py-2.5 text-sm text-muted">{disclosure}</p>
        )}

        <Markdown publishedSlugs={publishedSlugs}>{post.content}</Markdown>

        <AdSlot className="my-10" />

        <p className="mt-8 rounded-xl bg-sunken p-4 text-sm text-muted">
          This article is general information, not veterinary advice. If you are worried about your pet, contact your vet.
          Read our <Link href="/medical-disclaimer" className="underline">medical disclaimer</Link>.
        </p>

        {tags.length > 0 && (
          <footer className="mt-8 flex flex-wrap gap-2 border-t border-line pt-6">
            {tags.map((tag) => (
              <Link
                key={tag.slug}
                href={tag.slug === "dogs" || tag.slug === "cats" ? `/${tag.slug}` : `/tag/${tag.slug}`}
                className="rounded-full bg-accent-soft px-3 py-1 text-sm font-medium text-accent hover:brightness-95"
              >
                {tag.name}
              </Link>
            ))}
          </footer>
        )}
      </article>
      {headings.length > 2 && (
        <aside className="hidden lg:block">
          <ArticleToc headings={headings} variant="rail" />
        </aside>
      )}
      </div>

      {latest.length > 0 && (
        <section aria-labelledby="latest-heading" className="mt-20 border-t border-line pt-12">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2 id="latest-heading" className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
              Latest guides
            </h2>
            <Link
              href="/blog"
              className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-edge bg-surface px-5 text-sm font-semibold hover:bg-sunken"
            >
              All guides <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {latest.map((p) => (
              <PostCard key={p.id} post={p} />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
