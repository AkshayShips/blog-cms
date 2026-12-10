-- 001_init.sql: blog schema, indexes, updated_at trigger, RLS and image bucket.
-- Run it in the Supabase dashboard (SQL Editor > New query > paste > Run),
-- or with the Supabase CLI: supabase db push

-- ---------------------------------------------------------------------------
-- 1. Admin allow-list
-- "Authenticated" is NOT the same as "admin": anyone who signs up is
-- authenticated. So we keep an explicit list of admin user ids.
-- RLS is enabled with no policies, so the API can never read or edit this
-- table. Only the security-definer function below (and the SQL editor) can.
-- ---------------------------------------------------------------------------
create table public.admin_users (
  user_id uuid primary key references auth.users (id) on delete cascade
);
alter table public.admin_users enable row level security;

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.admin_users where user_id = (select auth.uid())
  );
$$;

-- Only signed-in users may call it (anonymous visitors cannot).
revoke execute on function public.is_admin() from public, anon;
grant execute on function public.is_admin() to authenticated;

-- ---------------------------------------------------------------------------
-- 2. Tables
-- ---------------------------------------------------------------------------
create table public.categories (
  id          uuid primary key default gen_random_uuid(),
  name        text not null,
  slug        text not null unique,
  description text
);

create table public.tags (
  id   uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique
);

create table public.posts (
  id              uuid primary key default gen_random_uuid(),
  title           text not null,
  slug            text not null unique,
  content         text not null default '',          -- markdown
  excerpt         text,
  cover_image_url text,
  status          text not null default 'draft'
                  check (status in ('draft', 'published')),
  seo_title       text,
  seo_description text,
  author_id       uuid references auth.users (id) on delete set null,
  category_id     uuid references public.categories (id) on delete set null,
  published_at    timestamptz,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);

create table public.post_tags (
  post_id uuid not null references public.posts (id) on delete cascade,
  tag_id  uuid not null references public.tags (id) on delete cascade,
  primary key (post_id, tag_id)
);

-- ---------------------------------------------------------------------------
-- 3. Indexes
-- The UNIQUE constraints above already create indexes on every slug, so
-- lookups like /blog/[slug] are fast. These cover the other common queries.
-- ---------------------------------------------------------------------------
create index posts_status_published_at_idx
  on public.posts (status, published_at desc);   -- "latest published posts"
create index posts_category_id_idx on public.posts (category_id);
create index post_tags_tag_id_idx  on public.post_tags (tag_id);

-- ---------------------------------------------------------------------------
-- 4. updated_at trigger
-- ---------------------------------------------------------------------------
create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger posts_set_updated_at
  before update on public.posts
  for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------------
-- 5. Row Level Security
-- Public: read published posts, categories, tags (and tag links of published
-- posts). Admin: everything. Everyone else: nothing.
-- ---------------------------------------------------------------------------
alter table public.categories enable row level security;
alter table public.tags       enable row level security;
alter table public.posts      enable row level security;
alter table public.post_tags  enable row level security;

-- Public read
create policy "Public can read categories"
  on public.categories for select to anon, authenticated
  using (true);

create policy "Public can read tags"
  on public.tags for select to anon, authenticated
  using (true);

create policy "Public can read published posts"
  on public.posts for select to anon, authenticated
  using (status = 'published');

create policy "Public can read tags of published posts"
  on public.post_tags for select to anon, authenticated
  using (
    exists (
      select 1 from public.posts p
      where p.id = post_tags.post_id and p.status = 'published'
    )
  );

-- Admin full access (select/insert/update/delete). Because admins also match
-- this policy for SELECT, they can see drafts too.
create policy "Admin manages categories"
  on public.categories for all to authenticated
  using ((select public.is_admin()))
  with check ((select public.is_admin()));

create policy "Admin manages tags"
  on public.tags for all to authenticated
  using ((select public.is_admin()))
  with check ((select public.is_admin()));

create policy "Admin manages posts"
  on public.posts for all to authenticated
  using ((select public.is_admin()))
  with check ((select public.is_admin()));

create policy "Admin manages post_tags"
  on public.post_tags for all to authenticated
  using ((select public.is_admin()))
  with check ((select public.is_admin()));

-- ---------------------------------------------------------------------------
-- 6. Storage bucket for post images
-- Public read (images show on the blog), admin-only write.
-- ---------------------------------------------------------------------------
insert into storage.buckets (id, name, public)
values ('blog-images', 'blog-images', true)
on conflict (id) do nothing;

create policy "Public can read blog images"
  on storage.objects for select to anon, authenticated
  using (bucket_id = 'blog-images');

create policy "Admin can upload blog images"
  on storage.objects for insert to authenticated
  with check (bucket_id = 'blog-images' and (select public.is_admin()));

create policy "Admin can update blog images"
  on storage.objects for update to authenticated
  using (bucket_id = 'blog-images' and (select public.is_admin()))
  with check (bucket_id = 'blog-images' and (select public.is_admin()));

create policy "Admin can delete blog images"
  on storage.objects for delete to authenticated
  using (bucket_id = 'blog-images' and (select public.is_admin()));

-- ---------------------------------------------------------------------------
-- 7. MAKE YOURSELF ADMIN (run once, after you create your login)
-- 1. Supabase dashboard > Authentication > Users > Add user (your email).
-- 2. Then run this with your email:
--
--   insert into public.admin_users (user_id)
--   select id from auth.users where email = 'you@example.com';
--
-- Also turn OFF public sign-ups: Authentication > Sign In / Providers >
-- disable "Allow new users to sign up".
-- ---------------------------------------------------------------------------
