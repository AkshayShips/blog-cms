-- SEO + trust fields used by the admin SEO score (already applied to the live DB).
alter table public.posts
  add column if not exists focus_keyword text,
  add column if not exists cover_image_alt text,
  add column if not exists reviewed_by text;

alter table public.posts
  add constraint posts_focus_keyword_len check (focus_keyword is null or char_length(focus_keyword) <= 100),
  add constraint posts_cover_alt_len check (cover_image_alt is null or char_length(cover_image_alt) <= 200),
  add constraint posts_reviewed_by_len check (reviewed_by is null or char_length(reviewed_by) <= 200);
