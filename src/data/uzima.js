// The Uzima Collection — TereBra Botanicals teas (Brand Book).
//
// The corporate site lists the public names only. Promise lines, colours and
// brewing rituals live on the Botanicals site, one page per tea.
//
// Exception (21 Dec 2026): `pack` holds each tea's finished pack-front
// artwork. The artwork itself prints the internal code (HT0x) and
// the working name. We show it as designed, but the site's own text still uses
// only the public name and descriptor.
// `slug` is the tea's id in the shop: the ERP matches it to a product and owns its
// price and stock (docs/shop.md).
// `tint` is the pack's own background colour, used only to stage the artwork.
const pack = (slug, tint, alt) => ({ base: `/packs/${slug}`, widths: [1200, 600], ratio: '3/4', tint, alt })

export const uzimaTeas = [
  { slug: 'imara', name: 'Imara', descriptor: 'Move', meaning: 'strong', pack: pack('imara', '#8B4F2A', 'Imara Move pack, Dr Githae’s Uzima Collection, in earth brown') },
  { slug: 'mizani', name: 'Mizani', descriptor: 'Balance', meaning: 'balance', pack: pack('mizani', '#4B5D35', 'Mizani Balance pack, Dr Githae’s Uzima Collection, in olive green') },
  { slug: 'moto', name: 'Moto', descriptor: 'Spark', meaning: 'fire', pack: pack('moto', '#7A2421', 'Moto Spark pack, Dr Githae’s Uzima Collection, in deep red') },
  { slug: 'shujaa', name: 'Shujaa', descriptor: 'Men’s Tonic', meaning: 'hero', pack: pack('shujaa', '#24304F', 'Shujaa Men’s Tonic pack, Dr Githae’s Uzima Collection, in midnight blue') },
  { slug: 'amani', name: 'Amani', descriptor: 'Calm', meaning: 'peace', pack: pack('amani', '#2D5F5A', 'Amani Calm pack, Dr Githae’s Uzima Collection, in deep teal') },
  { slug: 'pumzi', name: 'Pumzi', descriptor: 'Fresh', meaning: 'breath', pack: pack('pumzi', '#2E5670', 'Pumzi Fresh pack, Dr Githae’s Uzima Collection, in slate blue') },
  { slug: 'safi', name: 'Safi', descriptor: 'Renew', meaning: 'clean', pack: pack('safi', '#55702A', 'Safi Renew pack, Dr Githae’s Uzima Collection, in leaf green') },
]

// Local payment testing only: a KES 1 item. DEV is false in every build, so it cannot reach the live site.
if (import.meta.env?.DEV) {
  uzimaTeas.push({ slug: 'test', name: 'Test item', descriptor: 'Payment test', meaning: 'not for sale', pack: pack('safi', '#55702A', 'Test item for trying a payment') })
}
