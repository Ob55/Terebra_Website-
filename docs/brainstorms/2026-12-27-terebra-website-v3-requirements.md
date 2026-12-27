---
date: 2026-12-27
topic: terebra-website-v3
---

# TereBra Website v3: Wellness Enterprise with Five Doors

## Problem Frame

TereBra has evolved from a single agricultural services company into a wellness enterprise with five workstreams: AgriServices, Uzima Farm Shops, Botanicals, TereBra Wellness, and TereBra Shule. The current website (static HTML at terebraagri.co.ke) presents only the agriculture business. The site must be rebuilt to present TereBra as one wellness enterprise with five ways in, following the approved strategy document v3.0 (27 December 2026) and matching the approved artifact preview.

## Requirements

### Architecture and Deployment

- R1. React/Vite single-page application deployed to Vercel at terebra.africa.
- R2. Client-side routing between all pages. Clean URLs (no hash routing).
- R3. SEO: unique title, meta description and Open Graph tags per route. Sitemap.xml and robots.txt. Structured data (Organization schema).

### Brand and Design System

- R4. Fonts: Fraunces for headings, Work Sans for body text. Sentence case throughout.
- R5. Color palette: Forest #1F3D2B, TereBra green #7AC943, Warm ivory #F7F3EA, Savannah gold #C8A24A, Soil #8B4A2B, Charcoal #2B2B2B.
- R6. TereBra master logo in the header. The header no longer reads "Terebra Agri Services" as the sole identity.
- R7. Responsive layout from 360px to 1440px. Fully usable on mobile.
- R8. Reduced-motion support for all animations.

### Navigation

- R9. Sticky navigation bar with logo, dropdown menus, cart icon, and "Contact us" CTA button.
- R10. Nav structure: Home, About (dropdown: Our Story, 360 Approach, Knowledge Keepers, Our Brands), Explore (dropdown: AgriServices, Uzima Farm Shops, Botanicals, TereBra Wellness, TereBra Shule), Services (dropdown: Land Restoration, Consultancy, Book a Consultation), Shop, Contact us.
- R11. Mobile: collapses to hamburger menu.

### Homepage

- R12. Hero section with nursery photograph, tagline "Quantum wellness from nature to soul.", headline "Wellness starts with the land.", body copy, and two CTAs: "Visit the shop" and "Talk to us about your land".
- R13. Five door cards at the bottom of the hero (Healthy land / AgriServices, Good food / Uzima Farm Shops, Daily rituals / Botanicals, Moving and resting / TereBra Wellness, Knowing how / TereBra Shule). Each links to its page.
- R14. Uzima philosophy section ("Uzima means wholeness").
- R15. "Health begins long before illness" section with One Health callout card.
- R16. 360 approach section with circular pillar diagram (Restore, Grow, Nourish, Preserve, Renew, Discover, Empower) and pillar descriptions mapped to workstreams.
- R17. Photo cards for each of the five commitment areas (land, animals, food, children, heritage).
- R18. Knowledge Keepers section (Dr Githae forest photo, stats: 56 years, 15 volumes, 7 pillars, CTA to Knowledge Keepers page).
- R19. Farm-to-table value chain section with market photograph and three promise statements.
- R20. Audience-based next steps (Researchers and institutions, Customers, Media and the public).
- R21. Closing CTA: "Start where you are."

### Five Door Pages (under Explore)

- R22. AgriServices page: land restoration and farm advisory. Six services listed (land restoration, regenerative farming, food and feed value chains, livestock and bees, nurseries, agribusiness advisory). Main CTA: "Book a consultation."
- R23. Uzima Farm Shops page: "From our villages to your dinner table." States no shop is open yet. Invites shoppers and growers to register interest.
- R24. Botanicals page: Uzima Collection seven herbal teas. Photographs of jars, seven tea boxes with public names (Imara, Mizani, Moto, Shujaa, Amani, Pumzi, Safi), Dr Githae's story, health notice. Main CTA: "Visit the shop."
- R25. TereBra Wellness page: Activities calendar with dated events (hikes, yoga, workshops). Filterable by type and level. Each activity shows distance, time, plan, packing list. Registration form (no payment). Status: proposed activities from 23 Jan to 13 Mar 2027.
- R26. TereBra Shule page: Six proposed subjects (restoring land, running a nursery, indigenous plants, regenerative farming, livestock and bees, farming as a business). "Tell me when courses open" registration. AI assistant placeholder (stays closed until five setup steps are completed).

### About Pages

- R27. Our Story page: TereBra's origin, mission, vision, values.
- R28. 360 Approach page: seven pillars in detail with the circular diagram, mapped to workstreams.
- R29. Knowledge Keepers page: Dr Githae's full biography (56 years, 15 volumes, SAMTECH, FAO, UNDP, KEMRI). Proposed Indigenous Knowledge Centre with six functions (Preserve, Research, Protect, Educate, Innovate, Regenerate).
- R30. Our Brands page: master brand TereBra and its three commercial brands (AgriServices, Uzima Farm Shops, Botanicals) plus two programmes (Wellness, Shule).

