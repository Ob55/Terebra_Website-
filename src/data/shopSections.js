// The shop's five sections, in the same order as data/doors.js.
// `items` are arranged with our team (no cart). The teas come from data/uzima.js.
export const shopSections = [
  {
    id: 'agriservices',
    name: 'AgriServices',
    title: 'For your land',
    intro: 'Seedlings and advice for farms, homes, schools and organisations.',
    items: [
      { icon: 'nursery', title: 'Indigenous tree seedlings', body: 'Tell us your county, the size of the land and how many trees you need. We will advise on species and send a price.', to: '/contact?type=restoration', action: 'Ask for a price' },
      { icon: 'advisory', title: 'Land and farm consultation', body: 'Talk through your land with our team, starting with a conversation and then a site visit.', to: '/consultation', action: 'Book a consultation' },
      { icon: 'restore', title: 'Restoration project', body: 'For organisations and larger landowners. We assess the site, plan the restoration and plant.', to: '/contact?type=restoration', action: 'Send a project enquiry' },
    ],
  },
  {
    id: 'uzima',
    name: 'Uzima Farm Shops',
    title: 'From the farm',
    intro: 'Food from Kenyan growers. These are in development, so tell us what you want first.',
    items: [
      { icon: 'harvest', title: 'Kenyan cashew nuts', status: 'Coming soon', body: 'Cashews grown and processed in Kenya.', to: '/contact?type=products', action: 'Tell me when ready' },
      { icon: 'farming', title: 'Dryland grain flours', status: 'Coming soon', body: 'Flours from grains that do well in Kenya’s drylands.', to: '/contact?type=products', action: 'Tell me when ready' },
    ],
  },
  {
    id: 'botanicals',
    name: 'Botanicals',
    title: 'Dr Githae’s herbal teas',
    intro: 'The Uzima Collection is seven caffeine-free herbal teas blended to Dr Jack Githae’s formulas. Each 60 g pack makes 14 servings.',
  },
  {
    id: 'wellness',
    name: 'TereBra Wellness',
    title: 'Activities and appointments',
    intro: 'Request a place and we will confirm the date and price with you.',
    items: [
      { icon: 'restore', title: 'Hikes', body: 'Guided group walks, planned for beginners and regular hikers.', to: '/wellness', action: 'See coming hikes' },
      { icon: 'wellness', title: 'Yoga and workshops', body: 'Sessions for beginners and regulars, and for companies.', to: '/wellness', action: 'See coming sessions' },
      { icon: 'community', title: 'Wellness appointment', body: 'Ask for an appointment and we will arrange a time.', to: '/wellness#book', action: 'Request an appointment' },
    ],
  },
  {
    id: 'shule',
    name: 'TereBra Shule',
    title: 'Courses',
    intro: 'Learn about land, farming and African indigenous plants.',
    items: [
      { icon: 'book', title: 'Courses', status: 'Coming soon', body: 'Our first courses are being prepared. See the subjects and tell us which one you want.', to: '/shule', action: 'See the subjects' },
    ],
  },
]
