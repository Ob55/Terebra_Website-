// The five ways into TereBra: homepage hero, "Explore" menu and footer.
// Everything on the site points back to wellness, so each door names its part in it (`part`), and
// `thread` closes that door's page. AgriServices, Uzima Farm Shops and Botanicals are the three
// brands (brands.js); Wellness and Shule are programmes that serve all three.
export const doors = [
  {
    name: 'AgriServices', to: '/agriservices', icon: 'restore', part: 'Healthy land',
    line: 'Land restoration and farm advice',
    thread: 'Wellness starts in the soil. Healthy land holds water, feeds plants and animals, and grows the food and herbs we live on.',
  },
  {
    name: 'Uzima Farm Shops', to: '/uzima', icon: 'harvest', part: 'Good food',
    line: 'Food from Kenyan growers',
    thread: 'Wellness is what is on your plate. Knowing who grew your food, and how, is part of eating well.',
  },
  {
    name: 'Botanicals', to: '/botanicals', icon: 'farming', part: 'Daily rituals',
    line: 'Dr Githae’s herbal teas',
    thread: 'Wellness is a daily habit. A cup of herbal tea is a reason to pause, made from plants that belong to this land.',
  },
  {
    name: 'TereBra Wellness', to: '/wellness', icon: 'wellness', part: 'Moving and resting',
    line: 'Hikes, yoga, workshops and bookings',
    thread: 'Wellness is time you give yourself, outdoors and with other people.',
  },
  {
    name: 'TereBra Shule', to: '/shule', icon: 'book', part: 'Knowing how',
    line: 'Courses, and an assistant to ask',
    thread: 'Wellness is knowledge you can use, passed from the people who hold it to the people who need it.',
  },
]
