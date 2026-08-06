# 561 House Motion Spec

Motion is a system, not a per-project improvisation. Pick a tier at brief time, apply the house defaults, match timing to a live motion reference.

The single most common failure: a build gets "add some subtle animation" and ends up with fade-ins on everything at the same duration. That reads cheaper than no motion at all.

---

## The three tiers

Tier is set in the design brief and follows the craft dial. Never mix tiers within one site.

### Tier A: Editorial
For work where the site IS the credibility argument. Brand rebuilds, premium services, anything sold on taste before price.
561 examples: Elysee Homes, Above Private Aviation, the aviation bundle, Secure Prime, K-Rain market leadership, 561media.com, AI offer pages.

- Scroll-scrubbed sequences and sticky section pinning (GSAP ScrollTrigger)
- Image reveals via `clip-path` inset, not opacity
- Text reveals by line or word with mask overflow, staggered
- Horizontal-scroll or pinned-panel section, at most ONE per site
- Cursor-aware states on interactive media
- Route/page transitions
- Counts and stats that animate on entry, once, never on re-scroll

### Tier B: Elevated  (default for most client work)
Craft ceiling stays high, structure stays conventional. This is where the majority of 561 builds land.

- Staggered scroll-reveal on section entry (translateY 16-24px + opacity)
- Parallax-lite on media only, max 8% travel
- Real hover craft on cards, buttons, links (not a generic shadow bump)
- Nav shrinks or changes state on scroll direction, never disappears
- Accordion/tab transitions with height interpolated via transform where possible
- Optional: one signature moment. A single element that does something memorable. Pick it deliberately.

### Tier C: Clean
Conversion-first local service and lead-gen. Motion must never delay the offer.
561 examples: Caldwell Roofing, Home Choice Plumbing, DJ's Air Conditioning, Clown Around.

- Entrance fade-up on first viewport ONLY, everything below the fold renders static
- Hover states on interactive elements
- Form field focus states
- Nothing else. No parallax, no scroll-scrub, no pinning, no counters.

---

## House defaults (all tiers)

### Timing
| Use | Duration | Easing |
|---|---|---|
| Hover / focus / press | 120-180ms | ease-out |
| UI state (menu, accordion, tab) | 200-300ms | ease-out |
| Section reveal on scroll | 400-600ms | ease-out (`cubic-bezier(0.16, 1, 0.3, 1)`) |
| Page / route transition | 300-500ms | ease-in-out |
| Exit / dismiss | 150-200ms | ease-in |

Entrances ease OUT. Exits ease IN. Exits are always faster than entrances.

### Stagger
- 40-60ms between siblings
- Never chain more than 6 items. Item 7+ animates with item 6.
- A 12-card grid staggers by row, not by card.

### Properties
- Animate `transform` and `opacity` only.
- Never animate `width`, `height`, `top`, `left`, `margin`, `padding`, or `box-shadow` on scroll or hover.
- `clip-path` is allowed for reveals (Tier A/B) but test on Safari.
- Add `will-change` only on elements actively animating, and remove it after.

### Scroll behavior
- Reveal triggers fire once. No re-animating on scroll-up.
- Trigger point: element enters at 85% of viewport height, not 100%.
- Never scroll-jack. The user's scroll input maps 1:1 to page travel, except inside an explicit Tier A pinned sequence.
- No intro/preloader animation gating content. If an asset needs loading, show the layout.

### Things that never move
- Primary nav
- The primary CTA
- The phone number on any local-service site
- Anything above the fold on a Tier C build after initial entrance

### Accessibility
`prefers-reduced-motion: reduce` is honored at build time, not retrofitted:

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

Reduced-motion must still show all content. Reveal animations resolve to visible, never stay at opacity 0.

### Bans
- Nothing bounces unless the brand is explicitly playful (Clown Around is the only current candidate)
- No `ease-in-out` on entrances. It reads sluggish.
- No duration over 800ms on anything the user is waiting on
- No infinite loops except a deliberate marquee or a loading state
- No animation on the first paint of a Tier C page hero above the CTA
- No spring physics on scroll-driven motion

---

## The motion reference (this is the important part)

Screenshots carry zero motion information. A motion reference must be a **live URL**, optionally plus a screen recording.

In the brief, one slot:

```
Motion ref: [live URL] — take: [what specifically, e.g. "the nav state change
on scroll direction and the card hover lift, not the page transitions"]
```

Before building, open the reference and read the actual implementation: easing curves, durations, what triggers on scroll versus hover, transform-based or layout-thrashing, how the nav behaves. Write the numbers into the brief. "Match ref-motion" is not a spec. "160ms ease-out translateY(-4px) with a 1px border color shift" is.

---

## Related

- `emil-design-eng` skill: easing choice, duration budgets, gesture feel, transform performance
- `apple-design` skill: springs, interruptible transitions, physicality
- `animation-vocabulary` skill: naming an effect you can describe but not name
- `gsap-developer` agent: Tier A implementation
- `scroll-world` skill: the full scroll-scrubbed fly-through option (Tier A extreme)
