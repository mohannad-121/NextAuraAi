# NextAura redesign — notes

## Point of view (decided before any code)

**"A two-person workshop that ships."** The site should read like a well-kept studio notebook,
not like a product launch. That means:

- **Paper and ink, not space.** Warm paper base, near-black ink, one accent. No video
  backgrounds behind text, no gradients-as-decoration, no glass.
- **Type does the work.** A characterful serif for display, a sober sans for reading, and an
  Arabic face from the *same* family as the sans so bilingual pages feel like one voice.
- **Show the thing.** Real screenshots of shipped sites, the founders' real photos, real stack
  names. Where an asset doesn't exist yet, a visibly marked `TODO` box — never stock art.
- **Uneven rhythm on purpose.** Narrow text columns next to full-bleed work, numbered
  case-study rows instead of card grids, one dark band (contact + footer) to close the page.
- **Motion is rare.** Hover/focus states and the FAQ disclosure. Nothing fades in on scroll.
  Everything respects `prefers-reduced-motion`.

### Type

| Role | Face | Why | Licence / delivery |
| --- | --- | --- | --- |
| Display | **Fraunces** (variable, opsz + SOFT) | Warm, slightly odd serif — reads "made by people", not "SaaS template" | OFL, `@fontsource-variable/fraunces`, self-hosted, `font-display: swap` |
| Text / UI | **IBM Plex Sans** | Plain, legible, technical without being cold | OFL, `@fontsource/ibm-plex-sans` |
| Arabic | **IBM Plex Sans Arabic** | Designed as Plex's Arabic companion — matching weights and colour | OFL, `@fontsource/ibm-plex-sans-arabic` |

Scale (fluid, `clamp`): `--step--1` 0.84rem → `--step-0` 1rem–1.06rem → `--step-1` 1.2–1.35rem →
`--step-2` 1.5–1.9rem → `--step-3` 1.9–2.8rem → `--step-4` 2.4–4.2rem → `--step-5` 3–6.4rem.
Display tracking `-0.025em`, body measure `65ch`, body line-height 1.6.

### Colour (single `@theme` block in `src/styles.css`)

| Token | Value | Use | Contrast |
| --- | --- | --- | --- |
| `--color-paper` | `#F3EFE6` | page background | — |
| `--color-paper-2` | `#E9E3D6` | quiet panels, placeholders | — |
| `--color-ink` | `#1B1A17` | text on paper, dark band background | 15.2:1 on paper |
| `--color-ink-soft` | `#55524A` | secondary text | 6.8:1 on paper |
| `--color-line` | `#CFC7B6` | hairlines | decorative |
| `--color-accent` | `#A63A0E` (burnt clay) | links, one CTA, focus ring — sparingly | 5.7:1 on paper, 5.1:1 on paper-2 |
| `--color-on-ink` | `#EFEADF` (warm off-white) | text on the dark band | 14.5:1 on ink |
| `--color-accent-on-ink` | `#F08A5D` | accent on the dark band | 7.0:1 on ink |

(Ratios computed with the WCAG 2.x formula; re-checked in the after-audit.)

---

## Audit of `main` @ 3d53d2c (11 Dec 2026)

### Discrepancies with the brief (verify, don't assume)

- **The site is no longer the dark navy "cinematic space" theme.** `main` is a light,
  lavender-grey neumorphic theme (the `conicorn-*` rebuild): video hero in greyscale, pale
  gradients, dark "device" cards, huge gradient `NEXTAURA AI` wordmark. Old dark tokens still
  sit in `styles.css` underneath, overridden by three layers of `conicorn-*.css`.
- **Selected Work has 5 projects, not 1.** `FeaturedProject.tsx` lists NextAura FIT, Let's Bake,
  Arzana Arabia, Al Kamal Restaurant and Tasweq, so "02 / 05" is technically correct — the
  carousel just starts on index 1, which looks like a bug. Counters will be derived from data
  regardless.
