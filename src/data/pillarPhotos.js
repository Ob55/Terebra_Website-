// Photographs for the seven pillar sections on /360-approach.
//
// PLACEHOLDERS: openly licensed documentary photographs from Wikimedia Commons,
// each chosen to show what its pillar describes. They are not photographs of
// TereBra's own work, and the captions say only what each photo shows. Replace
// them with TereBra's photography when it exists (see docs/sign-off.md): drop
// `<id>-1200.webp` and `<id>-800.webp` (4:3, under 300 KB) into public/pillars/
// and update the entry below. Credits appear on /credits and in
// public/pillars/CREDITS.txt, as the CC BY / CC BY-SA licences require.
//
// Each file is cropped to 4:3 and resized. Crops of CC BY-SA originals are
// shared under the same licence.

export const pillarPhotos = {
  restore: {
    base: '/pillars/restore',
    widths: [1200, 800],
    ratio: '4/3',
    alt: 'Rows of young mangrove seedlings planted in coastal mud, with older mangroves and open water behind',
    caption: 'Young mangroves planted to restore a coastal forest, Kenya.',
    credit: {
      title: 'Young mangroves (halophytes).jpg',
      artist: 'Queen Asali',
      license: 'CC BY 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by/4.0',
      source: 'https://commons.wikimedia.org/wiki/File:Young_mangroves_(halophytes).jpg',
    },
  },
  grow: {
    base: '/pillars/grow',
    widths: [1200, 800],
    ratio: '4/3',
    alt: 'A man crouching among dense rows of potted tree seedlings under a shade-net nursery roof',
    caption: 'Tending tree seedlings in a community nursery, Kapchorwa, Uganda.',
    credit: {
      title: 'Africa Food Security 20 (10665337483).jpg',
      artist: 'Kate Holt/AusAID',
      license: 'CC BY 2.0',
      licenseUrl: 'https://creativecommons.org/licenses/by/2.0',
      source: 'https://commons.wikimedia.org/wiki/File:Africa_Food_Security_20_(10665337483).jpg',
    },
  },
  preserve: {
    base: '/pillars/preserve',
    widths: [1200, 800],
    ratio: '4/3',
    alt: 'A museum specimen of a Warbugia branch with leaves and green fruits, mounted beside its label',
    caption: 'Warbugia ugandensis, the East African greenheart, documented at the Nairobi National Museum.',
    credit: {
      title: 'A2613-Nairobi National Museum-Warbugia ugadensis.jpg',
      artist: 'A2613',
      license: 'CC BY-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
      source: 'https://commons.wikimedia.org/wiki/File:A2613-Nairobi_National_Museum-Warbugia_ugadensis.jpg',
    },
  },
  discover: {
    base: '/pillars/discover',
    widths: [1200, 800],
    ratio: '4/3',
    alt: 'A scientist in a lab coat and gloves working carefully at a laboratory bench',
    caption: 'A scientist at work in a research laboratory, Nairobi, Kenya.',
    credit: {
      title: 'Africa Food Security Research 6 (10665380363).jpg',
      artist: 'Kate Holt/AusAID',
      license: 'CC BY 2.0',
      licenseUrl: 'https://creativecommons.org/licenses/by/2.0',
      source: 'https://commons.wikimedia.org/wiki/File:Africa_Food_Security_Research_6_(10665380363).jpg',
    },
  },
  nourish: {
    base: '/pillars/nourish',
    widths: [1200, 800],
    ratio: '4/3',
    alt: 'A hand holding a fresh bunch of harvested amaranth leaves above a field',
    caption: 'Freshly harvested terere (amaranth), an African indigenous leaf vegetable, Kenya.',
    credit: {
      title: 'Terere harvesting.jpg',
      artist: 'Anitah Pezz',
      license: 'CC BY-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
      source: 'https://commons.wikimedia.org/wiki/File:Terere_harvesting.jpg',
    },
  },
  empower: {
    base: '/pillars/empower',
    widths: [1200, 800],
    ratio: '4/3',
    alt: 'Two women tending young maize and papaya on their group’s farm plot',
    caption: 'Members of a women’s farming group on their shared plot, Machakos, Kenya.',
    credit: {
      title: 'Women smallholder farmers in Kenya.jpg',
      artist: 'McKay Savage from London, UK',
      license: 'CC BY 2.0',
      licenseUrl: 'https://creativecommons.org/licenses/by/2.0',
      source: 'https://commons.wikimedia.org/wiki/File:Women_smallholder_farmers_in_Kenya.jpg',
    },
  },
  renew: {
    base: '/pillars/renew',
    widths: [1200, 800],
    ratio: '4/3',
    alt: 'A group of people gathered on freshly dug red soil at a tree-planting site, a young seedling in the foreground',
    caption: 'A community tree-planting day, Cherangany Hills, Kenya.',
    credit: {
      title: 'Rachel the tireless tree planter, Kenya photo 2.jpg',
      artist: 'Caroletravis',
      license: 'CC BY-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
      source: 'https://commons.wikimedia.org/wiki/File:Rachel_the_tireless_tree_planter,_Kenya_photo_2.jpg',
    },
  },
}
