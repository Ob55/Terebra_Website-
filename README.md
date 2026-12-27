# Terebra Website

Corporate website for **TereBra**: *Quantum wellness from nature to soul.* TereBra restores
African land with indigenous trees and shrubs, safeguards the indigenous knowledge that
comes with them, and carries that wisdom into food, feed and botanical wellness. It does
this through three brands: TereBra AgriServices, TereBra Botanicals and Uzima Farm Shops.

The content follows the *Website Upgrade Brief* and the *Website Strategy and Developer
Reference v2* (both 8 Dec 2026). **Nothing goes live until the client signs off**: see
[`docs/sign-off.md`](docs/sign-off.md) for every item that needs confirming first.

## Developer

**Brian Mwangi**

## Tech stack

A deliberately light front-end stack — no framework runtime beyond React. The shop's prices,
stock, orders and M-Pesa payments live in the Terebra ERP, a separate project.

| Concern   | Choice                          |
| --------- | ------------------------------- |
| Build     | [Vite](https://vitejs.dev)      |
| UI        | React 18 (JavaScript / JSX)     |
| Routing   | react-router-dom (client-side)  |
| Styling   | Tailwind CSS + design tokens    |
| Fonts     | Fraunces (headings) + Work Sans (body), self-hosted via Fontsource |
| Icons     | Inline SVG (no icon dependency) |
| Motion    | CSS transitions + IntersectionObserver (no animation library) |

## Getting started

```bash
npm install
npm run dev        # start the dev server (http://localhost:5173)
npm run build      # production build → dist/
npm run preview    # preview the production build locally
```

## Environment variables

Copy `.env.example` to `.env` and set:

| Variable             | Purpose                                                                 |
| -------------------- | ----------------------------------------------------------------------- |
| `VITE_FORM_ENDPOINT` | Endpoint that receives form submissions (e.g. a Formspree/Getform URL). |
| `VITE_SHOP_API_URL`  | Address of the Terebra ERP that runs the shop. Unset = shop closed. See [`docs/shop.md`](docs/shop.md). |

If unset, forms validate and show a friendly "captured, delivery not wired up" notice
instead of making a network request — handy in development. See
[`docs/forms.md`](docs/forms.md).

## Project structure

```
src/
  main.jsx            # entry — mounts <App/> inside <BrowserRouter>
  App.jsx             # routes
  index.css           # Tailwind layers + base styles
  components/         # shared UI primitives (Button, Card, Field, Navbar, Footer, …)
    icons/Icons.jsx   # inline SVG icon set
  hooks/
    useFormSubmit.js  # shared form validation + submission logic
    useReveal.js      # scroll-reveal observer (+ prefers-reduced-motion helper)
    useSlideshow.js   # hero photo rotation (pauses when hidden / reduced motion)
    useSeo.js         # per-route <title>, description, canonical and OG tags
  data/               # page copy & datasets
    site.js           # pageMeta, contact details, WHATSAPP_URL, BOTANICALS_URL
    pillars.js        # the seven pillars of the 360° approach
    brands.js         # the three brands + adopted brand language
    knowledge.js      # Knowledge Keepers figures, timeline, Knowledge Centre
    consultancy.js    # consultancy services
    uzima.js          # Uzima Collection tea names (public names only)
    enquiryTypes.js   # contact-form routing types
    kenyaGeo.js       # real Kenya county geometry + lon/lat projection
    heroImages.js     # hero slideshow manifest and credits
  shop/               # cart state, ERP calls and shop UI (docs/shop.md)
  pages/              # one file per route
public/
  logo.png            # supplied wordmark (light backgrounds)
  logo-light.png      # same mark, white text, for the forest-green footer
  hero/               # the photographs that cycle behind the hero (+ CREDITS.txt)
  pillars/            # placeholder photos for the seven pillar sections (+ CREDITS.txt)
  photos/             # placeholder photos for Land restoration, Knowledge Keepers, Home (+ CREDITS.txt)
  hero-field.jpg      # farm photo from the mockup — source for og-image.jpg
  og-image.jpg        # 1200×630 social preview card
  favicon.ico (16/32/48), favicon.png (96), icon-192.png, icon-512.png, apple-touch-icon.png
  robots.txt, sitemap.xml
  _headers            # security headers for static hosting
  _redirects          # SPA fallback for client-side routing
```

## The 360° loop

`src/components/PillarLoop.jsx` draws the seven pillars as one SVG ring with seven
equal segments. Each segment is a real link to its section on `/360-approach`
(`#restore` … `#renew`), reachable by keyboard and labelled for screen readers. The
centre echoes whichever stage is hovered or focused. The ordered list beside the ring is
the visible text equivalent. Pillar wording lives in `src/data/pillars.js`.

## The map

The project-sites map on `/land-restoration` draws Kenya from real geometry, not a decorative silhouette:

- County outlines come from **geoBoundaries gbOpen KEN ADM1** (public domain),
  simplified and projected into `src/data/kenyaGeo.js`. Regenerate that file
  only if the source data changes.
- Sites and assessment areas carry real coordinates (geocoded via OpenStreetMap
  Nominatim) in `src/data/locations.js`, and `project(lon, lat)` places them —
  no hand-positioned pins. Move a site by editing its coordinates.

## Motion

Motion is hand-rolled — no animation library. One easing curve and four
durations are declared as CSS custom properties in `src/index.css`
(`--ease-out`, `--dur-micro|ui|section|hero`) and everything else reuses them:

- `<Reveal>` fades and rises content the first time it enters the viewport.
- The hero runs a staggered entrance on mount, with the photograph on a slow
  scroll parallax.
- The navbar condenses on scroll and shows a reading-progress line, the 360 loop
  highlights the focused stage, and cards lift on hover.

Everything is suppressed under `prefers-reduced-motion: reduce` — content stays
visible and in place.

## Pages

| Route                | Page                                                         |
| -------------------- | ------------------------------------------------------------ |
| `/`                  | Home: hero, 360 loop, philosophy, three brands, Dr Githae, next steps |
| `/about`             | Our story: mission, values, brand language, manifesto          |
| `/360-approach`      | The seven pillars, one anchored section each                  |
| `/land-restoration`  | Restoration services, nurseries, project-sites map, enquiry form |
| `/consultancy`       | Consultancy services, each with an enquiry button              |
| `/knowledge-keepers` | Dr Jack Githae, timeline, Indigenous Knowledge Centre (**draft, needs consent**) |
| `/our-brands`        | TereBra AgriServices, TereBra Botanicals, Uzima Farm Shops     |
| `/agriservices`, `/botanicals`, `/uzima` | One landing page per brand, linked from the hero |
| `/shule`             | Courses and the AI assistant (see `docs/shule-wellness.md`)   |
| `/wellness`          | Activities, centres and booking requests                      |
| `/shop`              | The Uzima teas: prices and "Add to cart" when the shop is open, waitlist until then |
| `/cart`, `/checkout`, `/order` | Cart, M-Pesa checkout and order status (not indexed; see `docs/shop.md`) |
| `/impact`            | Off for now: redirects to `/about` until figures are verified  |
| `/contact`           | Routed enquiry form (`?type=consultancy` etc. preselects)      |
| `/consultation`      | "Book a consultation" landing page (shared nav, short footer)  |
| `/privacy`           | Privacy policy (text in `src/data/privacyPolicy.js`)         |
| `/terms`             | Terms of use (**draft**)                                       |
| `/credits`           | Photography and map-data attribution                          |

Old routes are permanently redirected (in `vercel.json` and `public/_redirects`):
`/platform` and `/services` → `/consultancy`, `/where-we-work` → `/land-restoration`,
`/scoping-call` → `/consultation`, `/products` → `/shop`.

A WhatsApp click-to-chat button (`src/components/WhatsAppButton.jsx`) sits on every page.

## Documentation

- [`docs/design-system.md`](docs/design-system.md) — colours, type, spacing, components.
- [`docs/forms.md`](docs/forms.md) — how form submission works and how to wire a backend.
- [`docs/shop.md`](docs/shop.md) — how the shop works, and how to open and close it.
- [`docs/deployment.md`](docs/deployment.md) — deploying to a static host.
- [`docs/sign-off.md`](docs/sign-off.md) — **launch gate**: every claim, figure and decision awaiting client confirmation.

## Before launch

The full checklist is [`docs/sign-off.md`](docs/sign-off.md). The technical items:

- **Domain**: the site is `https://www.terebra.africa`. `SITE_URL` in
  `src/data/site.js`, `index.html`, `public/robots.txt` and `public/sitemap.xml` all
  point there; change all four together if it ever moves. When routes change,
  regenerate the sitemap from `pageMeta` so the two match.
- **Botanicals link**: set `BOTANICALS_URL` in `src/data/site.js` once the consumer
  shop has an address. Until then, product buttons become waitlist enquiries.
- **Forms**: set `VITE_FORM_ENDPOINT`. Every submission includes `enquiry_type`.
- **Legal pages**: `/privacy` and `/terms` have no placeholders left; both
  need review by someone qualified.
- **Photography**: the hero uses openly licensed placeholders (see
  `public/hero/CREDITS.txt` and `/credits`).
  Every other photo is a credited Commons placeholder rendered by `Photo`
  (`src/data/pillarPhotos.js`, `src/data/sitePhotos.js`). To swap a hero image, export it at 1600×900 and 800×450 as WebP
  **under 300 KB each**, save as `public/hero/<slug>-1600.webp` and `-800.webp`, update
  `src/data/heroImages.js`, and re-check hero text contrast.
- **Analytics**: none is installed, so this site sets no cookies and needs no consent
  banner. Adding analytics changes both, plus the privacy policy and the CSP.
