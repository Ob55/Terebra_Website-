---
title: "feat: Build Terebra Agri Services corporate website"
type: feat
status: active
date: 2026-08-31
origin: docs/brainstorms/2026-08-31-terebra-website-requirements.md
---

# Build Terebra Agri Services Corporate Website

## Overview

Build a production-grade, 6-page static corporate website for Terebra Agri Services Ltd from an approved single-file HTML mock. The mock is a single-page app with hash routing, inline base64 logos, and Unsplash hero images. The build converts it to a true multi-page static site with real image files, proper SEO, form handling, and deployment to Vercel or Netlify.

## Problem Statement

Terebra Agri Services needs a corporate website that establishes the company as Kenya's institutional-grade agri-services partner. The site must win the confidence of investors, institutions and landowners before a single meeting takes place. An approved HTML mock exists with all copy, layout, brand tokens and interactions defined. The job is to reproduce it faithfully as a production-grade multi-page static site (see origin: `docs/brainstorms/2026-08-31-terebra-website-requirements.md`).

## Proposed Solution

Convert the approved single-file HTML mock (`References/Terebra_Agri_Services_Website.html`) into a 6-page static site with shared CSS, minimal JS, real image assets, and serverless form handling. Deploy to Vercel via static export.

### Architecture

```
Terebra/
├── site/                         # Production site root
│   ├── index.html                # Home page
│   ├── about.html
│   ├── services.html
│   ├── platform.html
│   ├── where-we-work.html
│   ├── contact.html
│   ├── privacy.html              # Placeholder privacy notice
│   ├── css/
│   │   └── style.css             # Single shared stylesheet
│   ├── js/
│   │   └── main.js               # Shared JS (nav, reel, form)
│   ├── images/
│   │   ├── hero-page.jpg
│   │   ├── solar.webp
│   │   ├── water.jpeg
│   │   ├── cold-chain.jpg
│   │   ├── ai-platform.jpeg
│   │   ├── human-capital.jpeg
│   │   └── extension.jpeg
│   ├── logo/
│   │   ├── logo.png              # Header logo
│   │   └── logo.jpg              # Footer / OG image
│   ├── sitemap.xml
│   ├── robots.txt
│   └── vercel.json               # Clean URLs, headers, redirects
├── Images/                       # Source images (as supplied)
├── Logos/                        # Source logos (as supplied)
├── References/                   # Mock + briefs (not deployed)
└── docs/                         # Brainstorms, plans
```

### Key Conversion Decisions

| Mock pattern | Production approach |
|---|---|
| Single HTML file, 6 `<div class="page">` sections | 6 separate HTML files, each with shared `<head>`, `<nav>`, `<footer>` |
| Hash-based SPA routing (`#home`, `#about`) | Standard page links (`/about.html`), clean URLs via `vercel.json` |
| Base64 inline logo (~60KB) | PNG file reference (`logo/logo.png`) |
| Unsplash CDN hero images | Local images from `images/` folder, lazy-loaded with `srcset` |
| `data-go` click handlers for navigation | Standard `<a href="/about">` links |
| Inline `onclick` form submit | JS form handler with Formspree POST, honeypot, validation |
| No SEO metadata | Unique `<title>`, `<meta description>`, OG tags per page |
| No `prefers-reduced-motion` handling | CSS media query already in mock; carried forward |

## Implementation Phases

### Phase 1: Project Setup and Shared Assets

**Tasks:**
1. Create the `site/` directory structure per the architecture above
2. Copy and rename images from `Images/` to `site/images/` (kebab-case, no spaces)
3. Copy logo PNG to `site/logo/logo.png` and JPG to `site/logo/logo.jpg`
4. Extract the full CSS from the mock's `<style>` block into `site/css/style.css`
5. Adapt CSS: remove `.page{display:none}` and `.page.on{display:block}` rules (no longer SPA)
6. Add `@import url('https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,600;9..40,700;9..40,800&display=swap')` at the top of the stylesheet (or keep the `<link>` in `<head>`)
7. Create `site/js/main.js` with:
   - Mobile hamburger toggle
   - Hero reel (only loads on Home page)
   - Contact form validation and submission (only loads on Contact page)

**Files created:**
- `site/css/style.css`
- `site/js/main.js`
- `site/images/*` (7 files)
- `site/logo/*` (2 files)

### Phase 2: Shared HTML Components

Each page shares an identical `<head>`, `<nav>`, and `<footer>`. The only differences per page are:

