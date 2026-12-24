// Canonical site details used for <title>, meta descriptions, canonical URLs
// and the sitemap.
//
// SITE_URL is the canonical home of the site. Canonicals, og:url and the
// sitemap are all built from it, so it must match the domain visitors and
// crawlers actually reach.
//
// Changing domains means changing it here AND in index.html,
// public/robots.txt and public/sitemap.xml.
export const SITE_URL = 'https://www.terebra.africa'
export const SITE_NAME = 'TereBra AgriServices'

// Registered entity — used in the copyright line and the legal pages.
export const LEGAL_NAME = 'Terebra Agri Services Ltd'
export const COMPANY_NUMBER = 'PVT-OD16985J'

export const TAGLINE = 'Restore the land. Renew life.'

export const ADDRESS = {
  street: 'Sharp Center, off Wambui Road',
  locality: 'Muthaiga, Nairobi',
  postal: 'P.O. Box 65551-00607, Kamiti',
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=Sharp+Center+Wambui+Road+Muthaiga+Nairobi',
}

// Our own M-Pesa Paybill. The ERP keeps the same number in its settings.
export const PAYBILL = '3293165'

export const EMAIL = 'info@terebra.africa'
export const PHONE = '+254 726 535 597'
export const PHONE_HREF = 'tel:+254726535597'
export const WHATSAPP_URL = 'https://wa.me/254726535597'

// The TereBra Botanicals consumer shop is a separate website. Its address is
// not decided yet (see docs/sign-off.md). While this is null, every "Shop at
// TereBra Botanicals" action becomes a waitlist enquiry instead, and the
// homepage hides its "Explore our products" call to action.
export const BOTANICALS_URL = null

const t = (title) => `${title} — TereBra`

export const pageMeta = {
  '/': {
    title: 'TereBra | Restore the land. Renew life.',
    description:
      'TereBra restores African land with indigenous trees and shrubs, safeguards the indigenous knowledge that comes with them, and carries that wisdom into food, feed and botanical wellness.',
  },
  '/about': {
    title: t('Our story'),
    description:
      'Rooted in Africa. Committed to life. Why TereBra exists, what we believe and the legacy we want to leave: for the land, for life, for generations.',
  },
  '/360-approach': {
    title: t('The 360° approach'),
    description:
      'Seven pillars, one continuous cycle of life: restore, grow, preserve, discover, nourish, empower and renew. How each stage of TereBra’s work feeds the next.',
  },
  '/land-restoration': {
    title: t('Land restoration'),
    description:
      'TereBra AgriServices regenerates degraded land with African indigenous trees and shrubs, runs indigenous plant nurseries and partners with landowners, conservancies and counties.',
  },
  '/consultancy': {
    title: t('Consultancy services'),
    description:
      'Advisory work for farms and organisations: land restoration, regenerative farming, food and feed value chains, livestock and bees, nurseries and agribusiness.',
  },
  '/knowledge-keepers': {
    title: t('Knowledge Keepers'),
    description:
      'From a grandmother’s wisdom to a continent’s future: Dr Jack Githae’s life’s work in African indigenous plant knowledge, and how TereBra carries it forward with consent.',
  },
  '/our-brands': {
    title: t('Our brands'),
    description:
      'One enterprise, three brands, one purpose: TereBra AgriServices, TereBra Botanicals and Uzima Farm Shops, with a shared indigenous knowledge platform.',
  },
  '/shop': {
    title: t('Shop'),
    description:
      'Our teas and herbal products are sold through TereBra Botanicals. Discover the Uzima Collection and join the waitlist for launch.',
  },
  // Shop steps: private to the visitor, so kept out of search and the sitemap.
  '/cart': { title: t('Your cart'), description: 'The teas in your cart.', noindex: true },
  '/checkout': { title: t('Checkout'), description: 'Pay for your order by M-Pesa.', noindex: true },
  '/order': { title: t('Your order'), description: 'The status of your order.', noindex: true },
  '/impact': {
    title: t('Impact and partnerships'),
    description:
      'How TereBra measures restoration, sourcing and livelihoods, and how funders, partners and institutions can work with us.',
  },
  '/contact': {
    title: t('Contact us'),
    description:
      'Restoration projects, partnerships, consultancy, products, research and media enquiries. Write to TereBra, call, or chat with us on WhatsApp.',
  },
  '/consultation': {
    title: t('Book a consultation'),
    description:
      'Book a consultation with TereBra AgriServices about restoring your land, regenerative farming, nurseries or agribusiness advisory.',
  },
  '/privacy': {
    title: t('Privacy policy'),
    description:
      'How Terebra Agri Services Ltd collects, uses, shares and protects personal data from this website and enquiries, and your rights under Kenya’s Data Protection Act, 2019.',
  },
  '/terms': {
    title: t('Terms of use'),
    description:
      'The terms on which Terebra Agri Services Ltd makes this website and its content available.',
  },
  '/credits': {
    title: t('Credits'),
    description: 'Attribution for the photography and map data used on the TereBra website.',
  },
}
