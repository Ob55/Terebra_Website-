// The Uzima Collection — TereBra Botanicals teas (Brand Book).
//
// The corporate site lists the public names only. Promise lines, colours and
// brewing rituals live on the Botanicals site, one page per tea.
//
// Exception (21 Dec 2026): `pack` holds each tea's finished pack-front
// artwork. The artwork itself prints the internal code (HT0x) and
// the working name. We show it as designed, but the site's own text still uses
// only the public name and descriptor.
// `slug` is the tea's id in the shop: the ERP matches it to a product when an order is placed.
// `price` is what the shop shows, so keep it the same as the ERP's price. `onSale: true` lets customers
// buy it; without it "Add to cart" answers "Low stock" (docs/shop.md).
// `tint` is the pack's own background colour, used only to stage the artwork.
const pack = (slug, tint, alt) => ({ base: `/packs/${slug}`, widths: [1200, 600], ratio: '3/4', tint, alt })

export const uzimaTeas = [
  { slug: 'imara', name: 'Imara', price: 4000, descriptor: 'Move', meaning: 'strong', pack: pack('imara', '#8B4F2A', 'Imara Move pack, Dr Githae’s Uzima Collection, in earth brown') },
  { slug: 'mizani', name: 'Mizani', price: 4000, descriptor: 'Balance', meaning: 'balance', pack: pack('mizani', '#4B5D35', 'Mizani Balance pack, Dr Githae’s Uzima Collection, in olive green') },
  { slug: 'moto', name: 'Moto', price: 4000, descriptor: 'Spark', meaning: 'fire', pack: pack('moto', '#7A2421', 'Moto Spark pack, Dr Githae’s Uzima Collection, in deep red') },
  { slug: 'shujaa', name: 'Shujaa', price: 4000, descriptor: 'Men’s Tonic', meaning: 'hero', pack: pack('shujaa', '#24304F', 'Shujaa Men’s Tonic pack, Dr Githae’s Uzima Collection, in midnight blue') },
  { slug: 'amani', name: 'Amani', price: 4000, descriptor: 'Calm', meaning: 'peace', pack: pack('amani', '#2D5F5A', 'Amani Calm pack, Dr Githae’s Uzima Collection, in deep teal') },
  { slug: 'pumzi', name: 'Pumzi', price: 4000, descriptor: 'Fresh', meaning: 'breath', pack: pack('pumzi', '#2E5670', 'Pumzi Fresh pack, Dr Githae’s Uzima Collection, in slate blue') },
  { slug: 'safi', name: 'Safi', price: 4000, descriptor: 'Renew', meaning: 'clean', pack: pack('safi', '#55702A', 'Safi Renew pack, Dr Githae’s Uzima Collection, in leaf green') },
]

// Sold at KES 1 to check payments. Remove it from `shopItems` when testing is over.
export const testItem = { slug: 'test', name: 'Payment test', price: 1, onSale: true, descriptor: 'KES 1', meaning: 'not for sale', pack: pack('safi', '#55702A', 'Payment test item, not a product') }

export const shopItems = [testItem, ...uzimaTeas]