**`<head>` (varies per page):**
- `<title>` — unique per page
- `<meta name="description">` — unique per page
- OG tags (`og:title`, `og:description`, `og:image`, `og:url`)

**`<nav>` (same on all pages except `active` class):**
```html
<nav>
  <div class="nav-in">
    <a href="/" class="nav-logo"><img src="/logo/logo.png" alt="Terebra Agri Services" height="34" width="auto"></a>
    <button class="burger" aria-label="Menu">☰</button>
    <div class="nav-links">
      <a href="/">Home</a>
      <a href="/about">About</a>
      <a href="/services">Services</a>
      <a href="/platform">Platform</a>
      <a href="/where-we-work">Where we work</a>
      <a href="/contact" class="nav-cta">Talk to us</a>
    </div>
  </div>
</nav>
```

The `active` class is set by checking the current page's filename.

**`<footer>` (identical on all pages):**
- Logo in white card, descriptor text
- Company links (About, Services, Platform, Where we work)
- Contact link, LinkedIn placeholder, Privacy notice link
- Copyright line

**Files created:** None yet (templates used in Phase 3).

### Phase 3: Build All Six Pages

Build each HTML page by extracting the corresponding `<div class="page" id="pg-*">` section from the mock and wrapping it with the shared head, nav, and footer.

#### 3.1 Home (`index.html`)

**Content from mock lines 176-268:**
- Hero section with reel container, glass headline card, reel dots
- Stats band (4 cards)
- "Who we are" section
- Vision and mission cards
- Six-service preview grid (cards linking to `/services`)
- Dark "Why Terebra" band with platform illustration
- Closing CTA

**Specific changes:**
- Hero reel: replace Unsplash URLs with local images (`/images/hero-page.jpg`, `/images/solar.webp`, `/images/water.jpeg`, `/images/cold-chain.jpg`, `/images/human-capital.jpeg`). Preload the first image; lazy-load the rest.
- Service cards: change `data-go="services"` to `href="/services"`
- CTA buttons: change `data-go="contact"` to `href="/contact"` and `data-go="services"` to `href="/services"`
- Add hero reel JS init in `main.js` (only when `#reel` element exists)

**Meta:**
- Title: `Terebra Agri Services Ltd | Institutional-grade agriculture, delivered in Kenya`
- Description: `Terebra Agri Services secures land, builds utilities and manages farm operations across the entire production and post-harvest value chain in Kenya.`

#### 3.2 About (`about.html`)

**Content from mock lines 271-324:**
- About introduction
- "We secure, We deliver, We manage" three-card model
- "Data-led by design" section
- Dark leadership band with Independence and Integrity cards
- Vision and mission cards

**Specific changes:**
- No JS needed beyond nav

**Meta:**
- Title: `About | Terebra Agri Services`
- Description: `One accountable partner for agriculture in Kenya. From land acquisition to post-harvest handling, Terebra manages the full value chain.`

#### 3.3 Services (`services.html`)

**Content from mock lines 327-379:**
- Services introduction
- Eight numbered service blocks (01-08) each with heading, description, bullet list
- Each service wrapped in an element with an anchor ID (`#land-tenure`, `#leasing`, etc.)

**Specific changes:**
- Add `id` attributes to each service div for anchor linking (R9: anchor links)

**Meta:**
- Title: `Services | Terebra Agri Services`
- Description: `Eight services across the full agricultural value chain: land origination, leasing, utilities, site development, farm management, post-harvest, outgrower aggregation and compliance.`

#### 3.4 Platform (`platform.html`)

**Content from mock lines 381-421:**
- Platform introduction with six tick-mark capability lines
- Illustrative client readout (dark card with stats)
- "Why it matters" dark band with three value cards

**Specific changes:**
- No JS needed beyond nav

**Meta:**
- Title: `Platform | Terebra Agri Services`
- Description: `A proprietary digital platform providing traceability, verified records and client reporting for every parcel, service and consignment.`

#### 3.5 Where We Work (`where-we-work.html`)

**Content from mock lines 424-478:**
- Introduction
- SVG Kenya map with active and potential site dots
- Legend
- Location cards (Matiliku, Kigogoini, Kiptangwanyi, potential regions)
- Enquiry CTA

**Specific changes:**
- CTA: change `data-go="contact"` to `href="/contact"`
- SVG pulse animation already respects `prefers-reduced-motion` via CSS

**Meta:**
- Title: `Where We Work | Terebra Agri Services`
- Description: `Terebra operates across Kenya with active services in Matiliku, Kigogoini and Kiptangwanyi, and sites under assessment in five more regions.`

