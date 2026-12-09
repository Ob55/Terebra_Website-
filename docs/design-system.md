# Design system

Follows the TereBra Brand Book and the Website Strategy and Developer Reference v2 (8 Dec 2026). All tokens live in
[`tailwind.config.js`](../tailwind.config.js); use the Tailwind classes rather than raw
hex values so the system stays consistent.

## Layout principle

Content sits in a **wide max-width container** (`max-w-container`, 2000px) with fluid
gutters (`px-5 → 2xl:px-20`) and stays **left-aligned inside it**. The measure is
deliberately wide so a large monitor does not leave a centred column floating in the
middle of the screen; text blocks cap their own width instead, so nothing stretches
past a readable line length:

- headings `max-w-3xl`, section intros `max-w-xl`, hero copy `max-w-xl`
- two-column sections push their halves to the two edges (`justify-self-end` plus a
  hairline rule), rather than sitting side by side in the centre

Sections are **asymmetric by default** so the measure is occupied edge to edge rather
than reading as one narrow column:

- `SectionHeading` splits into title (left) and intro or action (right), divided by a
  hairline rule.
- The hero is full-bleed photography with the copy on the left gutter and a supporting
  panel on the right edge. The green is a scrim, not a panel: a horizontal
  `from-forest/90 → via-forest/45 → to-forest/10` gradient plus a vertical vignette,
  so the photographs carry the band and the type still clears AA contrast.
- `CTABand` puts the headline left and the button right.

Nothing on the site is centre-aligned except the 404 page.

## Colour

| Token          | Hex       | Brand name     | Use                                          |
| -------------- | --------- | -------------- | -------------------------------------------- |
| `forest`       | `#1F3D2B` | Forest         | Anchor colour: dark bands, footer, buttons   |
| `forest-800`   | `#24452F` |                | Cards inside dark bands, loop segments        |
| `brand`        | `#7AC943` | TereBra green  | Primary CTA; accent on Forest (5.8:1)        |
| `brand-700`    | `#4A8A25` |                | Icons and graphics on light (≥3:1)           |
| `brand-800`    | `#3D7420` |                | Green **text** on white/ivory (5.6 / 5.1:1)  |
| `gold`         | `#C8A24A` | Savannah gold  | Accents on Forest (4.9:1), loop arrows       |
| `soil`         | `#8B4A2B` | Soil           | Warm accent text on ivory (6.1:1)            |
| `ochre`        | `#C98B2E` | Ochre          | Reserved accent                              |
| `ink`          | `#2B2B2B` | Charcoal       | Headings                                     |
| `body`         | `#5E6158` |                | Body text (6.3:1 on white)                   |
| `muted`        | `#F7F3EA` | Warm ivory     | Alternate section fill                       |
| `line`         | `#E6E0D2` |                | Warm hairlines                               |
| `badge-bg/fg`  | `#E8F3DD` / `#3D7420` |    | Status pills, icon chips                     |

Keep the palette to these tokens. Derive new shades with `oklch()` if ever needed —
don't introduce new hues.

**Contrast rule:** `brand`/`brand-600` are too light for text on white (2.1:1). Use
`brand-800` for small green text, `brand-700` for icons and other non-text graphics,
and the full `brand` only on the forest-green bands, where it reaches 9.8:1.

## Typography

- **Headings:** Fraunces (400/600, plus italic for emphasis such as *Renew life.*),
  `font-display`, semibold, tight leading. Sentence case for taglines.
- **Body:** Work Sans (400/500/600), `font-sans`.
- Both self-hosted via `@fontsource/fraunces` and `@fontsource/work-sans`, so the CSP's
  `font-src 'self'` still holds.
- **Spelling:** TereBra, TereBra AgriServices, TereBra Botanicals, Uzima Farm Shops.
- **Body:** 14–16px, `text-body`, relaxed leading.
- Type-scale contrast between h1 and body is intentionally large (≈3×).

## Motion

Tokens live on `:root` in `src/index.css`: one easing curve (`--ease-out`) and four
durations — `--dur-micro` 160ms (hover/press), `--dur-ui` 240ms (state change),
`--dur-section` 620ms (scroll reveals), `--dur-hero` 900ms (hero beats). Tailwind
exposes them as `ease-soft`, `duration-micro` and `duration-ui`.

Patterns:

- **Entrance** — `<Reveal delay={n}>` fades and rises an element once, on
  intersection. Stagger siblings 60–90ms. Variants: `up` (default), `left`, `right`,
  `scale`, `none`.
- **Hero** — beats run on mount (`.beat` with `--reveal-delay`), not on scroll.
- **Hover** — cards and buttons lift 2–4px with a soft shadow; icon chips scale.
- **Feedback**: the navbar condenses and draws a reading-progress line; the 360 loop
  fills the hovered or focused segment and echoes it in the centre.
- **Hero slideshow** — frames cross-fade over 1.4s every 6.5s, the active frame drifting
  from `scale(1.02)` to `scale(1.1)`. It holds when the tab is hidden, and shows a single
  still frame (with working dots) under reduced motion. Only the first frame is in the
  markup on load; the next mounts on `requestIdleCallback`, so the first view costs one
  photograph rather than four.

**Type over photography:** the hero scrim is tuned so the copy clears WCAG AA against the
brightest frame — measured at the rendered pixels, the headline sits at ~11:1 and the body
copy at ~4.8:1. If you change the scrim or swap in lighter photographs, re-measure before
shipping.

Every one of these is disabled under `prefers-reduced-motion: reduce`; content stays
visible and in place. Animate `transform` and `opacity` only, and batch scroll reads in
a `requestAnimationFrame` (see the scroll handler in `Navbar`).

## Shape & elevation

- **Radius:** `rounded-card` (14px) for cards/panels; `rounded-full` for pill buttons.
- **Borders:** 1px `line` on light cards; `white/10` on dark cards.
- **Shadow:** subtle `shadow-card` on hover only; the design is mostly flat.

## Components

Reusable primitives in `src/components/`:

- `Button` — pill; variants `primary` / `dark` / `outline` / `ghostLight`; renders a
  router `Link`, external `<a>`, or `<button>` from its props.
- `Container` / `Section` — layout + vertical rhythm; `Section` tones: default / muted / forest.
- `SectionHeading` + `Eyebrow` — left-aligned section header with green eyebrow label.
- `Card`, `BrandCard`, `Badge`, `Field`, `CTABand`, `KenyaMap`, `Prose`, `Timeline`.
- `PillarLoop`: the 360° loop (see README).
- `Photo`: credited photograph (responsive image + caption with the photographer and
  licence). Entries live in `src/data/pillarPhotos.js` and `src/data/sitePhotos.js`.
- `HealthDisclaimer`: required on product and Knowledge Keepers pages.
- `WhatsAppButton`: fixed click-to-chat, mounted in `Layout` and on `/consultation`.
- `ContactForm` (routed by `enquiry_type`), `ConsultationForm`, `ConsentCheckbox`.
- `Logo` — renders `public/logo.png`; `tone="light"` swaps in `logo-light.png` for dark
  bands.
- `Reveal` — the scroll-entrance primitive. `HeroSlideshow` — the hero's photo stack.
- `KenyaMap` — real county geometry with sites plotted from coordinates.

When adding UI, compose these rather than re-styling from scratch, so new sections are
indistinguishable from the originals.
