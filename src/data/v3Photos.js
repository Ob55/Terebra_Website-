// Photographs from Dennis's v3 design. TO CONFIRM (docs/sign-off.md): who took each one and that we may
// use it. None is known to show TereBra's own work, so the descriptions do not say so. Two files from the
// design are not used because they carry Dreamstime watermarks (breath-1 and renew-800).
const photo = (name, alt) => ({ src: `/v3/${name}.webp`, alt })

export const v3Photos = {
  hero: photo('home-hero', 'A tractor working in a green field at sunset, with icons for the steps from seed to market'),
  harvest: photo('field-harvest', 'Farm workers filling red crates in a vegetable field beside a greenhouse'),
  crates: photo('produce-crates', 'A man sorting green beans and other vegetables into crates'),
  solar: photo('solar-crops', 'Rows of solar panels standing above vegetable beds'),
  shop: photo('shop-interior', 'A small farm shop with packets on a round wooden stand and shelves behind'),
  valley: photo('hike-valley', 'Four hikers looking over a wide green valley between red hills'),
  garden: photo('garden-mountain', 'A vegetable garden and trees below a rocky mountain'),
  meditation: photo('meditation', 'A man kneeling outdoors with his palms together and eyes closed'),
  breath: photo('forest-breath', 'A woman standing among trees with her face lifted and eyes closed'),
  gardener: photo('gardener', 'A woman in a patterned headwrap tending herbs and flowers'),
  waterTank: photo('water-tank', 'A man standing beside a maize field and raised water tanks'),
  maize: photo('maize-visit', 'A group of people talking in a maize field'),
  hike: { src: '/supplied/hike-957.webp', alt: 'A line of hikers crossing long grass below green hills' },
  yoga: { src: '/supplied/yoga-1200.webp', alt: 'A woman sitting cross-legged outdoors with her eyes closed and trees behind her' },
  herbs: { src: '/supplied/herbs-512.webp', alt: 'Wooden bowls of dried flowers, leaves and seeds seen from above' },
}
