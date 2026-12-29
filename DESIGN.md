# PawPath design system

The single source of truth for how the public site and the admin look.
**Every UI change must follow this file.** If something here is missing, extend
this file first, then build. Never hard-code a colour, font or radius in a page.
Only the **colour palette** is taken from the owner's reference site (soft pink, green,
blue, peach and yellow tints, deep-green ink, near-black buttons). The layout stays our own:
SaaS-style hero with the live checker, bento grid, mascots. Do not copy the reference's layout.
Reusable prompt: `docs/design-prompt.md`.

## Personality

Calm, friendly, editorial. A white page with deep-green ink, near-black buttons and
soft pastel tiles. Two mascots (Biscuit the dog, Miso the cat) add warmth.
No purple, no blue accent. Colour comes from the pastel tiles and the mascots.

## Colour tokens

CSS variables in `src/app/globals.css`, exposed to Tailwind as `bg-*`, `text-*`, `border-*`.
The site is **light only** (`color-scheme: light`, no dark theme, whatever the device setting). Still **never write `dark:` colour classes**.

| Token | Light | Use |
| --- | --- | --- |
| `background` / `surface` | #ffffff | Page, cards, inputs |
| `sunken` | #f3f5f2 | Quiet boxes ("Newest guide"), hover fills |
| `mist` | #e8f1ec | Pale mint panels (trust, chips) |
| `foreground` | #10201a | Text, headings (deep green-black) |
| `muted` | #4b5b54 | Secondary text |
| `line` / `edge` | #dfe5e1 / #7d8a84 | Card borders / form control borders |
| `accent` / `on-accent` | #111a16 / #ffffff | Buttons, active states (near-black; flips light in dark mode) |
| `forest` / `on-forest` | #1b4a35 / #ffffff | Logo tile, eyebrow labels, dark band |
| `amber` | #f5a623 | Headline underline, check bullets on forest |
| `honey` `mint` `sky` `peach` `teal` `rose` `lime` | #efd57f #a8d8bb #b4d3f0 #f2bd94 #a4dcd5 #f4bcd9 #d0e5a2 | Pastel tiles. Text on them is ink (`text-[#10201a]` or `text-foreground` in tokens that flip). |
| `sun-soft` `sky-soft` `blush-soft` `sage-soft` `accent-soft` | soft tints | Notices, status |
| `sage` | #1f7a4d | Success status only |
| `emergency` / `emergency-soft` | #b3261e / #fde8e4 | Danger, toxic warnings, errors ONLY |

Rules
- Pastel tiles are decorative and rotate; **never use a red/pink-red tile for non-danger content**.
- Faded text like `text-foreground/60` is not allowed: use `text-muted`. `/80`, `/85` ok for body copy on tints; `text-foreground/10` ok for giant decorative icons.
- The Google search preview in the post editor imitates Google's colours. It is the only exception.

## Typography

- Headings: **Bricolage Grotesque** (`font-display`), 700, tracking -0.03em.
- Body and UI: **Geist** (`font-sans`), 17px / 1.65. Article text 19px / 1.8.
- Scale: hero `clamp(2.5rem, 6vw, 4.25rem)`; section `text-3xl` to `sm:text-4xl`; card title `text-2xl`.

## Shape, space, motion

- Radius: inputs `rounded-xl`; cards `rounded-2xl`; tiles and panels `rounded-3xl`; buttons, chips, pills `rounded-full`.
- Buttons: primary = `bg-accent text-on-accent` pill, `font-semibold`; secondary = white pill with `border-edge`.
- One soft elevation (`shadow-elev`) only on the hero app window. Elsewhere borders only.
- Page width `max-w-6xl`, gutter `px-4`, section gap `mt-20`.
- Motion: one hero entrance, mascot idle (breathe, blink, ear), eye tracking on fine pointers. Hover = colour change (the Shop room is the exception, see Shop). All stops under `prefers-reduced-motion`.

## Components

Admin classes in `src/components/admin/ui.ts` (`primaryBtn`, `secondaryBtn`, `dangerLink`, `inputClass`, `labelClass`, `hintClass`, `panelClass`, `listClass`, `chipClass`), `<Flash>`, `<CopyButton>`.