#### 3.6 Contact (`contact.html`)

**Content from mock lines 480-509:**
- Introduction
- Contact form (full name, organisation, email, interest dropdown, message)
- Contact details (Nairobi, email, phone)
- Landowner invitation card

**Specific changes:**
- Replace inline `onclick` on the submit button with a proper form element
- Add honeypot field (hidden, `tabindex="-1"`, `autocomplete="off"`)
- Add inline validation JS for required fields (name, email, message) with error styles
- Add Formspree `action` URL (or Netlify Forms attribute)
- Add consent checkbox with link to `/privacy`
- Show success message in-place on successful submission
- Add `novalidate` to `<form>` (we handle validation ourselves for consistent UX)

**Meta:**
- Title: `Contact | Terebra Agri Services`
- Description: `Get in touch with Terebra Agri Services. Whether you are an investor, institution, landowner or producer, we respond within two working days.`

#### 3.7 Privacy Notice (`privacy.html`)

**Placeholder page:**
- Same nav and footer
- Simple text: "This privacy notice is being prepared. Contact us at info@terebraagri.co.ke with any data protection questions."
- Will be replaced with the advocate's text when available

**Meta:**
- Title: `Privacy Notice | Terebra Agri Services`
- Description: `Privacy notice for Terebra Agri Services Ltd.`

### Phase 4: JavaScript

**`site/js/main.js`** handles three concerns:

1. **Navigation** (all pages):
   - Hamburger toggle for mobile
   - Set `active` class on current page's nav link

2. **Hero reel** (Home only):
   - Detect `#reel` element; if absent, skip
   - Create slide divs with background images from a JS array
   - Create dot buttons
   - Auto-advance every 5.2 seconds with crossfade
   - Manual dot click pauses and restarts timer
   - Preload first image; lazy-load rest

3. **Contact form** (Contact only):
   - Detect `#contact-form` element; if absent, skip
   - Inline validation on blur and submit
   - Honeypot check
   - POST to Formspree endpoint via `fetch`
   - Show success/error message
   - Disable button during submission

### Phase 5: SEO and Performance

1. **`site/sitemap.xml`**: list all 7 pages with `lastmod` date
2. **`site/robots.txt`**: allow all, reference sitemap
3. **OG image**: use `logo/logo.jpg` as the fallback OG image; each page gets `og:title`, `og:description`, `og:url`
4. **Image optimisation**: the supplied images are already small (38-112KB each). Serve as-is. The `.webp` is already optimal. Add `loading="lazy"` to all images except the first hero slide.
5. **Canonical URLs**: `<link rel="canonical">` on each page
6. **Structured data**: `Organization` JSON-LD on the Home page (name, logo, address)

### Phase 6: Deployment Configuration

**`site/vercel.json`:**
```json
{
  "cleanUrls": true,
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        { "key": "X-Content-Type-Options", "value": "nosniff" },
        { "key": "X-Frame-Options", "value": "DENY" },
        { "key": "Referrer-Policy", "value": "strict-origin-when-cross-origin" }
      ]
    },
    {
      "source": "/images/(.*)",
      "headers": [
        { "key": "Cache-Control", "value": "public, max-age=31536000, immutable" }
      ]
    }
  ],
  "redirects": [
    { "source": "/where", "destination": "/where-we-work", "statusCode": 301 }
  ]
}
```

This gives clean URLs (`/about` instead of `/about.html`), security headers, and long cache on images.

### Phase 7: Testing and Launch Checklist

**Visual fidelity:**
- [ ] Compare each page side-by-side with the HTML mock in Chrome
- [ ] Verify brand tokens: colours, fonts, radii, shadows, gradients
- [ ] Check frosted glass effect on nav and hero card
- [ ] Verify hero reel crossfade and zoom animation
- [ ] Check map pulse animation and reduced-motion fallback

**Responsive:**
- [ ] Test at 360px, 768px, 1024px, 1440px
- [ ] Verify hamburger menu opens/closes
- [ ] Verify hero reel works on mobile
- [ ] Verify map is legible on mobile
- [ ] Verify contact form is usable on mobile

**Functionality:**
- [ ] All nav links navigate to correct pages
- [ ] Active page highlighted in nav
- [ ] Service anchor links work
- [ ] Contact form validates required fields
- [ ] Contact form submits to Formspree and shows confirmation
- [ ] Honeypot blocks spam submissions
- [ ] Footer links all work
- [ ] CTA buttons navigate correctly

