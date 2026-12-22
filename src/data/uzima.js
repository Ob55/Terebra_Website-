// The Uzima Collection — TereBra Botanicals teas (Brand Book).
//
// The corporate site lists the public names only. Promise lines, colours and
// brewing rituals live on the Botanicals site, one page per tea.
//
// Exception (21 Dec 2026): `pack` holds each tea's finished pack-front
// artwork. The artwork itself prints the internal code (HT0x) and
// the working name. We show it as designed, but the site's own text still uses
// only the public name and descriptor.
// `tint` is the pack's own background colour, used only to stage the artwork.
const pack = (slug, tint, alt) => ({ base: `/packs/${slug}`, widths: [1200, 600], ratio: '3/4', tint, alt })

export const uzimaTeas = [
  { name: 'Imara', descriptor: 'Move', meaning: 'strong', pack: pack('imara', '#8B4F2A', 'Imara Move pack, Dr Githae’s Uzima Collection, in earth brown') },
  { name: 'Mizani', descriptor: 'Balance', meaning: 'balance', pack: pack('mizani', '#4B5D35', 'Mizani Balance pack, Dr Githae’s Uzima Collection, in olive green') },
  { name: 'Moto', descriptor: 'Spark', meaning: 'fire', pack: pack('moto', '#7A2421', 'Moto Spark pack, Dr Githae’s Uzima Collection, in deep red') },
  { name: 'Shujaa', descriptor: 'Men’s Tonic', meaning: 'hero', pack: pack('shujaa', '#24304F', 'Shujaa Men’s Tonic pack, Dr Githae’s Uzima Collection, in midnight blue') },
  { name: 'Amani', descriptor: 'Calm', meaning: 'peace', pack: pack('amani', '#2D5F5A', 'Amani Calm pack, Dr Githae’s Uzima Collection, in deep teal') },
  { name: 'Pumzi', descriptor: 'Fresh', meaning: 'breath', pack: pack('pumzi', '#2E5670', 'Pumzi Fresh pack, Dr Githae’s Uzima Collection, in slate blue') },
  { name: 'Safi', descriptor: 'Renew', meaning: 'clean', pack: pack('safi', '#55702A', 'Safi Renew pack, Dr Githae’s Uzima Collection, in leaf green') },
]