Public patterns
- **Bento**: dogs `bg-honey` + Biscuit, cats `bg-sky` + Miso, toxic checker `bg-mint`, emergency `bg-emergency-soft` with `border-emergency/30`.
- **Panels**: trust `bg-mist`, newsletter `bg-rose`, ask-us `bg-peach`. Pastel panels carry `text-foreground`.
- Cover fallbacks (`CoverArt`) rotate honey, sky, rose, mint, peach, teal.
- Hero: centered headline, two CTAs, the live checker window with mascots peeking over its edge.

Admin layout
- Left sidebar (`AdminSidebar`) grouped Write / Grow / Earn. Each page: `<main className="mx-auto w-full max-w-5xl px-4 py-8">`, `h1` `font-display text-3xl`, one muted intro sentence, then `<Flash>`.
- Forms use `<form action={serverAction}>` and redirect with `back()` from `src/lib/admin-flash.ts`.

## Article page

- Order: breadcrumb, header (category pill, h1, byline, reading time, dates, trust note), **banner**, contents, article, disclaimer, tags, **Latest guides**.
- Banner: `ArticleBanner`, full page width, `rounded-3xl`, `aspect-[16/9]` on phones and `aspect-[21/9]` from `sm`, border only. Uses `cover_image_url`; without one it falls back to the generated `/covers/<slug>` image, so every guide has a banner. The same image is the card thumbnail (`PostCard`, 16:9). Recommended source: 1600 x 900 px.
- Table of contents: `ArticleToc`. Sticky rail from `lg` (accent marker slides to the section being read, "% read" bar), collapsible card below `lg`, thin `amber` reading-progress bar at the top of the viewport. All motion stops under `prefers-reduced-motion`.
- Latest guides: three `PostCard`s, newest first, excluding the current post, with an "All guides" pill link.

## Shop

Uses the site's own tokens, fonts, radii and pill buttons. No Shop-only colours or fonts.

- **Heading + search**, then the **room** (`ShopRoom`), one illustrated scene.
  - Scene (from `md`): 1200 x 680 units. Wall, window with curtains, skirting, wooden floor, rug under the pet. Left = **Care** (shelf, hooks, cabinet, spray), right = **Food** (counter, mat) and **Play and rest** (bed, toys, litter). The pet and dog/cat switch are in the middle.
  - Phones (below `md`): pet on its rug, then three tidy zone grids. Never a shrunken desktop room.
  - Every object is a `<button>` with a label pill, at least 44px, visible focus ring.
- **Aisle drawings** (`ShopArt`, `AisleArt`): one family. 2.5-unit ink outline, light from upper left (white highlight, soft shade on the right), drawn at true relative scale in scene units, soft contact shadow in the room. Fills come from tokens only; wall and wood are `color-mix` of tokens. Reused on shelf headings, product cards and the kit.
- **Room motion** (transform and opacity only, all off under `prefers-reduced-motion`): objects settle once on load (under 1s); at rest only the pet breathes and blinks and the curtains sway; hover or focus lifts an object and plays its own action; tapping turns the pet toward it, then scrolls to the shelf; dog/cat crossfades Biscuit and Miso.
- **Product card**: drawing on a `bg-mist` square, name, pet and price range, "Before you buy", buy button, then "Add to my kit". Hover darkens the border only.
- **My kit**: a forest bar stuck to the bottom once something is added; lists, removes and copies links. Stays in the browser.
- **Aisle index**: sticky left column from `lg`; a sideways-scrolling row below it.

## Mascots

`src/components/Mascot.tsx`: `Biscuit` (dog), `Miso` (cat). Poses `idle`, `wave`, `sleep`, `alert`. Used in the hero checker, the Dogs/Cats tiles, newsletter success, 404 and empty states. Never in the article column, never more than two on screen, always `aria-hidden`.

## Accessibility floor

- WCAG AA: text 4.5:1, controls 3:1. Visible `:focus-visible` outline. Touch targets 44px on public pages.
- Images have alt text or `aria-hidden`; icon-only buttons have `aria-label`.
- Works at 390px with no horizontal scroll, light only.

## Voice

Plain words, active voice, buttons say what happens. Errors say what went wrong and how to fix it, no apology. Health content: never promise outcomes, never invent a vet reviewer, say clearly when AI assisted.

## Adding something new

1. Check this file for a token or component. 2. Tokens only; a new colour goes in `globals.css` (light and dark) and the table. 3. Check 390px and 1280px, light only.
