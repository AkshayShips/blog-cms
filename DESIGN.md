# PawPath design system

The single source of truth for how the public site and the admin look.
**Every UI change must follow this file.** If something here is missing, extend
this file first, then build. Never hard-code a colour, font or radius in a page.

## Personality

Friendly, calm, trustworthy. A pet-health site read by a worried owner: bright
and warm, never clinical, never cutesy. Big rounded shapes, colour-blocked
panels, plain words. One bold moment per page (the hero illustration on the
homepage), everything else quiet.

## Colour tokens

Defined as CSS variables in `src/app/globals.css` and exposed to Tailwind as
`bg-*`, `text-*`, `border-*`. Dark mode overrides the same names, so **never
write `dark:` colour classes**.

| Token | Light | Use |
| --- | --- | --- |
| `background` | #f1f7f3 | Page background (misty mint) |
| `surface` | #ffffff | Cards, inputs, popovers |
| `sunken` | #e1eee7 | Hover fills, code, quiet panels |
| `foreground` | #12332d | Body text and headings (deep spruce) |
| `muted` | #44625b | Secondary text, hints, captions |
| `line` | #cfe1d7 | Dividers and card borders |
| `edge` | #6f8f84 | Borders of form controls (needs 3:1 contrast) |
| `accent` | #0b6b5d | Links, primary buttons, active nav (ocean teal) |
| `accent-soft` | #d2ebe2 | Tinted backgrounds for accent items, chips |
| `on-accent` | #ffffff | Text on `accent` |
| `sage` / `sage-soft` | #2f7a3a / #dcefd9 | Success, "safe", good scores |
| `sun` / `sun-soft` | #f5b02e / #fff0c6 | Warm highlight, warnings, dog panels |
| `sky-soft` | #d9ecf8 | Cat panels, calm blue blocks |
| `blush-soft` | #ffe1d9 | Third decorative tint |
| `emergency` / `emergency-soft` | #b3261e / #fde8e4 | Emergencies and toxic warnings ONLY, plus errors |

Rules
- Text on `sun`, `sun-soft`, `sky-soft`, `blush-soft` is `foreground`, never white.
- Red (`emergency`) is reserved for danger. Do not use it as decoration.
- Status colours: ok = `sage`, info = `accent`, caution = `sun-soft` + `foreground`, error = `emergency`.
- Faded text like `text-foreground/60` is not allowed: use `text-muted`. Only `text-foreground/80` and `/85` are allowed, for body copy inside tinted panels.
- The Google search preview in the post editor intentionally imitates Google's own colours. It is the only exception.

## Typography

- Headings: **Fraunces** (`font-display`, variable `--font-fraunces`), weight 600, tight tracking. `h1` to `h4` are styled globally.
- Everything else: **Nunito** (`--font-nunito`), body 17px / line-height 1.65. Article text 19px / 1.8.
- Scale: hero `clamp(2.5rem, 6vw, 4.25rem)`; page `h1` `clamp(2.25rem, 5vw, 3.5rem)`; section `h2` `text-3xl` to `sm:text-4xl`; card title `text-2xl`; small print `text-xs`/`text-sm`.
- Line length under 75 characters for reading text (`max-w-prose`, article column 43rem).
- Sentence case everywhere. No ALL CAPS labels. No eyebrow labels above headings.

## Shape, space, motion

- Radius: inputs and small controls `rounded-xl`; cards and panels `rounded-2xl`; feature panels `rounded-[2rem]`; buttons, chips, pills `rounded-full`.
- No drop shadows. Depth comes from colour blocks and 1px `line` borders.
- Page width `max-w-6xl` (public), `max-w-5xl` (admin pages). Gutter `px-4`. Section gap `mt-20` public, `mt-8` admin.
- Motion: one gentle hero entrance (`.hero-in`). Hover states are colour changes only. Respect `prefers-reduced-motion`.

## Components

Admin classes live in `src/components/admin/ui.ts`; reuse them.

| Component | Classes |
| --- | --- |
| Primary button | `primaryBtn` (accent fill, white text, pill) |
| Secondary button | `secondaryBtn` (edge border, pill) |
| Destructive text button | `dangerLink` |
| Input / select / textarea | `inputClass` (+ `labelClass`, `hintClass`) |
| Card / panel | `panelClass` (`rounded-2xl border border-line bg-surface p-5`) |
| List of rows | `listClass` |
| Chip | `chipClass` |
| Flash message | `<Flash>` (`src/components/admin/Flash.tsx`) |
| Copy button | `<CopyButton>` |

Public patterns
- Public CTA: pill, `bg-accent text-on-accent`, min height 48px, `font-semibold`. Secondary CTA: `border-2 border-accent text-accent`.
- Pet entry panels: dogs `bg-sun-soft`, cats `bg-sky-soft`, each with a large faint paw (`text-foreground/10` is the only allowed opacity text, decorative only).
- Emergency block: `bg-emergency-soft` with `border-emergency/30`.
- Trust block: `bg-sage-soft`. Newsletter block: `bg-accent-soft`.
- Cover fallbacks (`CoverArt`) rotate through `sun-soft`, `sky-soft`, `blush-soft`, `sage-soft`.

Admin layout
- Left sidebar (`AdminSidebar`) grouped Write / Grow / Earn. New admin sections are added there.
- Each page: `<main className="mx-auto w-full max-w-5xl px-4 py-8">`, an `h1` in `font-display text-3xl`, one muted intro sentence, then `<Flash>`.
- Forms use plain `<form action={serverAction}>` and redirect back with `back()` from `src/lib/admin-flash.ts`.

## Accessibility floor

- WCAG AA contrast for text (4.5:1) and controls (3:1). Re-check any new colour pair.
- Visible `:focus-visible` outline (global). Never remove it.
- Touch targets at least 44px on public pages (`min-h-11`).
- Every image has alt text or is marked `aria-hidden`. Icon-only buttons have `aria-label`.
- Layout must work at 390px width with no horizontal scroll, in light and dark.

## Voice

Plain words, active voice, buttons say what happens ("Save changes", "Add product"). Errors say what went wrong and how to fix it, with no apology. Health content: never promise outcomes, never invent a vet reviewer, say clearly when AI assisted.

## Adding something new

1. Check this file for an existing token or component.
2. Use tokens only. If you need a new colour, add it to `globals.css` (light and dark), then to the table above.
3. Check at 390px and 1280px, light and dark.
