// TereBra Shule.
//
// `courses` are open for enrolment: add one here and it appears on /shule, e.g.
//   { title: 'Start an indigenous tree nursery', format: 'In person, Nyeri', length: '2 days',
//     starts: '14 March 2027', price: 'KES 5,000', body: 'What you will learn.' }
export const courses = []

// Subject areas shown while courses are being prepared. TO CONFIRM (docs/sign-off.md).
export const subjects = [
  { icon: 'restore', photo: 'restore', title: 'Restoring land', body: 'Soil, water and choosing indigenous trees and shrubs.' },
  { icon: 'nursery', photo: 'grow', title: 'Running a nursery', body: 'From collecting seed to field-ready seedlings.' },
  { icon: 'book', photo: 'preserve', title: 'Indigenous plants', body: 'Getting to know African plants and the knowledge around them.' },
  { icon: 'farming', photo: 'empower', title: 'Regenerative farming', body: 'Practices that rebuild soil and keep land productive.' },
  { icon: 'bees', photo: 'nourish', title: 'Livestock and bees', body: 'Husbandry, feeds and beekeeping on an integrated farm.' },
  { icon: 'advisory', photo: 'discover', title: 'Farming as a business', body: 'Planning, costs, markets and records.' },
]

// Free courses run by other organisations, from Dennis's v3 design. Check the links from time to time.
export const freeCourses = [
  { topic: 'Breathwork', title: 'Breatheology Discovery', provider: 'Breatheology', detail: 'Short videos for beginners.', url: 'https://www.breatheology.com/discovery/' },
  { topic: 'Calm', title: 'Doing What Matters in Times of Stress', provider: 'World Health Organization', detail: 'An illustrated self-help guide with audio.', url: 'https://www.who.int/publications/i/item/9789240003927' },
  { topic: 'Food', title: 'The science of nutrition and healthy eating', provider: 'The Open University', detail: 'An introductory course you take at your own pace.', url: 'https://www.open.edu/openlearn/science-maths-technology/the-science-nutrition-and-healthy-eating/content-section-overview' },
  { topic: 'Land', title: 'Planning seed and seedling supply', provider: 'FAO', detail: 'An online course for restoration projects.', url: 'https://elearning.fao.org/course/view.php?id=898' },
  { topic: 'Farming', title: 'Introduction to agroforestry', provider: 'FAO', detail: 'An online course on trees in farming.', url: 'https://elearning.fao.org/course/view.php?id=879' },
]
