---
title: "feat: Rebuild TereBra website as wellness enterprise with five doors"
type: feat
status: active
date: 2026-12-27
origin: docs/brainstorms/2026-12-27-terebra-website-v3-requirements.md
---

# Rebuild TereBra website as a React/Vite wellness enterprise

## Overview

Replace the 7-page static HTML site at terebraagri.co.ke with a React/Vite SPA at terebra.africa. The site presents TereBra as one wellness enterprise with five doors: AgriServices, Uzima Farm Shops, Botanicals, TereBra Wellness, and TereBra Shule. The shop integrates with the existing ERP at erp-system.terebra.africa via its /api/shop/* endpoints. The approved artifact preview and strategy document v3.0 are the visual and content specifications.

## Problem Statement

The current site presents only "Terebra Agri Services" as an agricultural company. TereBra has evolved into a wellness enterprise with herbal teas, farm shops, wellness activities, and educational courses. The site must reflect this, put a clear offer first, and connect to the ERP for online orders and M-Pesa payments.

## Proposed Solution

Build a new React/Vite SPA in the same repository, replacing the `site/` static files. Use react-router-dom for client-side routing. The design system uses Fraunces + Work Sans fonts and a new earth-toned palette. The shop calls the ERP's existing API (CORS already defaults to terebra.africa). Deploy to Vercel at terebra.africa.

## Technical Approach

### Architecture

```
Terebra_Website/
├── index.html                    # Vite entry point
├── vite.config.js
├── package.json
├── vercel.json                   # Deployment config (replaces site/vercel.json)
├── public/
│   ├── robots.txt
│   ├── sitemap.xml
│   ├── logo.png                  # Header logo
│   ├── logo-light.png            # Footer logo (light version)
│   ├── hero/                     # Hero images (from artifact)
│   ├── photos/                   # Site photographs (from artifact)
│   ├── pillars/                  # 7 pillar images (from artifact)
│   ├── products/                 # Tea jar photos (from artifact)
│   └── packs/                    # 7 tea pack photos (from artifact)
├── src/
│   ├── main.jsx                  # React entry, router setup
│   ├── App.jsx                   # Layout wrapper (Nav + Outlet + Footer + WhatsApp)
│   ├── index.css                 # Global styles, design tokens, base typography
│   ├── components/
│   │   ├── Navbar.jsx            # Sticky nav with dropdown menus, cart icon, mobile hamburger
│   │   ├── Footer.jsx            # Dark footer with five-column layout
│   │   ├── HeroSlideshow.jsx     # Hero with crossfade images and glass card
│   │   ├── DoorCards.jsx         # Five-door card row (reused on Home + Shop)
│   │   ├── PillarWheel.jsx       # 360° circular diagram (SVG)
│   │   ├── PillarCards.jsx       # Five photo commitment cards
│   │   ├── ActivityCard.jsx      # Wellness event card with details expand
│   │   ├── ProductCard.jsx       # Shop product card (tea, seedling, etc.)
│   │   ├── CartDrawer.jsx        # Slide-out cart panel
│   │   ├── CheckoutFlow.jsx      # M-Pesa STK Push checkout
│   │   ├── ContactForm.jsx       # Contact form with type routing
│   │   ├── ConsultationForm.jsx  # Booking form
│   │   ├── WhatsAppButton.jsx    # Floating WhatsApp CTA
│   │   ├── ScrollReveal.jsx      # IntersectionObserver animation wrapper
│   │   ├── SEO.jsx               # react-helmet-async wrapper for per-page meta
│   │   └── icons/                # SVG icon components
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── about/
│   │   │   ├── OurStory.jsx
│   │   │   ├── ThreeSixty.jsx    # 360° approach full page
│   │   │   ├── KnowledgeKeepers.jsx
│   │   │   └── OurBrands.jsx
│   │   ├── explore/
│   │   │   ├── AgriServices.jsx
│   │   │   ├── UzimaFarmShops.jsx
│   │   │   ├── Botanicals.jsx
│   │   │   ├── Wellness.jsx      # Activity calendar with filters
│   │   │   └── Shule.jsx         # Courses + gated AI assistant placeholder
│   │   ├── services/
│   │   │   ├── LandRestoration.jsx
│   │   │   ├── Consultancy.jsx
│   │   │   └── BookConsultation.jsx
│   │   ├── Shop.jsx              # Five-tabbed shop page
│   │   ├── Checkout.jsx          # Order confirmation + M-Pesa status polling
│   │   ├── Contact.jsx
│   │   ├── Privacy.jsx
│   │   ├── Terms.jsx
│   │   └── NotFound.jsx
│   ├── data/
│   │   ├── site.js               # Brand copy, taglines, company info
│   │   ├── nav.js                # Navigation structure with dropdowns
│   │   ├── pillars.js            # 7 pillars with workstream mapping
│   │   ├── doors.js              # Five doors: label, name, description, path, icon
│   │   ├── teas.js               # 7 teas: slug, publicName, meaning, description
│   │   ├── wellness.js           # Activities data (dates, details, filters)
│   │   ├── courses.js            # Shule subject list
│   │   ├── services.js           # AgriServices six services
│   │   ├── enquiryTypes.js       # Contact form type routing
│   │   └── brands.js             # Brand hierarchy for Our Brands page
│   ├── shop/
│   │   ├── api.js                # Fetch wrappers for ERP /api/shop/* endpoints
│   │   ├── cart.js               # Cart state (React context + localStorage)
│   │   ├── useCheckout.js        # M-Pesa STK Push flow hook
│   │   └── useOrderStatus.js     # Polling hook for order/[key]
│   └── hooks/
│       ├── useScrollReveal.js    # IntersectionObserver hook
│       └── useSEO.js             # Page-level meta tag hook
└── docs/                         # Existing docs (unchanged)
```

### Key Libraries

| Library | Purpose |
|---------|---------|
| react, react-dom | UI framework |
| react-router-dom | Client-side routing |
| react-helmet-async | Per-page meta tags for SEO |
| @fontsource/fraunces | Fraunces font (self-hosted) |
| @fontsource/work-sans | Work Sans font (self-hosted) |

No CSS framework. Custom CSS with variables matching the v3 palette. No state management library beyond React context for the cart.

### Design Tokens (from origin: strategy doc section 07)

```css
:root {
  --forest: #1F3D2B;
  --green: #7AC943;
  --ivory: #F7F3EA;
  --gold: #C8A24A;
  --soil: #8B4A2B;
  --charcoal: #2B2B2B;
  --white: #FFFFFF;
  --radius: 24px;
  --radius-sm: 14px;
  --font-heading: 'Fraunces', Georgia, serif;
  --font-body: 'Work Sans', -apple-system, sans-serif;
}
```

### ERP Shop API Integration

The ERP at erp-system.terebra.africa exposes 6 endpoints (see origin: ERP research). CORS defaults to terebra.africa already.

| Website action | ERP endpoint | Method |
|----------------|-------------|--------|
| Load shop catalogue | /api/shop/catalogue | GET |
| Submit enquiry/booking | /api/shop/enquiries | POST |
| Place order + M-Pesa | /api/shop/orders | POST |
| Poll order status | /api/shop/orders/[key] | GET |
| Retry M-Pesa prompt | /api/shop/orders/[key]/pay | POST |
| Submit M-Pesa code | /api/shop/orders/[key]/code | POST |

**`src/shop/api.js`** wraps these with fetch, setting the base URL from `VITE_ERP_URL` (default: `https://erp-system.terebra.africa`).

**Cart state** lives in React context + localStorage. Items are `{ slug, qty }` pairs. The catalogue endpoint provides prices and availability at render time, so the cart always shows current prices.

**Checkout flow:**
1. User fills name, phone, fulfilment (pickup/delivery), optional address.
2. POST to /api/shop/orders with a client-generated UUID key.
3. Redirect to /checkout/[key] which polls /api/shop/orders/[key] every 3s.
4. On state=paid, show receipt number and clear cart.
5. On failure, show reason and offer retry via /api/shop/orders/[key]/pay.
6. Manual code entry via /api/shop/orders/[key]/code for Paybill users.

### Implementation Phases

#### Phase 1: Project scaffold and design system

**Tasks:**
- [ ] Initialize Vite + React project in the repo root (alongside existing `site/`)
- [ ] Install dependencies: react, react-dom, react-router-dom, react-helmet-async
- [ ] Install fonts: @fontsource/fraunces, @fontsource/work-sans
- [ ] Create `index.css` with design tokens, reset, typography, button styles, card styles
- [ ] Create `vercel.json` with rewrites (`/*` to `/index.html`), security headers, caching
- [ ] Create `.env.example` with `VITE_ERP_URL`, `VITE_SHULE_CHAT`, `VITE_SITE_URL`
- [ ] Set up router in `main.jsx` with all route paths
- [ ] Build `Navbar.jsx` with dropdown menus, mobile hamburger, cart icon, sticky scroll behavior
- [ ] Build `Footer.jsx` with five-column layout matching artifact
- [ ] Build `WhatsAppButton.jsx` floating button
- [ ] Build `ScrollReveal.jsx` wrapper component
- [ ] Build `SEO.jsx` component for per-page meta tags
- [ ] Create `src/data/nav.js` with navigation structure
- [ ] Create `src/data/site.js` with brand copy
- [ ] Deploy skeleton to Vercel, confirm terebra.africa serves the app

**Files:** `package.json`, `vite.config.js`, `vercel.json`, `.env.example`, `.gitignore`, `index.html`, `src/main.jsx`, `src/App.jsx`, `src/index.css`, `src/components/Navbar.jsx`, `src/components/Footer.jsx`, `src/components/WhatsAppButton.jsx`, `src/components/ScrollReveal.jsx`, `src/components/SEO.jsx`, `src/data/nav.js`, `src/data/site.js`

**Success:** Nav renders all dropdowns, footer matches artifact, deployed at terebra.africa.

#### Phase 2: Homepage

**Tasks:**
- [ ] Copy image assets from artifact into `public/` (hero, photos, pillars, products, packs)
- [ ] Build `HeroSlideshow.jsx` with nursery photo, tagline, headline, CTAs
- [ ] Build `DoorCards.jsx` with five interactive cards
- [ ] Build Uzima philosophy section (two-column: heading left, body right)
- [ ] Build "Health begins long before illness" section with One Health callout card
- [ ] Build `PillarWheel.jsx` (SVG circular diagram with 7 segments)
- [ ] Build `PillarCards.jsx` (five photo commitment cards)
- [ ] Build Knowledge Keepers teaser (forest photo, stats, CTA)
- [ ] Build farm-to-table section (market photo, three promise statements)
- [ ] Build audience next-steps section (three cards)
- [ ] Build closing CTA section ("Start where you are")
- [ ] Create `src/data/pillars.js` and `src/data/doors.js`
- [ ] Verify responsive layout matches artifact at 360px, 768px, 1440px

**Files:** `src/pages/Home.jsx`, `src/components/HeroSlideshow.jsx`, `src/components/DoorCards.jsx`, `src/components/PillarWheel.jsx`, `src/components/PillarCards.jsx`, `src/data/pillars.js`, `src/data/doors.js`, all `public/` image directories

**Success:** Homepage is visually identical to the artifact preview on desktop and mobile.

#### Phase 3: About pages

**Tasks:**
- [ ] Build Our Story page (origin, mission, vision, values)
- [ ] Build 360° Approach page (full pillar wheel + detailed descriptions)
- [ ] Build Knowledge Keepers page (Dr Githae biography, 56 years, 15 volumes, SAMTECH, FAO, UNDP, KEMRI, Indigenous Knowledge Centre proposal)
- [ ] Build Our Brands page (master brand + three commercial brands + two programmes)
- [ ] Create `src/data/brands.js`
- [ ] Verify all About dropdown links work

**Files:** `src/pages/about/OurStory.jsx`, `src/pages/about/ThreeSixty.jsx`, `src/pages/about/KnowledgeKeepers.jsx`, `src/pages/about/OurBrands.jsx`, `src/data/brands.js`

**Success:** All four About pages render with correct content and navigation.

#### Phase 4: Five door pages (Explore)

**Tasks:**
- [ ] Build AgriServices page (six services, consultation booking CTA)
- [ ] Build Uzima Farm Shops page ("coming soon" with interest registration)
- [ ] Build Botanicals page (seven teas with jar photos, Dr Githae story, health notice)
- [ ] Build Wellness page with activity calendar, type/level filters, expandable event details, registration form
- [ ] Build Shule page with six proposed subjects, "Tell me when courses open" registration, AI assistant placeholder (gated by `VITE_SHULE_CHAT`)
- [ ] Create `src/data/teas.js`, `src/data/wellness.js`, `src/data/courses.js`, `src/data/services.js`
- [ ] Build `ActivityCard.jsx` with expand/collapse for details

**Files:** `src/pages/explore/AgriServices.jsx`, `src/pages/explore/UzimaFarmShops.jsx`, `src/pages/explore/Botanicals.jsx`, `src/pages/explore/Wellness.jsx`, `src/pages/explore/Shule.jsx`, `src/components/ActivityCard.jsx`, data files

**Success:** All five door pages match the artifact. Wellness filters work. Shule assistant stays hidden without env var.

#### Phase 5: Shop and ERP integration

**Tasks:**
- [ ] Build Shop page with five tabbed sections
- [ ] Build `ProductCard.jsx` (handles seedlings, consultations, teas, activities, courses)
- [ ] Build `src/shop/api.js` with fetch wrappers for all 6 ERP endpoints
- [ ] Build `src/shop/cart.js` (React context provider + localStorage persistence)
- [ ] Build `CartDrawer.jsx` (slide-out panel with item list, quantities, total, checkout CTA)
- [ ] Build `CheckoutFlow.jsx` (name, phone, fulfilment, address, consent, submit)
- [ ] Build Checkout page with order status polling and M-Pesa result display
- [ ] Build `src/shop/useCheckout.js` and `src/shop/useOrderStatus.js` hooks
- [ ] Handle all order states: paid, expired, waiting, cancelled, failed, unpaid, checking, code_rejected, code_not_found
- [ ] Manual M-Pesa code entry for Paybill users
- [ ] Enquiry form submissions POST to /api/shop/enquiries
- [ ] Test against ERP sandbox (or local ERP dev server)

**Files:** `src/pages/Shop.jsx`, `src/pages/Checkout.jsx`, `src/components/ProductCard.jsx`, `src/components/CartDrawer.jsx`, `src/components/CheckoutFlow.jsx`, `src/shop/api.js`, `src/shop/cart.js`, `src/shop/useCheckout.js`, `src/shop/useOrderStatus.js`

**Success:** Full cart-to-payment flow works against the ERP. Orders appear in the ERP dashboard. M-Pesa prompts fire on sandbox.

#### Phase 6: Services and Contact

**Tasks:**
- [ ] Build Land Restoration page
- [ ] Build Consultancy page
- [ ] Build Book a Consultation page with form
- [ ] Build Contact page with type-routed form (land, consultation, products, wellness, courses, media, other)
- [ ] Build `ContactForm.jsx` and `ConsultationForm.jsx`
- [ ] Wire form submissions to ERP /api/shop/enquiries endpoint
- [ ] Honeypot spam protection
- [ ] Create `src/data/enquiryTypes.js`

**Files:** `src/pages/services/LandRestoration.jsx`, `src/pages/services/Consultancy.jsx`, `src/pages/services/BookConsultation.jsx`, `src/pages/Contact.jsx`, `src/components/ContactForm.jsx`, `src/components/ConsultationForm.jsx`, `src/data/enquiryTypes.js`

**Success:** All forms submit to the ERP and appear in the ERP notifications. Honeypot blocks spam.

#### Phase 7: SEO, legal, polish, and launch

**Tasks:**
- [ ] Add unique title, description, OG tags per route via SEO component
- [ ] Add Organization JSON-LD structured data
- [ ] Generate sitemap.xml with all routes
- [ ] Update robots.txt for terebra.africa
- [ ] Build Privacy page (updated for bookings, AI assistant mention)
- [ ] Build Terms page
- [ ] Add health notice component for all tea pages
- [ ] Image optimization: responsive srcset, lazy loading, WebP
- [ ] Accessibility audit: keyboard nav, focus states, alt text, contrast, reduced motion
- [ ] Remove old `site/` directory from repo
- [ ] Update git remote if needed
- [ ] Configure Vercel project for terebra.africa domain
- [ ] Update ERP SHOP_ORIGINS if needed (default already includes terebra.africa)
- [ ] Submit sitemap in Google Search Console
- [ ] Test on Chrome, Safari, Firefox, Android WebView

**Files:** `public/sitemap.xml`, `public/robots.txt`, `src/pages/Privacy.jsx`, `src/pages/Terms.jsx`, `src/pages/NotFound.jsx`

**Success:** Lighthouse score 90+ on performance, accessibility, SEO. All pages have correct meta tags. Privacy policy covers bookings. Health notices appear on tea pages.

## Acceptance Criteria

### Functional Requirements

- [ ] All pages from the artifact preview are implemented and visually match
- [ ] Five-door navigation works from hero cards, Explore dropdown, and Shop tabs
- [ ] Shop loads catalogue from ERP and displays current prices
- [ ] Cart persists across page navigations (localStorage)
- [ ] M-Pesa STK Push checkout creates orders in the ERP
- [ ] Order status page polls and shows payment result
- [ ] Manual M-Pesa code entry works for Paybill users
- [ ] Contact and booking forms submit to ERP /api/shop/enquiries
- [ ] Wellness activities filter by type and level
- [ ] Shule AI assistant placeholder is hidden without VITE_SHULE_CHAT env var
- [ ] WhatsApp floating button links to TereBra's number on all pages
- [ ] Mobile layout is fully usable at 360px width

### Non-Functional Requirements

- [ ] Page load under 3 seconds on mid-range Android over 4G
- [ ] Lighthouse performance score 90+
- [ ] WCAG 2.1 AA: contrast, keyboard nav, focus states, alt text
- [ ] Reduced-motion support for all animations
- [ ] SEO: unique meta per page, sitemap, structured data

### Quality Gates

- [ ] All routes render without console errors
- [ ] Cart + checkout flow tested end-to-end against ERP sandbox
- [ ] Responsive layout verified at 360px, 768px, 1024px, 1440px
- [ ] Forms validate required fields and show inline errors
- [ ] No hardcoded medical or health claims on tea pages

## Dependencies and Prerequisites

- ERP at erp-system.terebra.africa must be live with /api/shop/* endpoints accessible
- SHOP_ORIGINS env var on ERP must include terebra.africa (already the default)
- Vercel project must be configured for terebra.africa domain
- Image assets from the artifact preview (hero, photos, pillars, products, packs)
- Logo files (logo.png, logo-light.png) from the artifact
- Font files ship via @fontsource packages (no external CDN dependency)

## Risk Analysis

| Risk | Likelihood | Impact | Mitigation |
|------|-----------|--------|------------|
| ERP shop endpoints not reachable from terebra.africa | Low | High | CORS already defaults to terebra.africa. Test early in Phase 5. |
| Tea products not cleared for sale (KEBS pending) | Known | Medium | Shop shows waitlist mode. Cart disabled until catalogue returns `open: true`. |
| Artifact images are low resolution (phone copies) | Known | Low | Use as-is for launch. Strategy doc recommends commissioning photography. |
| Vercel domain configuration delay | Low | Medium | Deploy first on Vercel preview URL, switch DNS when ready. |
| SEO ranking drop during domain switch | Medium | Medium | Set up 301 redirects from terebraagri.co.ke to terebra.africa. Keep old site live for 90 days with redirects. |

## Sources and References

### Origin

- **Origin document:** [docs/brainstorms/2026-12-27-terebra-website-v3-requirements.md](docs/brainstorms/2026-12-27-terebra-website-v3-requirements.md). Key decisions: React/Vite SPA, terebra.africa domain, ERP API integration, full site at once, match artifact preview.

### Internal References

- Strategy doc: `TereBra_Website_Strategy_and_Developer_Reference_v3_0.docx` (content spec)
- Artifact preview: https://claude.ai/artifact/XhdA6NTmRTjbT8d3VLbqPq (visual spec)
- ERP shop routes: `/Users/dennisnderitu/Desktop/Terebre_ERP/app/api/shop/` (6 endpoints)
- ERP CORS config: `/Users/dennisnderitu/Desktop/Terebre_ERP/lib/shop/http.ts`
- ERP catalogue: `/Users/dennisnderitu/Desktop/Terebre_ERP/lib/shop/catalogue.ts` (7 teas + test item)
- Current site: `/Users/dennisnderitu/Desktop/Terebra_Website/site/` (to be replaced)
- Git remote: `https://github.com/Denohatma/terebra-website.git`

### External References

- Vite docs: https://vite.dev
- React Router docs: https://reactrouter.com
- Vercel SPA deployment: https://vercel.com/docs/frameworks/vite
