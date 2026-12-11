-- CMS modules: authors, media library, affiliate products, newsletter,
-- site settings and an indexing log. Every table has Row Level Security:
-- admins manage everything; the public gets only what the site needs.

-- ---------------------------------------------------------------- authors
create table public.authors (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  role text not null default 'writer' check (role in ('writer', 'editor', 'vet_reviewer')),
  credentials text,            -- e.g. "DVM, University of X" (only fill if real and verifiable)
  bio text,
  avatar_url text,
  website_url text,
  created_at timestamptz not null default now()
);
alter table public.authors enable row level security;
create policy "Public can read authors" on public.authors for select using (true);
create policy "Admin manages authors" on public.authors for all
  using ((select public.is_admin())) with check ((select public.is_admin()));

alter table public.posts add column byline_id uuid references public.authors(id) on delete set null;
alter table public.posts add column reviewer_id uuid references public.authors(id) on delete set null;
create index posts_byline_id_idx on public.posts(byline_id);
create index posts_reviewer_id_idx on public.posts(reviewer_id);

-- ------------------------------------------------------------------ media
create table public.media (
  id uuid primary key default gen_random_uuid(),
  path text not null unique,   -- path inside the "media" storage bucket
  url text not null,
  alt text,
  mime text,
  size_bytes integer,
  width integer,
  height integer,
  created_at timestamptz not null default now()
);
alter table public.media enable row level security;
create policy "Admin manages media" on public.media for all
  using ((select public.is_admin())) with check ((select public.is_admin()));

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('media', 'media', true, 5242880, array['image/jpeg','image/png','image/webp','image/avif','image/gif'])
on conflict (id) do nothing;

create policy "Admin uploads media" on storage.objects for insert to authenticated
  with check (bucket_id = 'media' and (select public.is_admin()));
create policy "Admin updates media" on storage.objects for update to authenticated
  using (bucket_id = 'media' and (select public.is_admin()));
create policy "Admin deletes media" on storage.objects for delete to authenticated
  using (bucket_id = 'media' and (select public.is_admin()));

-- ------------------------------------------------------ affiliate products
create table public.affiliate_products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  merchant text not null default 'Amazon',
  url text not null,           -- your affiliate link
  image_url text,
  price_text text,             -- shown as text, e.g. "$24.99" (prices change; no live feed)
  description text,
  badge text,                  -- e.g. "Vet pick" only if true
  cta_label text not null default 'Check price',
  pet text not null default 'both' check (pet in ('dog', 'cat', 'both')),
  active boolean not null default true,
  clicks integer not null default 0,
  created_at timestamptz not null default now()
);
alter table public.affiliate_products enable row level security;
create policy "Public can read active products" on public.affiliate_products for select using (active);
create policy "Admin manages products" on public.affiliate_products for all
  using ((select public.is_admin())) with check ((select public.is_admin()));

-- Counts a click on /go/<slug> without letting visitors write anything else.
create function public.track_affiliate_click(product_slug text)
returns text language sql security definer set search_path = '' as $$
  update public.affiliate_products set clicks = clicks + 1
  where slug = product_slug and active
  returning url;
$$;
revoke all on function public.track_affiliate_click(text) from public;
grant execute on function public.track_affiliate_click(text) to anon, authenticated;

-- -------------------------------------------------------------- newsletter
create table public.newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null,
  status text not null default 'subscribed' check (status in ('subscribed', 'unsubscribed')),
  source text,
  created_at timestamptz not null default now()
);
create unique index newsletter_email_idx on public.newsletter_subscribers (lower(email));
alter table public.newsletter_subscribers enable row level security;
create policy "Admin manages subscribers" on public.newsletter_subscribers for all
  using ((select public.is_admin())) with check ((select public.is_admin()));

-- Visitors can only add an address, never read the list.
create function public.subscribe_newsletter(subscriber_email text, subscriber_source text default null)
returns void language plpgsql security definer set search_path = '' as $$
begin
  if subscriber_email !~* '^[^@\s]+@[^@\s]+\.[^@\s]+$' or length(subscriber_email) > 254 then
    raise exception 'invalid email';
  end if;
  insert into public.newsletter_subscribers (email, source)
  values (lower(subscriber_email), left(subscriber_source, 60))
  on conflict (lower(email)) do update set status = 'subscribed';
end;
$$;
revoke all on function public.subscribe_newsletter(text, text) from public;
grant execute on function public.subscribe_newsletter(text, text) to anon, authenticated;

-- ---------------------------------------------------------------- settings
create table public.site_settings (
  key text primary key,
  value jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
alter table public.site_settings enable row level security;
-- Settings hold only public site info (name, tagline, disclosures). No secrets.
create policy "Public can read settings" on public.site_settings for select using (true);
create policy "Admin manages settings" on public.site_settings for all
  using ((select public.is_admin())) with check ((select public.is_admin()));

-- ------------------------------------------------------------ indexing log
create table public.indexing_log (
  id uuid primary key default gen_random_uuid(),
  url text not null,
  engine text not null,
  ok boolean not null,
  detail text,
  created_at timestamptz not null default now()
);
alter table public.indexing_log enable row level security;
create policy "Admin manages indexing log" on public.indexing_log for all
  using ((select public.is_admin())) with check ((select public.is_admin()));
