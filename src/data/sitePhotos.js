// Photographs used outside the 360° approach page (Land restoration,
// Knowledge Keepers, Home).
//
// PLACEHOLDERS: openly licensed documentary photographs from Wikimedia Commons,
// chosen to match what each section says. None of them shows TereBra's own
// work, and none shows Dr Jack Githae: his portrait slots use forest
// photographs until an approved portrait exists (docs/sign-off.md). Credits
// appear on /credits and in public/photos/CREDITS.txt. Each file is cropped and
// resized; crops of CC BY-SA originals are shared under the same licence.

const commons = (file) => `https://commons.wikimedia.org/wiki/File:${file}`
const BY2 = { license: 'CC BY 2.0', licenseUrl: 'https://creativecommons.org/licenses/by/2.0' }
const BYSA4 = { license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0' }

export const sitePhotos = {
  // Land restoration — "The indigenous species we propagate"
  species: {
    base: '/photos/species',
    widths: [1200, 800],
    ratio: '4/3',
    alt: 'A man in a blue shirt checking rows of young tree seedlings in a shaded nursery',
    caption: 'A community tree nursery in the Kerio Valley, Kenya.',
    credit: { title: 'Kerio Valley tree nursery.jpg', artist: 'Trees ForTheFuture', ...BY2, source: commons('Kerio_Valley_tree_nursery.jpg') },
  },
  // Land restoration — degraded vs restored (illustrative, two different places)
  degraded: {
    base: '/photos/degraded',
    widths: [1200, 800],
    ratio: '16/10',
    alt: 'A steep riverbank of bare soil, cut away by erosion, above muddy water',
    caption: 'Degraded land. Soil washed away along an eroded riverbank, Migori, Kenya.',
    credit: { title: 'Ragana river .jpg', artist: 'Duncan wankio wankuru', ...BYSA4, source: commons('Ragana_river_.jpg') },
  },
  restored: {
    base: '/photos/restored',
    widths: [1200, 800],
    ratio: '16/10',
    alt: 'A hillside covered in dense regrown shrubs and trees under a cloudy sky',
    caption: 'Restored land. Woodland regrowing on a hillside protected as an exclosure, Tigray, Ethiopia.',
    credit: { title: 'Lafa exclosure 3.jpg', artist: 'Jan Nyssen', ...BYSA4, source: commons('Lafa_exclosure_3.jpg') },
  },
  // Knowledge Keepers — opening (stands in for Dr Githae's portrait)
  kkForest: {
    base: '/photos/kk-forest',
    widths: [880, 600],
    ratio: '4/5',
    alt: 'Moss-draped trees and dense green undergrowth in a montane forest',
    caption: 'Montane forest on Mount Kenya, along the Naro Moru River trail.',
    credit: { title: 'Montane forest on Mount Kenya.jpg', artist: 'Daniel Case', ...BYSA4, source: commons('Montane_forest_on_Mount_Kenya.jpg') },
  },
  // Knowledge Keepers — Indigenous Knowledge Centre
  collections: {
    base: '/photos/collections',
    widths: [1200, 800],
    ratio: '4/3',
    alt: 'A long museum gallery lined with framed botanical illustrations and plant specimens',
    caption: 'Botanical collections on display at the Nairobi National Museum.',
    credit: { title: 'A2613-Nairobi National Museum-Plant collections.jpg', artist: 'A2613', ...BYSA4, source: commons('A2613-Nairobi_National_Museum-Plant_collections.jpg') },
  },
  // Home — Knowledge Keepers feature (stands in for Dr Githae's portrait)
  homeForest: {
    base: '/photos/home-forest',
    widths: [880, 600],
    ratio: '4/5',
    alt: 'Twisting trees above thick green understory in a highland forest',
    caption: 'Montane forest with understory, Mount Kenya.',
    credit: { title: 'Montane forest with understory, Mount Kenya.jpg', artist: 'Daniel Case', ...BYSA4, source: commons('Montane_forest_with_understory,_Mount_Kenya.jpg') },
  },
  // Home — "From our villages to your dinner table"
  market: {
    base: '/photos/market',
    widths: [1200, 800],
    ratio: '4/3',
    alt: 'A market stall piled with tomatoes, green beans, butternut and other fresh vegetables',
    caption: 'Fresh produce at a vegetable stall on the outskirts of Nairobi, Kenya.',
    credit: { title: 'A vegetable stall in the outskirts of Nairobi, Kenya.jpg', artist: 'Terryngari', ...BYSA4, source: commons('A_vegetable_stall_in_the_outskirts_of_Nairobi,_Kenya.jpg') },
  },
}