**SEO and performance:**
- [ ] Each page has unique title and meta description
- [ ] `sitemap.xml` is valid
- [ ] `robots.txt` is correct
- [ ] OG tags render correctly (test with a sharing debugger)
- [ ] Page weight under 2MB per page
- [ ] Images lazy-loaded
- [ ] Lighthouse score: Performance 90+, Accessibility 90+, SEO 90+

**Cross-browser:**
- [ ] Chrome, Safari, Edge, Firefox
- [ ] Android Chrome

**Deployment:**
- [ ] Site deployed to Vercel
- [ ] SSL active
- [ ] Clean URLs working (`/about` not `/about.html`)
- [ ] Custom domain ready to connect

## Acceptance Criteria

### Functional Requirements (from PRD)

- [ ] G1: Six pages at distinct URLs with correct titles and descriptions
- [ ] G2: Sticky frosted-glass nav with active state, green CTA, mobile collapse at 900px
- [ ] G3: Footer on every page with logo lockup, links, copyright
- [ ] G4: Brand tokens applied exactly per mock
- [ ] G5: All copy from mock reproduced without alteration
- [ ] H1: Hero reel with 4-6 images, crossfade, auto-advance, dot indicators, fallback
- [ ] H2: Frosted-glass headline card with two CTAs
- [ ] H3: Stats band with four metrics
- [ ] H4: Vision/mission, service grid, dark band, closing CTA
- [ ] S1: Eight numbered services with intro and bullet scope
- [ ] S2: Leadership statement on About page
- [ ] S3: Platform capability lines and illustrative readout
- [ ] S4: Anchor links to individual services
- [ ] M1: SVG Kenya map with green pulsing active dots and grey potential dots
- [ ] M2: Legend and location cards with enquiry CTA
- [ ] M4: Pulse animation disabled for reduced-motion preference
- [ ] C1: Form with five fields, three required, inline validation
- [ ] C3: Spam protection via honeypot
- [ ] C4: Consent line linking to privacy notice
- [ ] R22: Initial page under 2MB, lazy-loaded images
- [ ] R23: Responsive 360px to 1440px
- [ ] R24: WCAG 2.1 AA intent (contrast, keyboard, focus, alt text, reduced-motion)
- [ ] R25: SEO (unique titles/descriptions, H1, sitemap, robots.txt, OG)
- [ ] R27: Deployed to Vercel with SSL

### Quality Gates

- [ ] Visual parity with HTML mock confirmed in Chrome
- [ ] Mobile walkthrough on real device or accurate emulation
- [ ] Form submission tested end to end
- [ ] Lighthouse Performance 90+, Accessibility 90+, SEO 90+

## Success Metrics

- The site is visually indistinguishable from the approved HTML mock on desktop and mobile (see origin: `docs/brainstorms/2026-08-31-terebra-website-requirements.md`)
- Every page loads in under 3 seconds on a mid-range Android over 4G
- Contact form delivers test submission to inbox
- The site can be shown in partner and investor conversations without embarrassment

## Dependencies and Assumptions

- The 7 supplied images and logo files are approved for use (see origin)
- Real site photography will replace stock images when available
- Final contact details (info@ email, phone) need confirmation before launch
- Privacy notice text from the advocate is needed before the form goes live (placeholder used for now)
- Domain registration (terebraagri.co.ke or terebra.co.ke) is handled separately
- Formspree free tier allows 50 submissions/month, sufficient for launch

## Scope Boundaries

- No client names, fees, financials or partner logos (see origin)
- No blog, news, login, e-commerce, careers, or multi-language
- No live data from the Terebra digital platform
- Copy is verbatim from the mock; content changes require MD approval

## Sources and References

### Origin

- **Origin document:** [docs/brainstorms/2026-08-31-terebra-website-requirements.md](docs/brainstorms/2026-08-31-terebra-website-requirements.md) — Key decisions: self-contained HTML/CSS/JS on Vercel, multi-page (not SPA), Formspree for forms, copy verbatim from mock.

### Internal References

- Approved HTML mock: `References/Terebra_Agri_Services_Website.html` — all CSS, copy, structure, interactions
- Website Brief: `References/Terebra_Website_Brief.docx` — brand rules, audiences, objectives
- Website PRD: `References/Terebra_Website_PRD.docx` — testable functional and non-functional requirements
- Website SOP: `References/Terebra_Website_SOP.docx` — post-launch operations procedure
