// One enterprise, three brands — Strategy & Developer Reference v2 (§05).
// Present the three as complementary parts of one enterprise, not as separate
// legal entities (unconfirmed — see docs/sign-off.md).
export const brands = [
  {
    id: 'agriservices',
    name: 'TereBra AgriServices',
    line: 'Grow and regenerate.',
    body: 'Land restoration, regenerative farming, food and feed value chains, livestock and bees, nurseries and agribusiness advisory.',
    status: 'Operating',
    cta: { label: 'Explore restoration and advisory', to: '/land-restoration' },
  },
  {
    id: 'botanicals',
    name: 'TereBra Botanicals',
    line: 'Rooted wisdom. Researched care.',
    body: 'The Dr Jack Githae partnership carried into plant knowledge, botanical formulations, herbal infusions and wellness products, subject to required approvals.',
    status: 'Launching',
    cta: { label: 'Discover our products', to: '/products' },
  },
  {
    id: 'uzima',
    name: 'Uzima Farm Shops',
    line: 'Organic wholeness.',
    body: 'Planned village-to-city retail for responsibly sourced food, botanicals and everyday wellness, with traceable sourcing, nutrition education and trusted products.',
    status: 'Planned',
    cta: { label: 'Register your interest', to: '/contact?type=products' },
  },
]

export const knowledgePlatform = {
  name: 'TereBra Indigenous Knowledge Centre',
  line: 'Shared knowledge platform',
  body: 'Proposed: preservation, research, education, knowledge rights and benefit-sharing across all three brands. Not a fourth commercial brand.',
}

// Adopted brand language (v2, cover page).
export const brandLanguage = [
  { label: 'Master tagline', value: 'Restore the land. Renew life.' },
  { label: 'Declaration', value: 'Rooted in Africa. Committed to life.' },
  { label: 'Essence', value: 'From soil to soul.' },
  { label: 'Philosophy', value: 'Uzima — wholeness' },
  { label: 'Promise', value: 'Sustainably sourced. Deeply understood. Responsibly delivered.' },
  { label: 'Legacy', value: 'For the land. For life. For generations.' },
]
