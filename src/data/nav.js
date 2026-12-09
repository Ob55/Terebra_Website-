// Primary navigation (Navbar). Items with `children` render as dropdowns;
// `end` makes Home active only on "/".
export const navItems = [
  { label: 'Home', to: '/', end: true },
  {
    label: 'About',
    children: [
      { label: 'Our story', to: '/about', note: 'Why TereBra exists and what we believe' },
      { label: '360° approach', to: '/360-approach', note: 'Seven pillars, one cycle of life' },
      { label: 'Knowledge Keepers', to: '/knowledge-keepers', note: 'Dr Jack Githae and indigenous knowledge' },
      { label: 'Our brands', to: '/our-brands', note: 'AgriServices, Botanicals, Uzima Farm Shops' },
    ],
  },
  {
    label: 'What we do',
    children: [
      { label: 'Land restoration', to: '/land-restoration', note: 'Indigenous trees, nurseries and project sites' },
      { label: 'Consultancy', to: '/consultancy', note: 'Advice for farms and organisations' },
      { label: 'Book a consultation', to: '/consultation', note: 'Talk to us about your land' },
    ],
  },
  { label: 'Impact', to: '/impact' },
  { label: 'Products', to: '/products' },
]

export const footerCompanyLinks = [
  { label: 'Our story', to: '/about' },
  { label: 'The 360° approach', to: '/360-approach' },
  { label: 'Knowledge Keepers', to: '/knowledge-keepers' },
  { label: 'Impact and partnerships', to: '/impact' },
]

export const footerBrandLinks = [
  { label: 'Our brands', to: '/our-brands' },
  { label: 'Land restoration', to: '/land-restoration' },
  { label: 'Consultancy services', to: '/consultancy' },
  { label: 'Products', to: '/products' },
]

export const footerContactLinks = [
  { label: 'Contact us', to: '/contact' },
  { label: 'Book a consultation', to: '/consultation' },
]

// Small print in the footer's bottom row.
export const footerLegalLinks = [
  { label: 'Privacy notice', to: '/privacy' },
  { label: 'Terms of use', to: '/terms' },
  { label: 'Credits', to: '/credits' },
]
