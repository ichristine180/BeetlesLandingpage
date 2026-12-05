# Beetles Landing Page

![Beetles landing page preview](docs/preview.webp)

Beetles is a calm social app for meeting people nearby through shared interests: make friends, or look for a partner, without endless swiping.
This is the marketing site, built with **React**, **TypeScript**, **Vite** and **Motion**, implemented from the Figma file *Friendzy UI Kit, Beetleapp* (frame "Landing D, Inspo, Desktop 1440").

## Sections

| Section | File | Notes |
| --- | --- | --- |
| Nav | `src/components/SiteNav.tsx` | Sticky, compacts with a blurred background on scroll |
| Hero | `src/sections/Hero.tsx` | Word by word headline reveal, floating cards with idle drift and scroll parallax |
| Word band | `src/sections/WordBand.tsx` | Endless marquee that speeds up and reverses with scroll velocity |
| Two ways in | `src/sections/TwoWays.tsx` | Make Friends and Search Partners phone tiles with depth parallax |
| Small posts | `src/sections/SmallPosts.tsx` | Voice notes, Questions, Polls and Plans |
| Real life | `src/sections/RealLife.tsx` | Photo zig zag with zoom out on scroll |
| From hello to a plan | `src/sections/Steps.tsx` | Four steps with drawn rules and popping numbers |
| Premium | `src/sections/Premium.tsx` | Free vs Premium table and price tile |
| Final CTA | `src/sections/FinalCta.tsx` | Animated WebGL honey shader background, phones rise on scroll |
| Footer | `src/components/SiteFooter.tsx` | Product and Legal links, oversized wordmark |

All App Store buttons link to the live listing: https://apps.apple.com/ca/app/beetles-app/id6767211172 (see `src/lib/links.ts`).

## Shader background

`src/components/HoneyShader.tsx` is a WebGL2 port of the core of Figma's first party "Moving gradient" shader fill (domain warped Perlin noise, OKLab colour blending and satin lighting), tuned to the honey palette. It renders at reduced resolution, caps at 30 fps, pauses when off screen or in a background tab, shows a still frame for `prefers-reduced-motion`, and falls back to a CSS gradient when WebGL2 is unavailable.

## Motion

Motion helpers live in `src/lib/motion.ts` (variants, `useParallax`) and `src/components/motion.tsx` (`Stagger`, `AnimatedHeading`, `Parallax`). The app is wrapped in `MotionConfig reducedMotion="user"`, and every scroll linked effect is disabled when the visitor prefers reduced motion.

## Accessibility (WCAG 2.2 AA)

- Skip link, landmarks, one `h1` per page and a consistent `h2`/`h3` outline; step sequences are lists.
- Visible 3px ink focus ring on every control; the sticky nav never hides the focused element.
- Text colours: `--subtle-text` (#706a5d) and `--coral-text` (#c2412a) are used for small text so it meets 4.5:1;
  `--subtle` (#8e8676) is only for large muted headings (3:1).
- Motion: everything respects `prefers-reduced-motion`. The word band and the shader banner have pause buttons
  (WCAG 2.2.2); other decorative loops stop within 5 seconds.
- External links announce "(opens in a new tab)" to screen readers.
- Checked with axe-core (0 violations on every route, desktop and mobile), Lighthouse (Accessibility 100),
  keyboard-only navigation, 320px reflow and WCAG text-spacing overrides. Manual screen reader testing is still recommended.

## Cookie consent

`src/lib/consent.ts` configures [vanilla-cookieconsent](https://github.com/orestbida/cookieconsent) (MIT).

| Category | Default | What it covers |
| --- | --- | --- |
| Strictly necessary | Always on | `beetles_consent` cookie that stores the choice (6 months) |
| Analytics | Off | Google Analytics, only if `VITE_GA_MEASUREMENT_ID` is set at build time (not set today) |
| Marketing | Off | Nothing in use today |

- The banner offers Accept all, Reject non-essential (equal weight) and Manage preferences, and links to `/cookies` and `/privacy`.
- "Cookie settings" in the footer reopens the preferences at any time; withdrawing analytics disables it and clears `_ga` cookies.
- To gate another third-party script, add it as `<script type="text/plain" data-category="analytics" src="...">` and the CMP runs it only after consent.
- Fonts are self-hosted (`@fontsource-variable`), so no request goes to Google Fonts.
- Bump `revision` in `consent.ts` whenever categories or services change, so visitors are asked again.

## Legal pages

| Route | Source |
| --- | --- |
| `/privacy` | `src/content/legal/privacy.html` |
| `/terms` | `src/content/legal/terms.html` |
| `/cookies` | `src/content/legal/cookies.html` |
| `/childsaftey` | `src/pages/ChildSafetyContent.tsx` |

The privacy, terms and cookie pages are generated from the October 23, 2025 drafts (`.docx`). Word list numbers were resolved with LibreOffice and baked in, so section numbers match the documents' own cross references. The drafts still contain blanks (contact email, mailing address, the privacy "Last Updated" date); fill them in directly in the HTML files above. Vercel rewrites for these routes are in `vercel.json`.

## Project structure

```txt
src/
  assets/figma/     artwork exported from the Figma file
  components/       brand pieces, nav, footer, tiles, shader, motion components
  content/legal/    generated legal documents
  lib/              links, layout and motion helpers
  pages/            landing and legal pages
  sections/         landing page sections
  App.tsx           routing by pathname
```

## Local setup

```bash
npm install
npm run dev
npm run build
```
# BeetlesLandingpage
