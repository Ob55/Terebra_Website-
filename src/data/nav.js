import { doors } from './doors.js'

// Primary navigation (Navbar). Every other page is linked from the footer.
export const navItems = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'AgriServices', to: '/agriservices' },
  { label: 'Farm Shops', to: '/uzima' },
  { label: 'Botanicals', to: '/botanicals' },
  { label: 'Wellness', to: '/wellness' },
  { label: 'Shule', to: '/shule' },
  { label: 'Shop', to: '/shop' },
]

export const footerCompanyLinks = [
  { label: 'Our story', to: '/about' },
  { label: 'The 360° approach', to: '/360-approach' },
  { label: 'Knowledge Keepers', to: '/knowledge-keepers' },
  { label: 'Our brands', to: '/our-brands' },
  { label: 'Land restoration', to: '/land-restoration' },
  { label: 'Consultancy', to: '/consultancy' },
]

export const footerBrandLinks = [
  ...doors.map(({ name, to }) => ({ label: name, to })),
  { label: 'Shop', to: '/shop' },
]

export const footerContactLinks = [
  { label: 'Contact us', to: '/contact' },
  { label: 'Book a consultation', to: '/consultation' },
]

// Small print in the footer's bottom row.
export const footerLegalLinks = [
  { label: 'Privacy policy', to: '/privacy' },
  { label: 'Terms of use', to: '/terms' },
  { label: 'Credits', to: '/credits' },
]
