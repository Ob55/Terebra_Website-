// TereBra Wellness. Everything on /wellness comes from this file (docs/shule-wellness.md).
//
// `events` are listed by date and disappear the day after they happen. `status`:
//   'planned'  the date is provisional and people register interest. No price is needed.
//   'open'     confirmed. Add `price` (KES) and `places` (left). The button says Book.
//   'full'     confirmed and sold out. People can join the waiting list.
// `scene` picks the drawing on the card (components/EventScene.jsx). A real photograph replaces it:
//   photo: { src: '/wellness/ngong.webp', alt: 'What the photograph shows' }
//
// TO CONFIRM (docs/sign-off.md): every event below is a proposal. Trail distances and times come from
// public hiking guides, read on 27 December 2026. Check them on a recce before opening bookings.
export const events = [
  {
    id: 'karura-plant-walk', type: 'hike', status: 'planned', scene: 'forest',
    title: 'Karura Forest plant walk', place: 'Karura Forest, Nairobi',
    date: '2027-01-23', start: '9am', hours: '3 to 4 hours', distance: '10 km', level: 'Easy',
    summary: 'A gentle forest walk with stops to meet indigenous trees and plants, and herbal tea at the end.',
    plan: ['Meet at the gate and warm up', 'Walk the forest trails at an easy pace', 'Stop to learn about indigenous trees and shrubs', 'Finish with herbal tea'],
    bring: ['Comfortable walking shoes', 'Water', 'A light jacket', 'Your ID for the park entry rate'],
    note: 'Park entry is paid at the gate.',
  },
  {
    id: 'forest-yoga', type: 'yoga', status: 'planned', scene: 'sunrise',
    title: 'Morning yoga outdoors', place: 'Nairobi, venue to be confirmed',
    date: '2027-01-30', start: '8am', hours: '1 hour', level: 'Easy',
    summary: 'Slow stretching and breathing in the fresh air. Suitable if you have never tried yoga.',
    plan: ['Arrive and settle', 'Gentle warm up', 'A slow session led by an instructor', 'Quiet time and herbal tea'],
    bring: ['A yoga mat if you have one', 'Loose clothing', 'Water', 'A warm layer'],
  },
  {
    id: 'home-nursery', type: 'workshop', status: 'planned', scene: 'nursery',
    title: 'Start a tree nursery at home', place: 'Sharp Center, Muthaiga, Nairobi',
    date: '2027-02-06', start: '10am', hours: '3 hours', level: 'Easy',
    summary: 'Raise indigenous trees from seed in a small space. You take home what you plant.',
    plan: ['Choosing and preparing seed', 'Mixing soil and filling pots', 'Watering, shade and care', 'Plant your own to take home'],
    bring: ['Clothes that can get muddy', 'A box or bag to carry your pots', 'A notebook'],
  },
  {
    id: 'ngong-hills', type: 'hike', status: 'planned', scene: 'ridge',
    title: 'Ngong Hills ridge walk', place: 'Ngong Hills, Kajiado',
    date: '2027-02-13', start: '7am', hours: '4 to 5 hours', distance: '11 km', level: 'Moderate',
    summary: 'Walk the full ridge from Ngong to Kona Baridi, with the Rift Valley on one side and Nairobi on the other.',
    plan: ['Meet in Ngong and register at the forest gate', 'Walk the ridge from hill to hill', 'Lunch with a view of the Rift Valley', 'Finish at Kona Baridi'],
    bring: ['Hiking shoes with grip', 'Two litres of water', 'Packed lunch', 'Windproof jacket', 'Hat and sunscreen'],
    note: 'We walk as one group with a forest service escort.',
  },
  {
    id: 'indigenous-kitchen', type: 'workshop', status: 'planned', scene: 'kitchen',
    title: 'Cooking with indigenous vegetables', place: 'Nairobi, venue to be confirmed',
    date: '2027-02-20', start: '10am', hours: '3 hours', level: 'Easy',
    summary: 'Cook and share a meal of terere, managu and other vegetables that grow well here.',
    plan: ['Getting to know the vegetables', 'Washing, preparing and cooking', 'Eat together', 'Growing them at home'],
    bring: ['An apron', 'A container for leftovers'],
    note: 'Tell us about any food allergy when you register.',
  },
  {
    id: 'longonot', type: 'hike', status: 'planned', scene: 'crater',
    title: 'Mount Longonot crater rim', place: 'Mount Longonot National Park, Nakuru',
    date: '2027-02-27', start: '6am', hours: '5 to 6 hours', distance: '13.5 km', height: '2,776 m', level: 'Hard',
    summary: 'A steep climb to the rim of an old volcano, then a full loop around the crater.',
    plan: ['Leave Nairobi early', 'Climb 3 km to the crater rim', 'Loop 7 km around the rim over the summit', 'Return to the gate for lunch'],
    bring: ['Hiking shoes with good grip', 'Three litres of water', 'Packed lunch and snacks', 'Hat and sunscreen', 'A scarf or mask for dust'],
    note: 'Parts of the rim are steep and loose. Park entry is paid separately.',
  },
  {
    id: 'yoga-tea', type: 'yoga', status: 'planned', scene: 'evening',
    title: 'Evening yoga and herbal tea', place: 'Nairobi, venue to be confirmed',
    date: '2027-03-05', start: '6pm', hours: '1 hour 30 minutes', level: 'Easy',
    summary: 'End the week with slow movement, rest and a pot of tea shared with the group.',
    plan: ['Arrive and settle', 'A slow evening session', 'Guided rest', 'Tea and conversation'],
    bring: ['A yoga mat if you have one', 'Loose clothing', 'A warm layer or blanket'],
  },
  {
    id: 'elephant-hill', type: 'hike', status: 'planned', scene: 'moorland',
    title: 'Elephant Hill, Aberdares', place: 'Njabini, Nyandarua',
    date: '2027-03-13', start: '5am', hours: '8 to 10 hours', distance: '18 km', height: '3,600 m', level: 'Very hard',
    summary: 'A long day through bamboo and moorland to a high summit. For people who already hike often.',
    plan: ['Leave Nairobi before dawn', 'Forest road and bamboo', 'Climb through open moorland to the summit', 'Return the same way'],
    bring: ['Waterproof hiking boots', 'Rain jacket and warm layers', 'Three litres of water', 'Lunch and energy snacks', 'Head torch'],
    note: 'High altitude and cold, wet weather. We may ask about recent hikes before we confirm your place.',
  },
]

