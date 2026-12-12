# PawPath design system

The single source of truth for how the public site and the admin look.
**Every UI change must follow this file.** If something here is missing, extend
this file first, then build. Never hard-code a colour, font or radius in a page.
Reference: the owner's chosen look (white page, pastel colour-block cards, near-black
buttons, italic serif headline phrase). Reusable prompt: `docs/design-prompt.md`.

## Personality

Calm, friendly, editorial. A white page with deep-green ink, near-black buttons and
pastel colour-block cards. Two mascots (Biscuit the dog, Miso the cat) add warmth.
No purple, no blue accent. Colour comes from the pastel tiles and the mascots.

## Colour tokens

CSS variables in `src/app/globals.css`, exposed to Tailwind as `bg-*`, `text-*`, `border-*`.
Dark mode overrides the same names, so **never write `dark:` colour classes**.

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
- Body and UI: **DM Sans** (`font-sans`), 17px / 1.65. Article text 19px / 1.8.
- Serif phrase: **Newsreader italic**, class `.serif` on an `<em>`, used for the second half of a section headline ("Independent by design. *Honest about limits.*"). Hero headline phrase also gets `underline decoration-amber decoration-[3px] underline-offset-[10px]`.
- Eyebrow: `text-xs font-semibold uppercase tracking-[0.14em] text-forest`, only above a section headline, one line.
- Scale: hero `clamp(2.5rem, 6vw, 4.5rem)`; section `clamp(2rem, 4.5vw, 3.25rem)`; card title `text-2xl`.

## Shape, space, motion

- Radius: buttons and inputs `rounded-xl`; cards `rounded-2xl`; tiles and panels `rounded-3xl`; chips, count pills and arrow buttons `rounded-full`.
- Buttons: primary = `bg-accent text-on-accent rounded-xl font-semibold`; secondary = white with `border-edge`.
- Arrow button: 36px circle with 1px `edge` border and an `ArrowUpRight` icon, at the end of a card.
- Icon tile: 44px `rounded-xl` white (or pastel) square with a `forest` line icon.
- One soft elevation (`shadow-elev`) only on the hero app window. Elsewhere borders only.
- Bands: full-width `bg-forest` (newsletter) and `bg-honey` (ask us). Page width `max-w-6xl`, gutter `px-4`, section gap `mt-20`.
- Motion: one hero entrance, mascot idle (breathe, blink, ear), eye tracking on fine pointers. Hover = colour change. All stops under `prefers-reduced-motion`.

## Components

Admin classes in `src/components/admin/ui.ts` (`primaryBtn`, `secondaryBtn`, `dangerLink`, `inputClass`, `labelClass`, `hintClass`, `panelClass`, `listClass`, `chipClass`), `<Flash>`, `<CopyButton>`.

Public patterns
- **Topic card**: `rounded-3xl` border; pastel header (icon tile top-left, white "N guides" pill top-right, title bottom, giant faint icon); white body with blurb, `bg-sunken` "Newest guide" box, footer row "Explore N guides" + arrow button.
- **Feature card**: white `rounded-3xl` border, image left, pill tags ("Latest guide" honey + category mint), black "Read the guide" button.
- **Trust panel**: `bg-mist rounded-3xl`, white cards with pastel icon tiles.
- **Bento**: dogs `bg-honey` + Biscuit, cats `bg-sky` + Miso, checker `bg-mint`, emergency `bg-emergency-soft`.
- FAQ: two columns, headline left, divided rows right with a circle plus button.
- Cover fallbacks (`CoverArt`) rotate honey, sky, peach, mint, rose, teal with forest paw.

Admin layout
- Left sidebar (`AdminSidebar`) grouped Write / Grow / Earn. Each page: `<main className="mx-auto w-full max-w-5xl px-4 py-8">`, `h1` `font-display text-3xl`, one muted intro sentence, then `<Flash>`.
- Forms use `<form action={serverAction}>` and redirect with `back()` from `src/lib/admin-flash.ts`.

## Mascots

`src/components/Mascot.tsx`: `Biscuit` (dog), `Miso` (cat). Poses `idle`, `wave`, `sleep`, `alert`. Used in the hero checker, the Dogs/Cats tiles, newsletter success, the ask-us band, 404 and empty states. Never in the article column, never more than two on screen, always `aria-hidden`.

## Accessibility floor

- WCAG AA: text 4.5:1, controls 3:1. Visible `:focus-visible` outline. Touch targets 44px on public pages.
- Images have alt text or `aria-hidden`; icon-only buttons have `aria-label`.
- Works at 390px with no horizontal scroll, light and dark.

## Voice

Plain words, active voice, buttons say what happens. Errors say what went wrong and how to fix it, no apology. Health content: never promise outcomes, never invent a vet reviewer, say clearly when AI assisted.

## Adding something new

1. Check this file for a token or component. 2. Tokens only; a new colour goes in `globals.css` (light and dark) and the table. 3. Check 390px and 1280px, light and dark.
