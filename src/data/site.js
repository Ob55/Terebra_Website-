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

export const TAGLINE = 'Quantum wellness from nature to soul.'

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

// The patient portal lives in the Terebra ERP, a separate project with its own repository.
// REGISTER_URL shows the registration page even to someone already signed in; /start would skip to their dashboard.
export const REGISTER_URL = 'https://erp-system.terebra.africa/register'
export const SIGN_IN_URL = 'https://erp-system.terebra.africa/login'

// The TereBra Botanicals consumer shop is a separate website. Its address is
// not decided yet (see docs/sign-off.md). While this is null, every "Shop at
// TereBra Botanicals" action becomes a waitlist enquiry instead, and the
// homepage hides its "Explore our products" call to action.
export const BOTANICALS_URL = null

const t = (title) => `${title} | TereBra`

export const pageMeta = {
  '/': {
    title: 'TereBra | Wellness from the land up, in Kenya',
    description:
      'TereBra is a Kenyan wellness enterprise. Land restoration and farm advice, food from Kenyan growers, Dr Jack Githae’s herbal teas, hikes, yoga and courses.',
  },
  '/about': {
    title: t('Our story'),
    description:
      'Rooted in Africa. Committed to life. Why TereBra exists, what we believe and the legacy we want to leave for the land, for life and for generations.',
  },
  '/360-approach': {
    title: t('The 360° approach'),
    description:
      'Seven pillars in one cycle of life, carried by five workstreams. Restore, grow, nourish, preserve, renew, discover and empower.',
  },
  '/land-restoration': {
    title: t('Land restoration'),
    description:
      'TereBra AgriServices restores degraded land with African indigenous trees and shrubs, runs nurseries and works with landowners, conservancies and counties.',
  },
  '/consultancy': {
    title: t('Consultancy services'),
    description:
      'Advisory work for farms and organisations. Land restoration, regenerative farming, food and feed value chains, livestock and bees, nurseries and agribusiness.',
  },
  '/knowledge-keepers': {
    title: t('Knowledge Keepers'),
    description:
      'Dr Jack Githae’s life’s work in African indigenous plant knowledge, from his grandmother’s wisdom to today, and how TereBra carries it forward with consent.',
  },
  '/our-brands': {
    title: t('Our brands'),
    description:
      'One enterprise, three brands, one purpose. TereBra AgriServices, Uzima Farm Shops and TereBra Botanicals, with a shared indigenous knowledge platform.',
  },
  '/agriservices': {
    title: t('AgriServices, land and farm advice in Kenya'),
    description:
      'Land restoration, regenerative farming, indigenous tree nurseries, livestock and bees, and agribusiness advisory for landowners and organisations in Kenya.',
  },
  '/botanicals': {
    title: t('Botanicals, Dr Jack Githae’s herbal teas'),
    description:
      'Seven Kenyan herbal teas blended to Dr Jack Githae’s formulas. The Uzima Collection from TereBra Botanicals.',
  },
  '/uzima': {
    title: t('Uzima Farm Shops'),
    description:
      'Planned farm shops linking rural Kenyan growers with city families. Tell us where you would shop, or supply us.',
  },
  '/shule': {
    title: t('Shule, farming and plant courses in Kenya'),
    description:
      'TereBra Shule is our learning home, with courses on land, farming and African indigenous plants, and an assistant to put your questions to.',
  },
  '/wellness': {
    title: t('Wellness, hikes, yoga and workshops in Kenya'),
    description:
      'Join hikes, yoga and workshops with TereBra Wellness, find a wellness centre and request an appointment or booking.',
  },
  '/shop': {
    title: t('Shop'),
    description:
      'Indigenous tree seedlings and farm advice, farm foods, Dr Githae’s herbal teas, wellness bookings and courses from TereBra in Kenya.',
  },
  // Shop steps: private to the visitor, so kept out of search and the sitemap.
  '/cart': { title: t('Your cart'), description: 'The teas in your cart.', noindex: true },
  '/checkout': { title: t('Checkout'), description: 'Pay for your order by M-Pesa.', noindex: true },
  '/order': { title: t('Your order'), description: 'The status of your order.', noindex: true },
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
      'How Terebra Agri Services Ltd collects, uses and protects your personal data, and your rights under Kenya’s Data Protection Act, 2019.',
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
