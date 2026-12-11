// Hand-written row types matching supabase/migrations/001_init.sql.
// Later you can replace these with generated types (supabase gen types).

export type PostStatus = "draft" | "published";

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string | null;
}

export interface Tag {
  id: string;
  name: string;
  slug: string;
}

export interface Post {
  id: string;
  title: string;
  slug: string;
  content: string; // markdown
  excerpt: string | null;
  cover_image_url: string | null;
  status: PostStatus;
  seo_title: string | null;
  seo_description: string | null;
  focus_keyword: string | null;
  cover_image_alt: string | null;
  reviewed_by: string | null;
  author_id: string | null;
  byline_id: string | null;
  reviewer_id: string | null;
  category_id: string | null;
  published_at: string | null;
  created_at: string;
  updated_at: string;
}

export type CategoryRef = Pick<Category, "name" | "slug">;
export type TagRef = Pick<Tag, "name" | "slug">;

// What list pages (home, category, tag) need for each post card.
export type PostSummary = Pick<
  Post,
  "id" | "title" | "slug" | "excerpt" | "cover_image_url" | "published_at"
> & { categories: CategoryRef | null };

// A full post with its category and tags, for the post page.
export type PostDetail = Post & {
  categories: CategoryRef | null;
  post_tags: { tags: TagRef | null }[];
  byline: { name: string; credentials: string | null } | null;
  reviewer: { name: string; credentials: string | null } | null;
};
