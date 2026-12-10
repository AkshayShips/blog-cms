// A grid of post cards, shared by the category and tag pages.
import { PostCard } from "@/components/PostCard";
import type { PostSummary } from "@/lib/types";

export function PostList({ posts }: { posts: PostSummary[] }) {
  if (posts.length === 0) {
    return <p className="text-foreground/60">No posts here yet.</p>;
  }
  return (
    <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
      {posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </div>
  );
}
