// The contract between art and input. Hotspots are generous ellipses sized
// to the visible changed object, never tiny circles hidden inside it.

const d = (id, x, y, rx, ry, label, kind) => ({ id, x, y, rx, ry, label, kind });

export const ROOMS = [
  {
    id: 'greenhouse',
    number: 'Room I',
    title: 'The Clockwork Greenhouse',
    shortTitle: 'Clockwork Greenhouse',
    subtitle: 'Brass flowers open only after midnight',
    difficulty: 'Gentle',
    accent: '#58c7a3',
    differences: [
      d('g1', 150, 120, 58, 58, 'the moon has changed phase', 'shape'),
      d('g2', 460, 125, 62, 62, 'the rose window heart', 'colour'),
      d('g3', 742, 150, 58, 58, 'a brass gear is missing', 'missing'),
      d('g4', 300, 245, 52, 62, 'fireflies in the lantern', 'light'),
      d('g5', 650, 300, 58, 76, 'the owl is looking elsewhere', 'pose'),
      d('g6', 105, 405, 55, 82, 'one moonflower too few', 'count'),
      d('g7', 460, 430, 50, 58, 'the fountain jewel', 'colour'),
      d('g8', 815, 385, 58, 52, 'the luna moth', 'missing'),
      d('g9', 205, 610, 72, 55, 'the watering can turned', 'direction'),
      d('g10', 380, 650, 62, 62, 'the terracotta pattern', 'pattern'),
      d('g11', 720, 590, 58, 58, 'the potting clock', 'pose'),
      d('g12', 560, 712, 76, 52, 'the cat ribbon', 'colour'),
    ],
  },
  {
    id: 'harbor',
    number: 'Room II',
    title: 'The Harbor Festival',
    shortTitle: 'Harbor Festival',
    subtitle: 'Lanterns, tall ships and a very patient gull',
    difficulty: 'Brisk',
    accent: '#f0a35e',
    differences: [
      d('h1', 170, 122, 105, 92, 'the firework colours', 'colour'),
      d('h2', 812, 170, 88, 72, 'the lighthouse lamp', 'light'),
      d('h3', 500, 180, 68, 55, 'the mainmast pennant', 'shape'),
      d('h4', 500, 388, 105, 48, 'the row of portholes', 'count'),
      d('h5', 320, 262, 54, 64, 'one festival lantern', 'shape'),
      d('h6', 680, 95, 52, 52, 'the north star', 'missing'),
      d('h7', 165, 408, 105, 62, 'the market awning stripes', 'pattern'),
      d('h8', 190, 548, 62, 72, 'the fox mask tassel', 'detail'),
      d('h9', 370, 592, 68, 52, 'the coiled mooring rope', 'missing'),
      d('h10', 625, 638, 58, 66, 'the rowboat lantern', 'light'),
      d('h11', 790, 522, 68, 62, 'the gull changed direction', 'direction'),
      d('h12', 470, 728, 110, 48, 'the floating lanterns', 'count'),
    ],
  },
  {
    id: 'kitchen',
    number: 'Room III',
    title: "The Alchemist's Kitchen",
    shortTitle: "Alchemist's Kitchen",
    subtitle: 'Soup, starlight and something in the specimen jar',
    difficulty: 'Tricky',
    accent: '#d97b62',
    differences: [
      d('k1', 150, 160, 78, 88, 'stars in the arched window', 'count'),
      d('k2', 365, 128, 58, 72, 'the hanging herb bundle', 'missing'),
      d('k3', 805, 182, 62, 72, 'the copper pan', 'missing'),
      d('k4', 580, 238, 54, 70, 'the round potion bottle', 'colour'),
      d('k5', 720, 332, 58, 72, 'the specimen jar', 'detail'),
      d('k6', 175, 500, 96, 104, 'the hearth flames', 'light'),
      d('k7', 245, 382, 96, 76, 'the cauldron spoon', 'direction'),
      d('k8', 485, 548, 96, 74, 'the recipe book emblem', 'detail'),
      d('k9', 700, 518, 112, 88, 'the brass balance', 'pose'),
      d('k10', 365, 622, 76, 68, 'glowing herbs in the mortar', 'missing'),
      d('k11', 565, 700, 122, 66, 'the central drawer', 'state'),
      d('k12', 825, 702, 70, 52, 'the clockwork mouse', 'missing'),
    ],
  },
  {
    id: 'museum',
    number: 'Room IV',
    title: 'The Moonlit Museum Hall',
    shortTitle: 'Moonlit Museum',
    subtitle: 'The collection rearranges itself at closing time',
    difficulty: 'Master',
    accent: '#b49ae0',
    differences: [
      d('m1', 300, 95, 112, 54, 'the comet in the skylight', 'missing'),
      d('m2', 475, 208, 78, 62, 'Saturn on the orrery', 'colour'),
      d('m3', 145, 322, 72, 88, 'the painted owl hat', 'detail'),
      d('m4', 800, 288, 72, 92, 'the tapestry crest', 'shape'),
      d('m5', 300, 342, 54, 72, 'the left sconce flame', 'light'),
      d('m6', 650, 342, 54, 78, 'the golden tassel', 'missing'),
      d('m7', 205, 548, 96, 94, 'the left display case', 'shape'),
      d('m8', 475, 512, 84, 98, 'what the griffin holds', 'detail'),
      d('m9', 740, 542, 100, 94, 'the floating crystals', 'count'),
      d('m10', 345, 668, 112, 52, 'the velvet rope', 'colour'),
      d('m11', 500, 728, 82, 48, 'the brass floor star', 'pattern'),
      d('m12', 820, 702, 70, 54, 'the magnifying glass', 'missing'),
    ],
  },
];

export function differenceAt(room, x, y, found) {
  let best = null;
  let bestScore = Infinity;
  for (const item of room.differences) {
    if (found.has(item.id)) continue;
    const score = ((x - item.x) / item.rx) ** 2 + ((y - item.y) / item.ry) ** 2;
    if (score <= 1 && score < bestScore) {
      best = item;
      bestScore = score;
    }
  }
  return best;
}