### Services Pages

- R31. Land Restoration page: service details and enquiry CTA.
- R32. Consultancy page: service details and booking CTA.
- R33. Book a Consultation page: form with name, organisation, email, land details, interest area.

### Shop

- R34. Shop page with five tabbed sections (AgriServices, Uzima Farm Shops, Botanicals, TereBra Wellness, TereBra Shule), matching the strategy doc section 05.
- R35. AgriServices section: Indigenous tree seedlings (ask for price), Land and farm consultation (book), Restoration project (send enquiry).
- R36. Uzima Farm Shops section: Cashew nuts and grain flours. Both "coming soon" with waitlist.
- R37. Botanicals section: Seven teas at KES 4,000 for 60g. Cart and M-Pesa checkout when on sale. Waitlist until then.
- R38. TereBra Wellness section: Activities and appointments. Request a booking.
- R39. TereBra Shule section: Courses, coming soon. Register interest.
- R40. Cart with item management and M-Pesa STK Push checkout, calling the ERP's /api/shop/* endpoints at erp-system.terebra.africa.

### Contact

- R41. Contact form with routing by enquiry type (land, consultation, products, wellness, courses, media, other). Honeypot spam protection. Consent checkbox.
- R42. Contact info: Nairobi office, email, phone, WhatsApp button.

### Legal and Trust

- R43. Privacy notice page (updated for bookings and the future AI assistant).
- R44. Terms page.
- R45. Health notice on all tea pages: teas are not medicines, TereBra makes no medical claims, customers should consult their healthcare provider.
- R46. The site states that products are offered only once approvals are in place and keeps that statement true.

### Assets and Images

- R47. Use all images from the artifact: hero nursery photos, tea jar and box photos, pillar photos, Knowledge Keepers forest photo, market photo, site photos.
- R48. Logo files from the artifact (logo.png, logo-light.png).
- R49. Font files: Fraunces (400, 400 italic, 600) and Work Sans (400, 500, 600) woff2 from the artifact.

### WhatsApp Integration

- R50. Floating WhatsApp button on all pages linking to TereBra's WhatsApp number.

## Success Criteria

- The site matches the approved artifact preview visually and functionally.
- All content follows the strategy document v3.0.
- Every page loads in under 3 seconds on a mid-range Android device over 4G.
- The shop successfully creates orders via the ERP's /api/shop/* endpoints.
- Contact and booking forms deliver to the right team.
- The site ranks for target search terms (dr jack githae, land restoration kenya, terebra botanicals).

## Scope Boundaries

- The Shule AI assistant stays closed. The placeholder is built, but the assistant is not activated until the five setup steps in the strategy doc are completed.
- Impact page is removed. Redirects to Our Story until verified figures are available.
- The KES 1 payment test item is not shown in the shop.
- No blog or news section.
- No login area or client portal on the website (customers log in to the ERP at erp-system.terebra.africa).
- Tea pack names on photographs may still show health-condition names. The site uses public names only in its own text.

## Key Decisions

- **Architecture: React/Vite SPA** deployed to Vercel. The site needs routing, dropdowns, cart state, activity filters, and a future AI assistant.
- **Domain: terebra.africa**. The ERP shop already references this domain.
- **Shop integration: ERP APIs**. The website shop calls /api/shop/* at erp-system.terebra.africa. Single source of truth for products, stock, orders, and M-Pesa.
- **Build scope: Full site at once**. All pages ship together to present the complete five-door brand.
- **Design: Match the artifact preview** as the visual specification.
- **Content: Strategy doc v3.0** is the content specification.

## Dependencies / Assumptions

- The ERP's /api/shop/* endpoints are live and accepting CORS from terebra.africa.
- The SHOP_ORIGINS env var on the ERP is updated to include terebra.africa.
- Tea products are not on sale yet (waitlist mode until KEBS classification is resolved).
- Wellness activities are proposed dates. The team must confirm each before bookings open.
- Dr Githae's consent, 56-year figure, 15-volume figure, and institutional relationships are verified per strategy doc section 06.

## Outstanding Questions

### Resolve Before Planning

(None. All product decisions are resolved in the strategy doc v3.0 and in this brainstorm.)

### Deferred to Planning

- [Affects R40][Technical] CORS configuration on the ERP to accept requests from terebra.africa.
- [Affects R41][Technical] Form submission endpoint: direct to ERP API, Formspree, or Vercel serverless function.
- [Affects R3][Technical] Pre-rendering or SSG strategy for SEO (Vite SSG plugin vs. simple meta tags in index.html with react-helmet-async).
- [Affects R25][Needs research] Data source for wellness activities: hardcoded JSON in the repo vs. fetched from the ERP or a CMS.
- [Affects R26][Technical] AI assistant implementation: which provider, how to gate it behind VITE_SHULE_CHAT env var.
- [Affects R12][Technical] Hero image optimization: responsive srcset, WebP, lazy loading strategy for the five pillar photos and tea product shots.

## Next Steps

-> `/ce:plan` for structured implementation planning