- **animejs is only imported by dead components; gsap has one live use** — a 6-line staggered
  fade-in per step in `ProjectRequestModal.tsx` (`gsap.fromTo(".nxa-project-step-animate", …)`),
  trivially replaced by framer-motion, which stays (Nav, chatbot, project modal, reviews).
  `lenis` (smooth scroll) is a fourth motion dependency — removing it too.
- **`tsc --noEmit` has 1 pre-existing error** (`__root.tsx:137`, `errorComponent` props type).
  `vite build` doesn't type-check, so it passes. Not caused by this work; will fix in passing.

### Confirmed problems

1. **About text duplicated**: `DigitalFoundationChapter` renders `copy.first` in an `sr-only`
   span *and* word-by-word in an `aria-hidden` span, with an `aria-label` on the h2 as well.
   Text extraction / crawlers / some screen readers get it twice; the whole paragraph is also an
   `<h2>`.
2. **"NAAعE" garble**: the Multilingual card's decorative art is four absolutely positioned
   glyph nodes (`NA`, `A`, `ع`, `E`). When positioning collapses (text-only render, RTL, narrow
   widths) they read as one bidi-mixed string.
3. **Reviews**: section renders "No ratings yet" + empty-state form for every visitor.
4. **FAQ answers** are re-used marketing strings (`services.body`, step descriptions) — Q1's
   answer repeats the section intro.
5. **Dead code** — all 22 listed components verified unused by import grep, plus 9 that only
   they import: `AICoreVisual`, `DepthIndicator`, `DepthVisuals`, `depthJourneyConfig`,
   `PremiumSectionTitle`, `ProductModule`, `VideoModal`, `ViewportVideo`, `NeuralOrb`.
   (`FitCoachDemo`/`AnimatedCounter` are only used by dead `CaseStudy` — removed too;
   FitCoach appears as a real screenshot instead.)
6. **CSS**: 16,044 lines incl. component CSS — `styles.css` 8,918, `conicorn-rebuild` 1,193,
   `-finishing` 509, `-fidelity` 1,485, `customer-reviews.css` 1,254, `project-request.css`
   2,685. 55 `backdrop-filter`/`blur()` uses, 18 `shadow-[0_0…]` halos in components.
7. **Ambient audio**: `SpaceAmbientAudio` mounted in `__root.tsx` with a floating mute button on
   every page (1.7 MB mp3).
8. **AI tells**: gradient headline text, uppercase eyebrow pill above every heading, 3-up and
   5-up card grids with fake UI art (`LIVE`, `Ready`, `✦`, `NA`), floating tech-logo physics
   field, word-by-word scroll reveal, gradient chat FAB, "ambitious / intelligent / premium /
   seamless" copy, "Two perspectives. One product mindset." fragment headlines.
9. **Weight**: hero video 2.4 MB autoplay; project images are 7–10 MB PNGs (`lets-bake.png`
   7.3 MB, `saudi.png` 9.6 MB); Google Fonts CSS loads 5 families incl. Berkshire Swash & Exo 2.
10. **Small tap targets**: 25–28 links/buttons under 44 px at every width (social icons, carousel
    dots, footer links, language switcher).

### Things that are fine

- No horizontal scroll at 375 / 768 / 1280 / 1440. One `h1`. No console errors.
- Build, lint (0 errors, 8 warnings), `test:pricing` (8/8) all pass.

### Baseline Lighthouse (mobile, live site, 11 Dec 2026)

| Perf | A11y | Best practices | SEO | LCP | TBT | CLS | Weight |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 37 | 96 | 100 | 100 | 4.9 s | 3,200 ms | 0.025 | 3.2 MB |

Screenshots: `docs/redesign/before-*.png` (full page at 375/768/1280/1440, per-section at
375 and 1440).

---

## Content TODOs (need real input — never invented)

Tracked as `[TODO: …]` in the code; collected here as they're added.
