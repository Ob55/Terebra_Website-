// Photographs behind the homepage hero. With more than one, they cycle.
//
// PLACEHOLDER: an openly licensed photograph of an indigenous tree nursery in
// Kenya, until TereBra supplies its own. To swap it, drop `<slug>-<width>.webp`
// files into `public/hero/`, update the entry below and public/hero/CREDITS.txt.
// Aim for a 1600px or wider original. Credits are listed on /credits.

export const heroImages = [
  {
    slug: 'nursery',
    widths: [1200, 800],
    alt: 'A man checking rows of young tree seedlings in a shaded nursery',
    credit: {
      title: 'Kerio Valley tree nursery.jpg',
      artist: 'Trees ForTheFuture',
      license: 'CC BY 2.0',
      licenseUrl: 'https://creativecommons.org/licenses/by/2.0',
      source: 'https://commons.wikimedia.org/wiki/File:Kerio_Valley_tree_nursery.jpg',
    },
  },
]

/** src/srcset/sizes for a hero photograph, which always spans the viewport. */
export function heroSrcSet({ slug, widths: [large, small] }) {
  return {
    src: `/hero/${slug}-${large}.webp`,
    srcSet: `/hero/${slug}-${small}.webp ${small}w, /hero/${slug}-${large}.webp ${large}w`,
    sizes: '100vw',
  }
}
