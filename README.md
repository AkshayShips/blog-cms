# Blog CMS (Next.js + Supabase)

Public blog + your own admin dashboard. Stack: Next.js (App Router), Tailwind, Supabase, Vercel.

## Run locally

1. `cp .env.local.example .env.local` and fill in the Supabase URL and publishable key.
2. `npm install`
3. `npm run dev`, then open http://localhost:3000

## Database

Run `supabase/migrations/001_init.sql` once (tables, security rules, image bucket),
then optionally `supabase/seed.sql` for sample posts.

## Becoming admin (one time)

1. Supabase dashboard > Authentication > Users > Add user (your email + password).
2. Supabase dashboard > Authentication > Sign In / Providers: turn OFF "Allow new users to sign up".
3. Open `/login` and sign in. The page shows a one-line SQL command containing your user id.
   Run it in the Supabase SQL Editor, then reload `/admin`.

## Writing posts

- `/admin` lists every post (drafts included). `/admin/posts/new` opens the editor.
- Write in Markdown, preview it, upload a cover image or insert images inline (PNG, JPG, WebP, GIF up to 5 MB).
- Pick or type a category, add comma-separated tags, set SEO title and description.
- Publish makes the post live immediately; Save draft keeps it private; Unpublish takes it down.

## Structure

- public pages: home `/`, `/blog/[slug]`, `/category/[slug]`, `/tag/[slug]`
- `src/app/login`, `src/app/admin`: sign-in and dashboard (`actions.ts` holds save/delete)
- `src/components/admin`: editor form, delete button, shared styles
- `src/lib/posts.ts`: cached public queries; `src/lib/auth.ts`: admin checks
- `src/lib/supabase/*`: browser, server, public (cookie-free) clients and the session-refresh helper
- `src/proxy.ts`: refreshes the login session and redirects signed-out visitors away from /admin

Security is enforced three times: the proxy redirect, a server-side admin check in every
admin page and action, and Row Level Security in the database.

## SEO

- `/sitemap.xml` (home, posts, categories, tags), `/robots.txt` (blocks /admin and /login), `/feed.xml` (RSS, latest 30 posts, with an auto-discovery link in the page head).
- Each post page carries BlogPosting and BreadcrumbList structured data (JSON-LD) plus canonical, Open Graph and Twitter tags.
- All of these use `NEXT_PUBLIC_SITE_URL`, so set it to your real domain once you have one.

## Homepage, legal pages and ads

- Homepage: hero with a compound-growth chart, featured post, topic chips, card grid. Posts without a cover image get a generated growth-line cover.
- `/about`, `/contact`, `/privacy`, `/terms` are static pages (edit the files in `src/app/<name>/page.tsx`).
- Optional Vercel env vars: `NEXT_PUBLIC_CONTACT_EMAIL` (shown on /contact), `NEXT_PUBLIC_ADSENSE_CLIENT` (like `ca-pub-123...`, loads the AdSense script and serves `/ads.txt`), `NEXT_PUBLIC_ADSENSE_SLOT` (ad unit id; turns on the in-feed and in-article units). Ads stay off until these are set.
