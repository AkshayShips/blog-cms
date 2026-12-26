// The wide banner at the top of every article. It uses the post's cover image
// (the same file is cropped as the card thumbnail in lists). When a post has no
// image, the generated cover from /covers/[slug] is used, so no article is
// ever published without a banner. Uploaded covers are 16:9, so they are shown at
// 16:9 and never cropped (the title and watermark sit at the bottom edge).
export function ArticleBanner({
  src,
  alt,
  slug,
}: {
  src: string | null;
  alt: string | null;
  slug: string;
}) {
  const url = src || `/covers/${slug}`;
  return (
    <figure className="banner-in relative mt-8 overflow-hidden rounded-3xl border border-line bg-mist">
      <div className={src ? "aspect-[16/9]" : "aspect-[16/9] sm:aspect-[21/9]"}>
        {/* Plain <img> on purpose: cover images can live on any host. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={url}
          alt={src ? (alt ?? "") : ""}
          width={1600}
          height={686}
          fetchPriority="high"
          className="h-full w-full object-cover"
        />
      </div>
    </figure>
  );
}
