// The 360° approach. Seven pillars in one cycle, each carried by one of the five workstreams
// (data/doors.js) and listed in the same order as them. `door` is the workstream's address.
// `id` is the anchor on /360-approach that the homepage loop links to.
import { doors } from './doors.js'

export const pillars = [
  {
    n: 1,
    id: 'restore',
    name: 'Restore',
    door: '/agriservices',
    line: 'Regenerate soil, land, water and biodiversity.',
    detail:
      'Everything starts with the land. We plant and propagate African indigenous trees and shrubs on degraded land, restore soil fertility, protect water resources and rebuild the natural systems that sustain life.',
  },
  {
    n: 2,
    id: 'grow',
    name: 'Grow',
    door: '/agriservices',
    line: 'Cultivate indigenous plants and nutritious foods sustainably.',
    detail:
      'Our nurseries keep medicinal and native species growing, and our farms cultivate nutritious foods with regenerative practice. Healthy land becomes healthy plants.',
  },
  {
    n: 3,
    id: 'nourish',
    name: 'Nourish',
    door: '/uzima',
    line: 'Bring good food from Kenyan growers to the family table.',
    detail:
      'What grows on healthy land becomes food people can trust. Uzima Farm Shops will carry it from village to city, so families know who grew their food and growers share in its value.',
  },
  {
    n: 4,
    id: 'preserve',
    name: 'Preserve',
    door: '/botanicals',
    line: 'Safeguard biodiversity, indigenous knowledge and cultural heritage.',
    detail:
      'We document what elders and traditional practitioners know about African plants, with respect and consent, and conserve the species that carry that knowledge. Dr Jack Githae’s herbal teas bring it into daily life.',
  },
  {
    n: 5,
    id: 'renew',
    name: 'Renew',
    door: '/wellness',
    line: 'Restore people through movement, rest and time in nature.',
    detail:
      'Land recovers when it is given care and time, and so do we. TereBra Wellness makes room for both, with hikes, yoga and workshops in good company.',
  },
  {
    n: 6,
    id: 'discover',
    name: 'Discover',
    door: '/shule',
    line: 'Learn from research, from elders and from the land.',
    detail:
      'We work with researchers to study and document these plants, so that traditional knowledge and evidence inform each other. TereBra Shule will teach what we learn.',
  },
  {
    n: 7,
    id: 'empower',
    name: 'Empower',
    door: '/shule',
    line: 'Give people the skills to care for land and earn from it.',
    detail:
      'Farmers, young people and families will leave TereBra Shule with skills they can use. Some will restore land of their own, and the cycle begins again.',
  },
]

/** The five workstreams, each with the pillars it carries. `tint` marks them in the loop. */
const tints = ['#7AC943', '#C8A24A', '#4A8A25', '#8B4A2B', '#2B2B2B']
export const workstreams = doors.map((door, i) => ({
  ...door,
  tint: tints[i],
  pillars: pillars.filter((p) => p.door === door.to),
}))
