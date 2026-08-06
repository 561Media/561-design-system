# 561 Media Design System

The house design system for 561 Media, a full-service digital agency in Boca Raton, FL.
Live brand guide: https://www.561media.com/brandguide

The system is called **Dossier v2** (approved 7/14/2026, published 7/28/2026). It is
editorial and print-inspired: cream graph-paper grounds, full-bleed navy bands,
oversized condensed uppercase display type, cobalt bold-italic accents, and die-cut
square stickers with white borders and a slight tilt.

This repo is the single source of truth. It is deliberately standalone so the system
can be consumed without pulling in unrelated site or client assets.

---

## What is here

```
css/
  sticker.css          base layer: backgrounds, display type, stickers, footer rule
  dossier.css          document/page layer, all classes dz- prefixed
  dossier-reveal.js    scroll-reveal script, includes the required safety sweep
templates/
  proposal-starter.html   complete self-contained proposal. Duplicate, swap [TOKENS], ship
  dossier-snippets.html   inline SVG doodles and canonical markup skeletons
  sample-report.html      the approved Signal Report. The canonical reference render
docs/
  brand-guide-v2.html     the full 9-section brand guide, self-contained
  motion.md               motion and animation rules
logos/
  logo-horizontal / logo-stacked, plus white and reversed variants
  561-mark and 561-badge marks at @2x
```

Load order matters:

```html
<link rel="stylesheet" href="https://use.typekit.net/vmt1ngp.css">
<link rel="stylesheet" href="css/sticker.css">
<link rel="stylesheet" href="css/dossier.css">
<script src="css/dossier-reveal.js" defer></script>
```

---

## Typography

The display face is **Obviously Narrow**, served from Adobe Typekit kit `vmt1ngp`.

```html
<link rel="stylesheet" href="https://use.typekit.net/vmt1ngp.css">
```

The kit ships **400 and 700 only, no 900**, so 700 is our black weight.

Never use Barlow, Barlow Condensed, Degular, or Inter. Those belong to the retired v1
system. Any render that silently falls back to one of them is wrong and should fail QA.
Because the face is Typekit-hosted there is no font file to vendor. Branded work must
render through a browser that can load the kit, not through a canvas library that will
substitute a fallback.

---

## Palette

| Token | Hex | Use |
|---|---|---|
| Navy | `#1a3648` | primary ink, full-bleed bands |
| Orange | `#EC6A2A` | the action. Primary CTA, footer URL |
| Amber | `#ff8400` | secondary warm accent |
| Sky | `#54baf8` | light accent on navy |
| Blue | `#2d6b97` | supporting mid tone |
| Cobalt | `#2540ff` | italic accent words, stamps |
| Lime | `#c2f53f` | sticker fill, stamps |
| Cream | `#f1f1e6` | page ground |
| Brick | `#b3311d` | errors on light surfaces only |
| Brick light | `#ff9b85` | errors on navy surfaces only |

Brick exists so orange never has to mean two things. Orange means "this is the action"
and can never also mean "this is wrong." Brick is for errors and warnings only, never
decorative, never a border tint, never a hover. Always pair it with an icon and words,
since color alone is not a signal.

Cobalt and lime have no CMYK equivalent. Both sit outside the process gamut and need a
Pantone or a substitution rule before any print run.

---

## Hard rules

- **Zero rounded corners.** Every corner is square. No pills, no ovals, no radius on
  buttons, inputs, cards, or images.
- **No eyebrows, no uppercase micro-labels** above a heading. Use a bold inline lead-in
  inside the paragraph instead.
- **No em dashes** anywhere, in copy or in on-design text. Use a period, a colon, or a
  middle dot.
- **No gradients, no glassmorphism.** Those were the retired v1 system.
- **The stamp is square**, 124x124 with a 5px white border, cobalt or lime. Never a
  circular seal.

---

## Class layers

`sticker.css` is the base: `.graph-paper`, `.graph-grid`, `.sk-headline`, `.sk-accent`,
`.sk-kicker`, `.stk` plus a color class, tilt helpers `.tilt-l` / `.tilt-r`, and
`.sk-foot` / `.sk-url`.

`dossier.css` layers on top, everything `dz-` prefixed so the two never collide:
`.dz-band`, `.dz-card`, `.dz-stamp`, `.dz-btn` and variants, `.dz-field` / `.dz-input` /
`.dz-textarea` / `.dz-select` / `.dz-label` / `.dz-hint` / `.dz-error`, `.dz-nav`,
`.dz-panel`, `.dz-check`.

Color inside a band comes from an **inheriting ink context**, the custom properties
`--dz-ink`, `--dz-ink-contrast`, and `--dz-focus`, which reset on light surfaces. Do not
use descendant overrides like `.dz-band X`. Those render cream-on-cream the moment a
white `.dz-card` sits inside a navy band.

---

## The hybrid rule

Hero and marketing moments go full sticker-collage. Dense data, tables, and pricing stay
clean: graph-paper background, condensed headers, and at most one sticker accent, so the
content stays legible.

---

## Motion

Scroll reveal runs on IntersectionObserver **plus a safety sweep**. An observer alone
strands sections that are hidden on a deep link. Keep the sweep.

Every hide-state is gated behind `html.js`, set by an inline script in `<head>` before
paint, so no-JS clients and crawlers see the full content. Everything respects
`prefers-reduced-motion`. Full detail in `docs/motion.md`.

---

## QA gate

Check every build at 375, 768, and 1440. No horizontal scroll at any width. Confirm the
display face actually resolved to Obviously Narrow rather than a fallback, and confirm
zero rounded corners.

---

## Signature moves

Full-bleed cream and navy band rhythm. Collage covers built from an outline numeral, a
tilted sticker and tape cluster, and hand-drawn doodle arrows. Display-scale verdict
statements with cobalt italic chips on cream. Editorial-spread cards with ghosted rank
numerals and tilted square stamps. Taped note panels. A vertical edge label.

---

## Open items

- CMYK or Pantone substitutions for cobalt and lime.
- Logo clear-space and minimum-size figures need sign-off.
- Vector `.ai` logo masters live on the company Drive, not in this repo. Only raster
  exports are included here.
