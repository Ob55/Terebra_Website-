import { proposed } from './courses.js'
import { activities } from './wellness.js'

// The shop's five sections, in the same order as data/doors.js, with the services and produce from
// Dennis's v3 design. `items` are arranged with our team (no cart). The teas come from data/uzima.js.
// Farm prices and farming-method claims are left out until confirmed (docs/sign-off.md).
const service = (title, body) => ({ title, body, to: '/consultation', action: 'Book a consultation' })
const produce = (title, body) => ({ title, body, status: 'Coming soon', to: '/contact?type=products', action: 'Register interest' })

export const shopSections = [
  {
    id: 'agriservices',
    name: 'AgriServices',
    title: 'Consultancy services',
    intro: 'Agriculture and land services. Prices are given on request.',
    items: [
      { title: 'Indigenous tree seedlings', body: 'Tell us your county, the size of the land and how many trees you need. We will advise on species and send a price.', to: '/contact?type=restoration', action: 'Ask for a price' },
      service('Land strategy and tenure', 'Finding a site, due diligence and advice on tenure for farming and conservation land.'),
      service('Land restoration', 'Soil rehabilitation, water harvesting and replanting with indigenous species.'),
      service('Production areas', 'Irrigation design, field layout, crop planning and inputs for new and existing areas.'),
      service('Farm management', 'Running the farm, planning the team, looking after crops and keeping track of progress.'),
      service('After the harvest', 'Drying, grading, packaging, storage and processing.'),
      service('Outgrower programmes', 'Smallholder networks, training, inputs and routes to market.'),
    ],
  },
  {
    id: 'uzima',
    name: 'Uzima Farm Shops',
    title: 'Farm produce',
    intro: 'Uzima Farm Shops are planned. Tell us what you want first and we will let you know when it is ready.',
    items: [
      produce('Fresh vegetables', 'Kale, spinach, tomatoes, onions and seasonal greens.'),
      produce('Fruits', 'Avocados, mangoes, passion fruit and bananas.'),
      produce('Indigenous grains', 'Finger millet, sorghum, amaranth and flours made from them.'),
      produce('Fresh herbs and spices', 'Rosemary, basil, lemongrass, turmeric and indigenous herbs.'),
      produce('Honey', 'Honey from Kenyan beekeepers.'),
      produce('Eggs', 'Eggs from Kenyan farms.'),
      produce('Kenyan cashew nuts', 'Cashews grown and processed in Kenya.'),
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
    title: 'Wellness activities',
    intro: 'Hikes, yoga, breathwork, workshops and retreats. We will confirm the date and price with you.',
    items: activities.map((a) => ({ title: a.title, body: `${a.time}. ${a.body}`, photo: a.photo, status: 'Coming soon', to: '/wellness#book', action: 'Register interest' })),
  },
  {
    id: 'shule',
    name: 'TereBra Shule',
    title: 'Courses',
    intro: 'Learn about land, farming, plants and healthy living.',
    items: proposed.map((c) => ({ title: c.title, body: c.body, photo: c.photo, status: 'Coming soon', to: '/contact?type=courses', action: 'Register interest' })),
  },
]
