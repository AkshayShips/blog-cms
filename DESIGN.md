# PawPath design system

The single source of truth for how the public site and the admin look.
**Every UI change must follow this file.** If something here is missing, extend
this file first, then build. Never hard-code a colour, font or radius in a page.
The reusable prompt behind this direction is `docs/design-prompt.md`.

## Personality

Clean, modern, trustworthy: a polished SaaS product for pet owners. Warm near-white
canvas, one light sky-blue accent, soft colour tints for pets, generous space. Two
mascots (Biscuit the dog, Miso the cat) give it warmth. Green is NOT a theme
colour. One bold moment per page (the hero with the live checker), the rest quiet.

## Colour tokens

CSS variables in `src/app/globals.css`, exposed to Tailwind as `bg-*`, `text-*`,
`border-*`. Dark mode overrides the same names, so **never write `dark:` colour classes**.

| Token | Light | Dark | Use |
| --- | --- | --- | --- |
| `background` | #fcfbf8 | #0b1620 | Page |
| `surface` | #ffffff | #112130 | Cards, inputs |
| `sunken` | #f5f2ec | #172a3b | Hover fills, quiet panels |
| `foreground` | #0f2535 | #e8f1f8 | Text, headings |
| `muted` | #506a80 | #9bb2c4 | Secondary text |
| `line` | #e9e5dd | #223a4e | Dividers, card borders |
| `edge` | #7f8f9b | #5d7b93 | Form control borders (3:1) |
| `accent` | #0b6fb8 | #7cc4f2 | Links, primary buttons, active nav (sky blue) |
| `accent-soft` | #e3f2fc | #14354d | Tinted accent backgrounds, chips |
| `on-accent` | #ffffff | #0b1620 | Text on `accent` |
| `sage` / `sage-soft` | #1f7a4d / #e1f5ea | | Success status only |
| `sun` / `sun-soft` | #f6b84b / #fff1cf | | Warnings, cover fallbacks |
| `sky-soft` | #dff0fb | | Calm blue block (cover fallbacks) |
| `blush-soft` | #ffe9e1 | | Decorative tint |
| `emergency` / `emergency-soft` | #c0262d / #ffeceb | | Emergencies, toxic warnings, errors ONLY |

Rules
- Text on `sun`, `sun-soft`, `sky-soft`, `blush-soft` is `foreground`.
- One saturated accent only (sky blue). Gradients are single-hue (`.hero-glow`).
- Faded text like `text-foreground/60` is not allowed: use `text-muted`. Only `/80` and `/85` are allowed for body copy in tinted panels.
- The Google search preview in the post editor imitates Google's colours. It is the only exception.

## Typography

- Headings: **Bricolage Grotesque** (`font-display`), weight 700, tracking -0.03em.
- Everything else: **Geist** (`font-sans`), body 17px / 1.65. Article text 19px / 1.8.
- Scale: hero `clamp(2.5rem, 6vw, 4.25rem)`; section `h2` `text-3xl` to `sm:text-4xl`; card title `text-2xl`.
- Reading text under 75 characters wide. Sentence case. No ALL CAPS labels, no eyebrows above headings.

## Shape, space, motion

- Radius: inputs `rounded-xl`; cards `rounded-2xl`; bento tiles and feature panels `rounded-3xl`; buttons, chips `rounded-full`.
- One soft elevation (`shadow-elev`) only on the hero app window. Elsewhere: colour blocks and 1px `line` borders.
- Page width `max-w-6xl` (public), `max-w-5xl` (admin). Gutter `px-4`. Section gap `mt-20` public, `mt-8` admin.
- Header is translucent and blurred, sticky.
- Motion: one hero entrance (`.hero-in`), mascot idle (breathe, blink, ear flick), eye tracking on fine pointers. Hover is colour change only. Everything stops under `prefers-reduced-motion`.

## Mascots

`src/components/Mascot.tsx`: `Biscuit` (dog), `Miso` (cat). Poses: `idle`, `wave`, `sleep`, `alert`.
- Use them for: hero (react to the checker), the Dogs/Cats tiles, newsletter success (wave), 404 (alert), empty states (sleep).
- Never as constant decoration, never in the article reading column, never more than two on screen.
- They are `aria-hidden`; meaning must never rely on them.

## Components

Admin classes in `src/components/admin/ui.ts`: `primaryBtn`, `secondaryBtn`, `dangerLink`, `inputClass`, `labelClass`, `hintClass`, `panelClass`, `listClass`, `chipClass`; also `<Flash>`, `<CopyButton>`.

Public patterns
- CTA: pill, `bg-accent text-on-accent`, min height 48px, `font-semibold`. Secondary: `border border-edge bg-surface`.
- Bento tiles: dogs and cats `bg-surface` + `border-line` (the mascots carry the colour), tools `bg-surface` + `border-line`, emergency `bg-emergency-soft` + `border-emergency/30`, newsletter `bg-accent-soft`, trust `bg-sunken`.
- Cover fallbacks (`CoverArt`) rotate `sun-soft`, `sky-soft`, `blush-soft`, `accent-soft`.

Admin layout
- Left sidebar (`AdminSidebar`) grouped Write / Grow / Earn. Each page: `<main className="mx-auto w-full max-w-5xl px-4 py-8">`, `h1` `font-display text-3xl`, one muted intro sentence, then `<Flash>`.
- Forms use `<form action={serverAction}>` and redirect with `back()` from `src/lib/admin-flash.ts`.

## Accessibility floor

- WCAG AA: text 4.5:1, controls 3:1. Re-check any new pair.
- Visible `:focus-visible` outline (global). Touch targets 44px on public pages.
- Images have alt text or `aria-hidden`; icon-only buttons have `aria-label`.
- Works at 390px with no horizontal scroll, light and dark.

## Voice

Plain words, active voice, buttons say what happens. Errors say what went wrong and how to fix it, no apology. Health content: never promise outcomes, never invent a vet reviewer, say clearly when AI assisted.

## Adding something new

1. Check this file for a token or component. 2. Tokens only; a new colour goes in `globals.css` (light and dark) and the table. 3. Check 390px and 1280px, light and dark.
