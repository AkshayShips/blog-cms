// One post card. The whole card is clickable through the title link's overlay;
// the category link sits above that overlay so it stays separately clickable.
import Link from "next/link";
import { CoverArt } from "@/components/CoverArt";
import { formatDate } from "@/lib/format";
import type { PostSummary } from "@/lib/types";

export function PostCard({ post }: { post: PostSummary }) {
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-3xl border border-line bg-surface transition-colors hover:border-foreground">
      <div className="m-3 mb-0 aspect-[16/9] overflow-hidden rounded-xl bg-accent-soft">
        {post.cover_image_url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={post.cover_image_url}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover"
          />
        ) : (
          <CoverArt seed={post.slug} />
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        {post.categories && (
          <Link
            href={`/category/${post.categories.slug}`}
            className="relative z-10 w-fit rounded-full bg-mint px-3 py-1 text-sm font-medium text-[#10201a] hover:brightness-95"
          >
            {post.categories.name}
          </Link>
        )}
        <h3 className="mt-3 font-display text-2xl font-medium leading-snug">
          <Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0 group-hover:underline decoration-1 underline-offset-4">
            {post.title}
          </Link>
        </h3>
        {post.excerpt && (
          <p className="mt-2 line-clamp-3 leading-relaxed text-muted">
            {post.excerpt}
          </p>
        )}
        {post.published_at && (
          <time dateTime={post.published_at} className="mt-auto pt-4 text-sm text-muted">
            {formatDate(post.published_at)}
          </time>
        )}
      </div>
    </article>
  );
}
