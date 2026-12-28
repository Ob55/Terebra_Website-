// TereBra Shule.
//
// `courses` are open for enrolment: add one here and it appears on /shule, e.g.
//   { title: 'Start an indigenous tree nursery', format: 'In person, Nyeri', length: '2 days',
//     starts: '14 March 2027', price: 'KES 5,000', body: 'What you will learn.' }
export const courses = []

// Proposed courses from Dennis's v3 design, shown until real ones open. TO CONFIRM (docs/sign-off.md).
// Course lengths are left out until they are agreed. `photo` is a key of data/v3Photos.js.
export const proposed = [
  { photo: 'gardener', level: 'Beginner', title: 'Regenerative Agriculture Fundamentals', body: 'Soil health, composting, water harvesting, cover crops and no-till for small farms.' },
  { photo: 'herbs', level: 'Beginner', title: 'Introduction to Herbal Science', body: 'Botany, traditional uses, preparation and safety of East African plants.' },
  { photo: 'waterTank', level: 'Beginner', title: 'Nutrition and Indigenous Foods', body: 'Traditional African crops, what they offer and how to plan meals with them.' },
  { photo: 'maize', level: 'Intermediate', title: 'Land Restoration in Practice', body: 'Assessing degraded land, planning its restoration, choosing species and monitoring.' },
  { photo: 'solar', level: 'Beginner', title: 'Sustainable Living Systems', body: 'Renewable energy, water, waste and growing food at home.' },
  { photo: 'breath', level: 'Intermediate', title: 'Wellness Facilitation', body: 'Designing and leading wellness activities in nature.' },
]

// Free courses run by other organisations, from Dennis's v3 design. Check the links from time to time.
export const freeCourses = [
  { topic: 'Breathwork', title: 'Breatheology Discovery', provider: 'Breatheology', detail: 'Short videos for beginners.', url: 'https://www.breatheology.com/discovery/' },
  { topic: 'Calm', title: 'Doing What Matters in Times of Stress', provider: 'World Health Organization', detail: 'An illustrated self-help guide with audio.', url: 'https://www.who.int/publications/i/item/9789240003927' },
  { topic: 'Food', title: 'The science of nutrition and healthy eating', provider: 'The Open University', detail: 'An introductory course you take at your own pace.', url: 'https://www.open.edu/openlearn/science-maths-technology/the-science-nutrition-and-healthy-eating/content-section-overview' },
  { topic: 'Land', title: 'Planning seed and seedling supply', provider: 'FAO', detail: 'An online course for restoration projects.', url: 'https://elearning.fao.org/course/view.php?id=898' },
  { topic: 'Farming', title: 'Introduction to agroforestry', provider: 'FAO', detail: 'An online course on trees in farming.', url: 'https://elearning.fao.org/course/view.php?id=879' },
]
