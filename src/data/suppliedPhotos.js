// Photographs from Dennis's v3 design (branch `dennis/v3-redesign`), cropped to 4:3.
//
// TO CONFIRM before publishing (docs/sign-off.md): who took each one and that we may use it. They are
// illustrations. None is known to show a TereBra shop, event or person, so the captions do not say so.
const photo = (name, widths, alt, caption) => ({ base: `/supplied/${name}`, widths, ratio: '4/3', alt, caption })

export const suppliedPhotos = {
  farmShop: photo('farm-shop', [960, 640], 'Wooden crates of broccoli, cabbage, bananas and oranges below a shelf of jam jars', 'The kind of shop we have in mind. This is not one of our shops.'),
  hike: photo('hike', [957, 640], 'A line of hikers crossing long grass below green hills', 'Walking together through open hills.'),
  yoga: photo('yoga', [1200, 640], 'A woman sitting cross-legged outdoors with her eyes closed and trees behind her', 'Quiet time among the trees.'),
  herbs: photo('herbs', [512, 384], 'Wooden bowls of dried flowers, leaves and seeds seen from above', 'Dried flowers, leaves and seeds.'),
}