// What /wellness shows today: planned activities from Dennis's v3 design, with no dates or prices until
// they are agreed. `events` above, with its provisional dates, is not shown (components/EventCalendar.jsx).
// `photo` is a key of data/v3Photos.js. The design gave Murang'a and Nandi as the counties, but
// data/locations.js says Nyeri and Nakuru, so only the place names are shown until that is settled.
export const activities = [
  { id: 'forest-walk', type: 'Hike', title: 'Forest Restoration Walk', time: 'Half day', place: 'Kigogoini', level: 'All levels', photo: 'hike', body: 'Walk through indigenous forest and learn about native tree species, soil and how a forest recovers.' },
  { id: 'sunrise-yoga', type: 'Yoga', title: 'Sunrise Yoga in the Forest', time: 'Morning session', place: 'Kigogoini', level: 'Beginner', photo: 'yoga', body: 'Gentle morning yoga surrounded by indigenous trees.' },
  { id: 'breathwork', type: 'Breathwork', title: 'Forest Breathwork', time: 'Morning session', place: 'Kigogoini', level: 'All levels', photo: 'breath', body: 'Guided breathing under the forest canopy, with time to slow down and rest.' },
  { id: 'tea-blending', type: 'Workshop', title: 'Herbal Tea Blending Masterclass', time: 'Half day', place: 'Kigogoini', level: 'All levels', photo: 'herbs', body: 'Learn the art of herbal blending and take home a custom blend of your own.' },
  { id: 'biodiversity', type: 'Hike', title: 'Biodiversity Trail', time: 'Full day', place: 'Kiptangwanyi', level: 'Intermediate', photo: 'garden', body: 'A guided trail through highland forest to look for plants and birds.' },
  { id: 'retreat', type: 'Retreat', title: 'Weekend Wellness Retreat', time: 'Friday to Sunday', place: 'Kigogoini', level: 'All levels', photo: 'meditation', body: 'Two nights in the forest with yoga, guided meditation, nature walks, workshops and farm-to-table meals.' },
]

export const eventTypes = [
  { id: 'hike', name: 'Hikes', one: 'Hike' },
  { id: 'yoga', name: 'Yoga', one: 'Yoga' },
  { id: 'workshop', name: 'Workshops', one: 'Workshop' },
]

export const levels = [
  { name: 'Easy', body: 'Mostly flat or gentle. Good for a first time and for families.' },
  { name: 'Moderate', body: 'Some climbs, up to five hours. You walk regularly.' },
  { name: 'Hard', body: 'Steep and long. You have hiked before and feel fit.' },
  { name: 'Very hard', body: 'A full day at altitude. You hike often.' },
]

// centres: { name, place, body, services: ['Yoga', 'Massage'] }
//          List a centre only once it has agreed in writing.
export const centres = []

export const bookingOptions = ['A private hike', 'A private yoga session', 'A private workshop', 'A wellness appointment', 'A group or company booking']

const inKenya = (options) => (iso) => new Intl.DateTimeFormat('en-GB', { ...options, timeZone: 'UTC' }).format(new Date(iso))
export const longDate = inKenya({ weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
export const dayOf = inKenya({ day: 'numeric' })
export const monthOf = inKenya({ month: 'short' })
export const weekdayOf = inKenya({ weekday: 'short' })

export const actionFor = { planned: 'Register interest', open: 'Book a place', full: 'Join the waiting list' }
export const bookingLabel = (e) => `${e.title}, ${longDate(e.date)}`
