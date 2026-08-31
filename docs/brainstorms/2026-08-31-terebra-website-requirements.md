---
date: 2026-08-31
topic: terebra-website-build
---

# Terebra Agri Services Website Build

## Problem Frame

Terebra Agri Services Ltd needs a corporate website that establishes the company as Kenya's institutional-grade agri-services partner. The site must win the confidence of investors, institutions and landowners before a single meeting takes place. An approved HTML mock exists with all copy, layout, brand tokens and interactions defined. The job is to reproduce it faithfully as a production-grade, multi-page static site and deploy it to a free hosting platform.

## Requirements

### Content and Structure

- R1. Six distinct HTML pages (Home, About, Services, Platform, Where We Work, Contact) each at its own clean URL, with correct titles, meta descriptions and Open Graph tags.
- R2. All copy reproduced verbatim from the approved HTML mock. No rewording, no additions.
- R3. Sticky frosted-glass navigation bar with logo, page links, active-page indicator and a green "Talk to us" CTA button. Collapses to a hamburger menu below 900 px.
- R4. Footer on every page: logo lockup, short descriptor, page links, contact link, copyright with company name and current year.

### Home Page

- R5. Hero photo reel: 4-6 images with crossfade and slow zoom, auto-advance every 5 seconds, manual dot indicators, graceful fallback if an image fails to load.
- R6. Frosted-glass headline card over the hero with headline, subline and two CTAs (Explore our services, Start a conversation).
- R7. Stats band: 40+ years leadership experience, 3 sites in active service, 5 regions under assessment, 1 agreement.
- R8. Vision and mission cards, six-service preview grid linking to the Services page, dark "Why Terebra" band with platform illustration, closing CTA.

### About, Services, Platform Pages

- R9. Services page: eight numbered services with intro paragraph and bullet scope, in the approved order, with anchor links for each service.
- R10. About page: "We secure, We deliver, We manage" model, data-led section, leadership statement (40+ years combined experience), independence and integrity cards, vision and mission.
- R11. Platform page: six capability lines with tick marks and illustrative client readout, clearly labelled as an illustration.

### Where We Work (Map)

- R12. Stylised Kenya SVG map with labelled dots: green pulsing markers for Matiliku, Kigogoini and Kiptangwanyi; grey markers for Galana, Kano Plains, Trans Nzoia, Laikipia and Kibwezi; Nairobi reference dot.
- R13. Legend distinguishing "Services in use" from "Potential land for agricultural leasing". Location cards beside the map with enquiry CTA.
- R14. Pulse animation respects prefers-reduced-motion.

### Contact

- R15. Form fields: full name, organisation, email, interest (dropdown per mock), message. Name, email and message required with inline validation.
- R16. Spam protection via honeypot field (no visible friction).
- R17. Form submissions delivered via a serverless endpoint (e.g. Formspree, Netlify Forms, or a lightweight API) to the company inbox. Visitor sees a confirmation message on success.
- R18. Consent line linking to a privacy notice page. Submission blocked until the notice is published.

### Brand Fidelity

- R19. Brand tokens applied exactly: colours (#7ED957, #4CBB2E, #000000, #0F1A12, #FFFFFF, #EFF2ED, #5B615B), DM Sans weights (800 display, 700 headings/buttons, 400/500 body), pill buttons with inner highlight, radii 20-30 px, shadows per the mock.
- R20. Apple-style frosted glass on nav and hero card (backdrop-filter blur). Soft shadows, generous white space, restrained motion.
- R21. Logo used as supplied (PNG/JPG). White-background lockup in the dark footer. Never recoloured or stretched.

### Performance and Quality

- R22. Initial page load under 2 MB. Images lazy-loaded, served in WebP where possible, with responsive srcset.
- R23. Responsive layout from 360 px to 1440 px. Nav, hero reel, map and form fully usable on mobile.
- R24. WCAG 2.1 AA intent: contrast ratios, keyboard navigation, focus states, alt text on all images, reduced-motion support.
- R25. SEO: unique titles and meta descriptions per page, one H1 per page, sitemap.xml, robots.txt, Open Graph image.
- R26. Works on latest Chrome, Safari, Edge and Firefox, plus Android WebView.

### Deployment

- R27. Deployed to Vercel or Netlify (free tier). SSL enabled automatically.
- R28. Custom domain ready (terebraagri.co.ke or terebra.co.ke) once DNS is configured.

## Success Criteria

- The site is visually indistinguishable from the approved HTML mock on desktop and mobile.
- Every page loads in under 3 seconds on a mid-range Android device over 4G.
- Contact form delivers a test submission to the designated inbox.
- The site can be shown in partner and investor conversations without embarrassment.

## Scope Boundaries

- No client names, fee structures, project financials or partner logos published.
- No blog or news section at launch.
- No login area or client portal.
- No e-commerce, careers system or multi-language support.
- No live data from the Terebra digital platform.
- Privacy notice text is a placeholder until the advocate provides final copy.

## Key Decisions

- **Platform: self-contained HTML/CSS/JS** deployed to Vercel or Netlify. Zero monthly cost, best performance on Kenyan mobile, full control.
- **Multi-page site, not SPA**: each page is a separate HTML file for SEO, shareability and fast initial load. Navigation between pages uses standard links.
- **Images embedded as files, not base64**: served from the same origin with lazy loading and responsive sizing.
- **Form handling via serverless**: Formspree or Netlify Forms for zero-backend enquiry delivery.
- **Copy lifted verbatim from the HTML mock**: no content changes without MD approval.

## Dependencies / Assumptions

- The 7 supplied images (hero, solar, water, cold chain, AI platform, human capital, extension) and the logo files are approved for use.
- Real site photography will replace stock images when available.
- Final contact details (info@ email, phone number) need to be confirmed before launch.
- Privacy notice text from the advocate is needed before the form goes live.
- Domain registration (terebraagri.co.ke or terebra.co.ke) is handled separately.

## Outstanding Questions

### Resolve Before Planning

(None. All product decisions are resolved.)

### Deferred to Planning

- [Affects R17][Technical] Which form service to use: Formspree free tier vs Netlify Forms vs a custom serverless function.
- [Affects R22][Technical] Optimal image compression and format strategy for the 7 supplied images.
- [Affects R5][Technical] Whether to preload the first hero image or defer all to lazy loading.
- [Affects R28][Needs research] DNS configuration steps for .co.ke domain pointing to Vercel/Netlify.

## Next Steps

-> `/ce:plan` for structured implementation planning
