// The eight scenes, easiest first. Each difference names the spot a
// player must click (560x420 scene coordinates) and how forgiving the
// click radius is. The painters read the same ids to draw the twin.
// Differences are spread across the whole picture and kept far enough
// apart that a click is never ambiguous; later scenes hide subtler
// changes (a flipped arrow, a missing constellation line) in denser
// pictures.
import { paintMeadow, paintHarbor } from './paint-a.js';
import { paintCafe, paintAlpine } from './paint-b.js';
import { paintMarket, paintObservatory } from './paint-c.js';
import { paintAquarium, paintLibrary } from './paint-d.js';

export const SCENES = [
  {
    id: 'meadow', name: 'Picnic Meadow', paint: paintMeadow, seconds: 120,
    difficulty: 'Easy', accent: '#69b857',
    intro: 'Seven little lies over the picnic blanket.',
    differences: [
      { id: 'kite-color', x: 432, y: 108, r: 38, found: 'The kite changed colour.' },
      { id: 'bird-gone', x: 292, y: 62, r: 30, found: 'A bird slipped away.' },
      { id: 'tree-apples', x: 110, y: 138, r: 40, found: 'Three apples are missing.' },
      { id: 'blanket-stripe', x: 276, y: 350, r: 40, found: 'The blanket was re-dyed.' },
      { id: 'basket-lid', x: 176, y: 326, r: 34, found: 'Someone shut the basket.' },
      { id: 'dog-ear', x: 406, y: 332, r: 34, found: 'The dog lost its brown ear.' },
      { id: 'flower-color', x: 84, y: 386, r: 36, found: 'Those flowers turned yellow.' },
    ],
  },
  {
    id: 'harbor', name: 'Harbor at Dawn', paint: paintHarbor, seconds: 150,
    difficulty: 'Easy', accent: '#3aa3c2',
    intro: 'Nine changes on the morning tide.',
    differences: [
      { id: 'gull-gone', x: 92, y: 70, r: 30, found: 'A gull slipped away.' },
      { id: 'pennant', x: 266, y: 112, r: 32, found: 'The pennant changed colour.' },
      { id: 'sail-patch', x: 259, y: 213, r: 34, found: 'Someone patched the sail.' },
      { id: 'lighthouse-stripes', x: 478, y: 204, r: 40, found: 'The lighthouse was repainted.' },
      { id: 'cottage-window', x: 442, y: 254, r: 28, found: 'The cottage window went dark.' },
      { id: 'pier-sign', x: 71, y: 291, r: 40, found: 'Pier 9 is suddenly Pier 6.' },
      { id: 'crate-gone', x: 472, y: 339, r: 38, found: 'A crate walked off.' },
      { id: 'bucket', x: 322, y: 382, r: 30, found: 'The bucket turned yellow.' },
      { id: 'bunting-flag', x: 162, y: 320, r: 30, found: 'A bunting flag is missing.' },
    ],
  },
  {
    id: 'cafe', name: 'The Corner Café', paint: paintCafe, seconds: 170,
    difficulty: 'Medium', accent: '#e8a34d',
    intro: 'Ten small changes, between the cups.',
    differences: [
      { id: 'bulb-gone', x: 178, y: 54, r: 28, found: 'One string bulb is missing.' },
      { id: 'picture-sun', x: 104, y: 94, r: 34, found: 'The picture turned to night.' },
      { id: 'lamp-off', x: 292, y: 74, r: 36, found: 'The middle lamp went out.' },
      { id: 'clock-hands', x: 452, y: 84, r: 36, found: 'The clock tells another time.' },
      { id: 'plant-pot', x: 522, y: 40, r: 32, found: 'The hanging pot changed colour.' },
      { id: 'menu-price', x: 498, y: 198, r: 36, found: 'The tart got expensive.' },
      { id: 'jar-color', x: 428, y: 240, r: 28, found: 'That jam is a different flavour.' },
      { id: 'cup-gone', x: 98, y: 302, r: 30, found: 'A coffee vanished.' },
      { id: 'cat-bell', x: 232, y: 346, r: 30, found: 'The café cat lost its bell.' },
      { id: 'cushion', x: 344, y: 364, r: 36, found: 'The cushion was swapped.' },
    ],
  },
  {
    id: 'alpine', name: 'Alpine Cabin', paint: paintAlpine, seconds: 195,
    difficulty: 'Medium', accent: '#7ec8f2',
    intro: 'Eleven changes in the falling snow.',
    differences: [
      { id: 'moon-phase', x: 486, y: 62, r: 36, found: 'The moon became a crescent.' },
      { id: 'smoke-gone', x: 364, y: 68, r: 34, found: 'The chimney stopped smoking.' },
      { id: 'icicle-gone', x: 258, y: 204, r: 28, found: 'Two icicles melted away.' },
      { id: 'wreath-bow', x: 292, y: 296, r: 32, found: 'The wreath bow changed colour.' },
      { id: 'window-light', x: 229, y: 261, r: 32, found: 'A cabin window went dark.' },
      { id: 'ski-color', x: 398, y: 306, r: 32, found: 'The skis were repainted.' },
      { id: 'ornament', x: 464, y: 296, r: 30, found: 'One bauble changed colour.' },
      { id: 'sled-gone', x: 452, y: 364, r: 38, found: 'The sled was taken away.' },
      { id: 'log-count', x: 180, y: 370, r: 34, found: 'The top log is missing.' },
      { id: 'snowman-scarf', x: 128, y: 338, r: 34, found: 'His scarf changed colour.' },
      { id: 'sign-number', x: 82, y: 290, r: 36, found: 'Pine 7 is suddenly Pine 1.' },
    ],
  },
  {
    id: 'market', name: 'Night Market', paint: paintMarket, seconds: 215,
    difficulty: 'Hard', accent: '#ff7eb0',
    intro: 'Twelve changes under the lanterns. Good luck.',
    differences: [
      { id: 'star-gone', x: 92, y: 52, r: 28, found: 'The brightest star blinked out.' },
      { id: 'moon-flip', x: 480, y: 62, r: 38, found: 'The moon faces the other way.' },
      { id: 'lantern-color', x: 112, y: 127, r: 30, found: 'One lantern changed colour.' },
      { id: 'awning-stripe', x: 116, y: 182, r: 42, found: 'The fruit awning was re-dyed.' },
      { id: 'fruit-swap', x: 74, y: 296, r: 38, found: 'Oranges became apples.' },
      { id: 'sign-text', x: 300, y: 222, r: 30, found: 'NOODLES lost its S.' },
      { id: 'steam-gone', x: 300, y: 258, r: 26, found: 'The pot stopped steaming.' },
      { id: 'stool-gone', x: 262, y: 368, r: 30, found: 'A stool is missing.' },
      { id: 'cat-eyes', x: 322, y: 378, r: 30, found: 'The market cat closed its eyes.' },
      { id: 'sack-gone', x: 196, y: 368, r: 34, found: 'The grain sack vanished.' },
      { id: 'teapot-color', x: 468, y: 288, r: 36, found: 'The teapot changed colour.' },
      { id: 'banner-flag', x: 507, y: 332, r: 30, found: 'A banner flag is missing.' },
    ],
  },
  {
    id: 'observatory', name: 'Desert Observatory', paint: paintObservatory, seconds: 235,
    difficulty: 'Expert', accent: '#b18cff',
    intro: 'Thirteen lies among the stars.',
    differences: [
      { id: 'planet-ring', x: 92, y: 74, r: 40, found: 'The planet lost its ring.' },
      { id: 'star-gone', x: 214, y: 54, r: 28, found: 'A bright star blinked out.' },
      { id: 'constellation', x: 351, y: 82, r: 36, found: 'A constellation line is missing.' },
      { id: 'moon-crater', x: 496, y: 72, r: 32, found: 'A moon crater vanished.' },
      { id: 'dish-tilt', x: 168, y: 206, r: 38, found: 'The dish tilts the other way.' },
      { id: 'dome-window', x: 384, y: 216, r: 30, found: 'The dome window went dark.' },
      { id: 'telescope-stripe', x: 450, y: 192, r: 32, found: 'The telescope stripe changed colour.' },
      { id: 'sign-arrow', x: 62, y: 284, r: 36, found: 'The sign points the other way.' },
      { id: 'tent-flag', x: 250, y: 247, r: 30, found: 'The tent flag changed colour.' },
      { id: 'cactus-flower', x: 132, y: 300, r: 34, found: 'The cactus flower turned yellow.' },
      { id: 'campfire-log', x: 330, y: 362, r: 36, found: 'A campfire log is missing.' },
      { id: 'lantern-color', x: 397, y: 330, r: 28, found: 'The path lantern changed colour.' },
      { id: 'fox-tail', x: 540, y: 348, r: 32, found: 'The fox lost its white tail tip.' },
    ],
  },
  {
    id: 'aquarium', name: 'Coral Aquarium', paint: paintAquarium, seconds: 250,
    difficulty: 'Expert', accent: '#2fd4c4',
    intro: 'Fourteen lies under the surface.',
    differences: [
      { id: 'depth-sign', x: 120, y: 40, r: 34, found: 'The depth sign lost 30 metres.' },
      { id: 'turtle-plate', x: 158, y: 92, r: 36, found: 'A turtle shell plate vanished.' },
      { id: 'lead-fish', x: 404, y: 88, r: 38, found: 'The lead fish turned purple.' },
      { id: 'straggler', x: 318, y: 168, r: 32, found: 'A straggler left the school.' },
      { id: 'jellyfish', x: 492, y: 158, r: 38, found: 'The jellyfish drifted away.' },
      { id: 'seahorse', x: 108, y: 252, r: 34, found: 'The seahorse turned blue.' },
      { id: 'mast-flag', x: 256, y: 207, r: 32, found: 'The wreck flag changed colour.' },
      { id: 'octopus', x: 516, y: 272, r: 36, found: 'The octopus turned blue.' },
      { id: 'seaweed', x: 212, y: 300, r: 38, found: 'The tall seaweed was cut down.' },
      { id: 'coral', x: 462, y: 330, r: 38, found: 'The pink coral turned blue.' },
      { id: 'chest', x: 296, y: 352, r: 40, found: 'Someone shut the treasure chest.' },
      { id: 'clam', x: 182, y: 378, r: 34, found: 'The clam shut on its pearl.' },
      { id: 'starfish', x: 88, y: 392, r: 32, found: 'The starfish turned blue.' },
      { id: 'crab-claw', x: 422, y: 384, r: 30, found: 'The crab lost a claw.' },
    ],
  },
  {
    id: 'library', name: 'The Grand Library', paint: paintLibrary, seconds: 270,
    difficulty: 'Master', accent: '#e8c34d',
    intro: 'Fifteen lies between the shelves. The last hunt.',
    differences: [
      { id: 'portrait', x: 452, y: 66, r: 34, found: 'The portrait turned to night.' },
      { id: 'plant-pot', x: 524, y: 44, r: 30, found: 'The hanging pot changed colour.' },
      { id: 'curtains', x: 238, y: 130, r: 34, found: 'The curtains were re-dyed.' },
      { id: 'vase', x: 116, y: 168, r: 34, found: 'The vase and its flowers vanished.' },
      { id: 'gold-book', x: 481, y: 171, r: 30, found: 'One book turned to gold.' },
      { id: 'ladder-rung', x: 204, y: 222, r: 32, found: 'A ladder rung is missing.' },
      { id: 'lamp-shade', x: 522, y: 235, r: 34, found: 'The lamp shade changed colour.' },
      { id: 'globe', x: 452, y: 300, r: 38, found: 'The continents turned to desert.' },
      { id: 'clock', x: 96, y: 255, r: 30, found: 'The mantel clock tells another time.' },
      { id: 'fireplace', x: 96, y: 322, r: 38, found: 'The fire went out.' },
      { id: 'book-stack', x: 202, y: 318, r: 34, found: 'The top book walked off.' },
      { id: 'cushion', x: 318, y: 317, r: 36, found: 'The armchair cushion was swapped.' },
      { id: 'cup', x: 420, y: 346, r: 30, found: 'The teacup vanished.' },
      { id: 'rug', x: 130, y: 392, r: 34, found: 'The rug was re-dyed blue.' },
      { id: 'cat-patch', x: 240, y: 380, r: 34, found: 'The library cat lost its patch.' },
    ],
  },
];

export const TOTAL_DIFFERENCES = SCENES.reduce((n, s) => n + s.differences.length, 0);