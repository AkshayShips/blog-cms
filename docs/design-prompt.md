# Prompt: make PawPath look like a polished modern SaaS product

Paste this whole prompt into Claude Code (or any coding agent) opened in this repo.
It is also the brief the current design was built from. Read `DESIGN.md` first; it
is the rulebook, this prompt is the intent.

---

You are a senior product designer and front-end engineer who has shipped landing
pages for Linear, Stripe and Clerk-class SaaS products. Redesign **PawPath**
(a dog and cat health blog and tool site; Next.js 16, Tailwind v4) so that it
feels like a premium, clean SaaS product, not a blog theme. It must look
professionally perfect: calm, confident, easy to scan, instantly understandable.

## What research says top SaaS design does (apply it)

1. **One saturated accent on a clean neutral base.** Single-accent palettes lead recent SaaS (violet is the common pick, but the owner rejected purple, so use light sky blue)
   (Linear #5E6AD2, Stripe #635BFF, Clerk #6C47FF, Loom #625DF5). Never a rainbow.
   Green is rare in SaaS and was rejected for this site: do not use green as a theme.
2. **Warm- or cool-tinted neutrals, never pure #fff/#000 everywhere.**
3. **Gradients are single-hue** (sky blue to lighter sky blue) and used as soft glows
   behind hero content, never as a rainbow.
4. **Show the product, not abstract art.** The hero previews the real Toxic Food
   Checker UI inside an app-style window.
5. **Bento grid** for features: modular rounded tiles of different sizes.
6. **Purposeful micro-animation only**: things that explain or reward (a mascot
   reacting, a checker result appearing), never decorative loops everywhere.
7. **Typography carries the personality**: big, tight-tracked bold headlines, calm
   16 to 18px body, one display family plus one UI family.
8. **Conversion-focused navigation**: few links, one sticky primary CTA.
9. **Mascots work in specific moments** (greeting, empty state, success, error),
   not as constant decoration, and must never feel childish or creepy.

## Design tokens to use (already in globals.css)

- Background #f8fbfe, surface #ffffff, ink #0f2535, muted #506a80
- Accent sky blue #0b6fb8 (white text on it is 6.3:1), accent-soft #e3f2fc
- Pet warm tints for panels only: sun-soft #fff1cf (dogs), sky-soft #dff0fb (cats), blush-soft #ffe9e1
- Emergency red only for danger. Success green only as a tiny status colour.
- Dark mode: #0b1620 background, accent #7cc4f2.

## Type

Display: **Bricolage Grotesque** 700, tracking -0.03em, hero `clamp(2.75rem, 6.5vw, 5rem)`.
UI and body: **Geist** 400/500/600, 16 to 18px, line-height 1.6.

## Layout

- Sticky translucent header (blur), pill nav, one sky-blue CTA.
- Hero: centered or split, big headline, one-line promise, two CTAs, then an app-style
  window showing the toxic-food checker with the mascot peeking over its edge.
- Sources strip (AAHA, AVMA, Cornell Feline Health Center, Merck Vet Manual, CAPC).
- Bento grid: Dogs, Cats, Toxic foods, Emergency signs, Vaccine schedule, Newsletter.
- Latest guides as clean cards, FAQ, final CTA band, simple footer.

## Mascot (must be tasteful)

Two original characters drawn in SVG: **Biscuit** the golden dog and **Miso** the cat.
Flat shapes, two-tone shading, no outlines, friendly simple faces.
- CSS-only idle animation: breathing, blinking, tail wag, ear twitch.
- Eyes follow the cursor (small client component), disabled for touch and reduced motion.
- States: idle, wave (greeting and newsletter success), sleep (empty states), alert (errors, 404).
- Show the mascot in: hero, newsletter success, 404, admin empty states, footer (small).
- `prefers-reduced-motion`: freeze everything to a static pose.

## Hard rules

- Use tokens only, no hard-coded colours. Update `DESIGN.md` for anything new.
- No ALL CAPS labels, no emoji as icons, no stock photos, no drop shadows except one
  soft elevation for the app window.
- 390px wide must work with no horizontal scroll. Check light and dark.
- WCAG AA contrast, visible focus rings, 44px touch targets.
- Do not claim vet review or credentials that do not exist.

## Deliver

Updated tokens, fonts, header, hero, bento grid, mascot components, 404 and empty
states, `DESIGN.md`, then screenshots at 1280px and 390px in light and dark.


## Update (Dec 12 2026): owner-chosen direction

The owner rejected green, purple and a blue accent, and supplied reference screenshots:
white page, deep green-black ink (#10201a), near-black rounded-xl buttons, pastel colour-block
cards (honey, mint, sky, peach, teal, rose, lime) with white icon tiles, count pills and arrow
buttons, a pale mint trust panel, a deep forest band with amber check bullets, a honey band,
Bricolage Grotesque headlines with an italic serif second phrase (Newsreader), DM Sans body.
`DESIGN.md` is the authoritative spec; earlier palette values above are superseded.
