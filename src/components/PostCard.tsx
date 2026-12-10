// One post card. The whole card is clickable through the title link's overlay;
// the category link sits above that overlay so it stays separately clickable.
import Link from "next/link";
import { CoverArt } from "@/components/CoverArt";
import { formatDate } from "@/lib/format";
import type { PostSummary } from "@/lib/types";

export function PostCard({ post }: { post: PostSummary }) {
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-line bg-surface transition-shadow hover:shadow-lg hover:shadow-accent/10">
      <div className="aspect-[16/9] overflow-hidden bg-accent-soft">
        {post.cover_image_url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={post.cover_image_url}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <CoverArt seed={post.slug} />
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        {post.categories && (
          <Link
            href={`/category/${post.categories.slug}`}
            className="relative z-10 w-fit rounded-full bg-accent-soft px-2.5 py-0.5 text-xs font-semibold text-accent hover:brightness-95"
          >
            {post.categories.name}
          </Link>
        )}
        <h3 className="mt-3 text-lg font-bold leading-snug tracking-tight">
          <Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0">
            {post.title}
          </Link>
        </h3>
        {post.excerpt && (
          <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-foreground/70">
            {post.excerpt}
          </p>
        )}
        {post.published_at && (
          <time dateTime={post.published_at} className="mt-auto pt-4 text-xs text-foreground/50">
            {formatDate(post.published_at)}
          </time>
        )}
      </div>
    </article>
  );
}
