// Scenes 13-14: a pirate cove at sunset and a wizard's workshop.
// The two biggest hunts in the game, nineteen and twenty differences.
// A ship, an island and a beach give the cove three pictures in one;
// shelves of bottles and books give the workshop's lies honest clutter
// to hide behind. Waves roll, the flag snaps, the brew bubbles and
// sparkles drift, identically on both panels.
import {
  sky, disc, ell, box, rbox, poly, line, curve, label, glow,
  speckles, seeded, vignette, sparkle, ring, cloud, bird, cat,
} from './kit.js';

// ---------- Scene 13: Pirate Cove ----------

function palmTree(ctx, changed, t) {
  const sway = Math.sin(t * 0.9) * 3;
  const topX = 452 + sway, topY = 84;
  // Curved trunk with ring marks.
  curve(ctx, 478, 252, 462, 170, topX, topY + 6, '#8a5f33', 13);
  curve(ctx, 478, 252, 462, 170, topX, topY + 6, '#a06a38', 7);
  for (let i = 0; i < 5; i++) {
    const y = 228 - i * 30, x = 472 - i * 4;
    curve(ctx, x - 7, y, x, y + 4, x + 7, y, '#6b4226', 2.4);
  }
  // Fronds; the right-hand one can snap off.
  const fronds = [
    [-64, -26, -96, 6], [-40, -44, -66, -34], [-6, -52, -14, -72],
    [30, -46, 58, -52], [58, -24, 92, -6],
  ];
  fronds.forEach(([cx, cy, ex, ey], i) => {
    if (i === 4 && changed.has('frond-gone')) return;
    curve(ctx, topX, topY, topX + cx, topY + cy, topX + ex, topY + ey + sway, '#2e8b57', 7);
    curve(ctx, topX, topY, topX + cx, topY + cy, topX + ex, topY + ey + sway, '#3fae6a', 3.4);
  });
  // Coconuts under the crown; one can vanish.
  disc(ctx, topX - 10, topY + 12, 8, '#6b4226');
  disc(ctx, topX + 12, topY + 13, 8, '#7c4f26');
  if (!changed.has('coconut-gone')) disc(ctx, topX + 1, topY + 20, 8.5, '#54331d');
}

function pirateShip(ctx, changed, t) {
  const bob = Math.sin(t * 1.1) * 2.5;
  // Rigging behind the sails.
  line(ctx, [[172, 52], [66, 214]], 'rgba(60,40,30,0.55)', 2);
  line(ctx, [[172, 52], [252, 210]], 'rgba(60,40,30,0.55)', 2);
  line(ctx, [[172, 120], [84, 220]], 'rgba(60,40,30,0.4)', 1.6);
  // Main sail with the skull emblem; the twin flies an anchor instead.
  poly(ctx, [[176, 84], [238, 104], [232, 196], [176, 206]], '#f4ead8');
  poly(ctx, [[176, 84], [238, 104], [232, 196], [176, 206]], 'rgba(180,140,90,0.18)');
  curve(ctx, 176, 130, 206, 140, 235, 128, 'rgba(160,120,80,0.5)', 2.4);
  curve(ctx, 176, 168, 205, 178, 233, 164, 'rgba(160,120,80,0.5)', 2.4);
  if (changed.has('sail-emblem')) {
    line(ctx, [[206, 116], [206, 162]], '#33414f', 5);
    ring(ctx, 206, 112, 7, '#33414f', 4);
    curve(ctx, 186, 146, 206, 172, 226, 146, '#33414f', 5);
    poly(ctx, [[186, 146], [178, 134], [194, 136]], '#33414f');
    poly(ctx, [[226, 146], [234, 134], [218, 136]], '#33414f');
  } else {
    disc(ctx, 206, 134, 17, '#2b213f');
    box(ctx, 196, 146, 20, 10, '#2b213f');
    disc(ctx, 199, 132, 4.6, '#f4ead8');
    disc(ctx, 213, 132, 4.6, '#f4ead8');
    poly(ctx, [[206, 138], [202, 146], [210, 146]], '#f4ead8');
    line(ctx, [[188, 164], [224, 150]], '#2b213f', 4.4);
    line(ctx, [[188, 150], [224, 164]], '#2b213f', 4.4);
  }
  // Fore sail, striped.
  poly(ctx, [[168, 96], [112, 118], [118, 202], [168, 208]], '#fdf3d8');
  for (let i = 0; i < 3; i++) {
    const y = 128 + i * 26;
    curve(ctx, 120 + i * 2, y, 144, y + 8, 167, y - 2, '#e2452f', 7);
  }
  // Mast, crow's nest and the flag that can change colour.
  box(ctx, 168, 46, 8, 196, '#6b4226');
  poly(ctx, [[156, 96], [188, 96], [182, 112], [162, 112]], '#8a5f33');
  const flag = changed.has('flag-color') ? '#12b5a5' : '#e2452f';
  const wave = Math.sin(t * 5) * 3;
  poly(ctx, [[176, 44], [214, 50 + wave], [176, 62]], flag);
  disc(ctx, 188, 52 + wave * 0.4, 4.4, '#ffffff');
  // Hull.
  poly(ctx, [[48, 214 + bob], [262, 214 + bob], [238, 272 + bob], [78, 272 + bob]], '#7c4f26');
  poly(ctx, [[48, 214 + bob], [262, 214 + bob], [256, 232 + bob], [56, 232 + bob]], '#54331d');
  box(ctx, 52, 208 + bob, 214, 9, '#a06a38');
  for (let i = 0; i < 6; i++) {
    line(ctx, [[70 + i * 34, 236 + bob], [66 + i * 34, 268 + bob]], 'rgba(60,35,18,0.45)', 2.2);
  }
  // Portholes; one can go dark.
  [92, 118, 144, 196, 222].forEach((x, i) => {
    const lit = !(i === 1 && changed.has('porthole-light'));
    disc(ctx, x, 252 + bob, 8, lit ? '#ffd34d' : '#33414f');
    ring(ctx, x, 252 + bob, 8, '#54331d', 2.6);
  });
  // Cannonball pyramid on deck; the top ball can walk off.
  const balls = [[214, 202], [230, 202], [246, 202], [222, 188], [238, 188]];
  balls.forEach(([x, y]) => disc(ctx, x, y + bob, 8.5, '#33414f'));
  if (!changed.has('cannonballs')) disc(ctx, 230, 174 + bob, 8.5, '#2b213f');
  disc(ctx, 227, 171 + bob, 2.6, 'rgba(255,255,255,0.5)');
  // Stern lantern; it can go out.
  line(ctx, [[58, 214 + bob], [58, 168 + bob]], '#54331d', 4);
  const lanternOn = !changed.has('lantern-off');
  if (lanternOn) glow(ctx, 66, 152 + bob, 30, 'rgba(255,190,90,0.4)');
  rbox(ctx, 56, 140 + bob, 20, 26, 4, '#33414f');
  rbox(ctx, 59, 144 + bob, 14, 18, 3, lanternOn ? '#ffd34d' : '#5a6a7a');
  poly(ctx, [[54, 140 + bob], [78, 140 + bob], [66, 130 + bob]], '#54331d');
  // Bowsprit and a barrel.
  line(ctx, [[258, 216 + bob], [282, 198 + bob]], '#6b4226', 5);
  ell(ctx, 92, 196 + bob, 13, 15, '#a06a38');
  curve(ctx, 80, 188 + bob, 92, 192 + bob, 104, 188 + bob, '#6b4226', 3);
  curve(ctx, 80, 204 + bob, 92, 208 + bob, 104, 204 + bob, '#6b4226', 3);
}

export function paintPirateCove(ctx, changed, t) {
  sky(ctx, [[0, '#3d2a63'], [0.42, '#b84a6e'], [0.62, '#f2852e'], [0.72, '#ffd34d']]);
  // Setting sun and its glitter path.
  glow(ctx, 290, 104, 78, 'rgba(255,190,90,0.45)');
  disc(ctx, 290, 104, 30, '#ffdf8a');
  disc(ctx, 290, 104, 24, '#fff3c4');
  cloud(ctx, 120, 92, 0.9, 'rgba(255,190,170,0.75)');
  cloud(ctx, 420, 130, 0.7, 'rgba(255,170,160,0.6)');
  cloud(ctx, 250, 48, 0.55, 'rgba(255,200,180,0.55)');
  // Gulls; one at each side can slip away.
  if (!changed.has('gull-gone')) bird(ctx, 72, 58, 1.15, '#2b213f');
  bird(ctx, 112, 84, 0.8, '#2b213f');
  bird(ctx, 386, 66, 0.85, '#2b213f');
  if (!changed.has('bird-gone')) bird(ctx, 518, 52, 1.1, '#2b213f');
  // Distant ship on the horizon; its sail can change colour.
  const farSail = changed.has('distant-sail') ? '#12b5a5' : '#f4ead8';
  poly(ctx, [[286, 218], [318, 218], [310, 228], [292, 228]], '#54331d');
  box(ctx, 300, 182, 3.4, 38, '#54331d');
  poly(ctx, [[304, 184], [304, 214], [322, 214]], farSail);
  poly(ctx, [[300, 190], [300, 214], [286, 214]], farSail);
  // Sea.
  box(ctx, 0, 232, 560, 116, '#1d6e8c');
  box(ctx, 0, 232, 560, 10, '#2a93b8');
  const rnd = seeded(1313);
  for (let i = 0; i < 26; i++) {
    const x = rnd() * 560, y = 246 + rnd() * 92, w = 12 + rnd() * 26;
    const drift = Math.sin(t * 1.6 + i * 1.3) * 4;
    curve(ctx, x + drift, y, x + w / 2 + drift, y - 3.4, x + w + drift, y,
      i % 3 ? 'rgba(160,230,240,0.5)' : 'rgba(255,210,130,0.65)', 2.4);
  }
  // Island hill on the right.
  poly(ctx, [[336, 348], [356, 238], [420, 196], [500, 200], [560, 248], [560, 348]], '#3fae6a');
  poly(ctx, [[336, 348], [356, 238], [396, 212], [404, 348]], '#2e8b57');
  poly(ctx, [[420, 196], [500, 200], [560, 248], [520, 262], [440, 240]], '#57c47e');
  speckles(ctx, 777, 60, 350, 210, 556, 340, ['#2e8b57', '#57c47e', '#8fe0a8'], 2.6);
  // Cave mouth in a rock face, with a gem glint inside.
  poly(ctx, [[496, 336], [500, 272], [528, 254], [556, 274], [560, 336]], '#8a8f98');
  poly(ctx, [[496, 336], [500, 272], [516, 262], [518, 336]], '#6e747e');
  ell(ctx, 530, 306, 17, 26, '#1d1533');
  sparkle(ctx, 524, 296, 6, '#5ee0c0');
  ell(ctx, 492, 332, 20, 11, '#2e8b57');
  ell(ctx, 470, 338, 15, 9, '#57c47e');
  disc(ctx, 486, 326, 3.4, '#ff7eb0');
  disc(ctx, 500, 330, 3, '#ffd34d');
  // Signpost on the rocky point; its arrow can flip.
  poly(ctx, [[330, 252], [372, 252], [364, 224], [340, 224]], '#8a8f98');
  box(ctx, 345, 150, 6, 80, '#6b4226');
  if (changed.has('sign-arrow')) {
    poly(ctx, [[352, 151], [314, 151], [302, 162], [314, 173], [352, 173]], '#a06a38');
    label(ctx, 'GOLD', 331, 162, 12, '#fdf3d8');
  } else {
    poly(ctx, [[344, 151], [382, 151], [394, 162], [382, 173], [344, 173]], '#a06a38');
    label(ctx, 'GOLD', 365, 162, 12, '#fdf3d8');
  }
  poly(ctx, [[344, 186], [312, 186], [302, 196], [312, 206], [344, 206]], '#8a5f33');
  label(ctx, 'RUM', 323, 196, 11, '#fdf3d8');
  palmTree(ctx, changed, t);
  // Treasure map board on the slope; the X can move.
  line(ctx, [[404, 268], [404, 238]], '#6b4226', 5);
  line(ctx, [[434, 268], [434, 238]], '#6b4226', 5);
  rbox(ctx, 392, 210, 56, 44, 4, '#f4ead8');
  rbox(ctx, 392, 210, 56, 44, 4, 'rgba(180,140,90,0.25)');
  curve(ctx, 400, 244, 412, 224, 426, 238, '#b84a6e', 2.6);
  const mapX = changed.has('map-x') ? 404 : 434;
  line(ctx, [[mapX - 6, 220], [mapX + 6, 232]], '#e2452f', 4);
  line(ctx, [[mapX - 6, 232], [mapX + 6, 220]], '#e2452f', 4);
  disc(ctx, 404, 244, 3, '#33414f');
  // Turtle on the shore; it can wander off.
  if (!changed.has('turtle-gone')) {
    ell(ctx, 508, 264, 24, 15, '#2e8b57');
    ell(ctx, 508, 260, 17, 11, '#57c47e');
    poly(ctx, [[496, 252], [508, 246], [520, 252], [514, 262], [502, 262]], '#2e8b57');
    disc(ctx, 536, 260, 7, '#57c47e');
    disc(ctx, 538, 258, 1.8, '#1d1533');
    ell(ctx, 490, 276, 8, 4.4, '#57c47e');
    ell(ctx, 524, 276, 8, 4.4, '#57c47e');
  }
  pirateShip(ctx, changed, t);
  // Rowboat between ship and island; it can be repainted.
  const boatBob = Math.sin(t * 1.4 + 2) * 2;
  const boat = changed.has('rowboat-color') ? '#b84a6e' : '#12b5a5';
  poly(ctx, [[272, 286 + boatBob], [346, 286 + boatBob], [330, 308 + boatBob], [288, 308 + boatBob]], boat);
  box(ctx, 270, 280 + boatBob, 78, 8, '#6b4226');
  box(ctx, 298, 272 + boatBob, 22, 6, '#a06a38');
  line(ctx, [[316, 280 + boatBob], [348, 262 + boatBob]], '#8a5f33', 4);
  ell(ctx, 352, 260 + boatBob, 9, 4.4, '#a06a38', -0.6);
  disc(ctx, 296, 284 + boatBob, 7, '#e2452f');
  ring(ctx, 296, 284 + boatBob, 7, '#ffffff', 2.6);
  disc(ctx, 296, 284 + boatBob, 3, boat);
  // Beach foreground.
  poly(ctx, [[0, 348], [140, 332], [320, 342], [470, 330], [560, 344], [560, 420], [0, 420]], '#f2d492');
  poly(ctx, [[0, 348], [140, 332], [320, 342], [470, 330], [560, 344], [560, 356], [0, 362]], '#f7e3ae');
  speckles(ctx, 4242, 90, 6, 348, 554, 414, ['#e0b96e', '#fff3c4', '#d9a85c'], 2);
  // Treasure chest, lid open or shut.
  rbox(ctx, 48, 356, 68, 40, 5, '#7c4f26');
  box(ctx, 48, 372, 68, 5, '#54331d');
  box(ctx, 76, 356, 12, 40, '#c9a86a');
  if (changed.has('chest-lid')) {
    poly(ctx, [[48, 356], [116, 356], [108, 338], [56, 338]], '#8a5f33');
    box(ctx, 76, 340, 12, 16, '#c9a86a');
  } else {
    poly(ctx, [[48, 356], [40, 322], [104, 314], [116, 356]], '#8a5f33');
    ell(ctx, 82, 352, 30, 10, '#ffd34d');
    disc(ctx, 66, 348, 5, '#ff7eb0');
    disc(ctx, 92, 346, 5, '#5ee0c0');
    disc(ctx, 80, 344, 4.4, '#b18cff');
    sparkle(ctx, 70, 336, 6, '#ffffff');
  }
  disc(ctx, 82, 374, 7, '#ffd34d');
  disc(ctx, 82, 374, 3, '#54331d');
  // Coin pile with one big gem that can change colour.
  ell(ctx, 196, 384, 42, 16, '#e8b93d');
  ell(ctx, 196, 376, 30, 13, '#ffd34d');
  const coinRnd = seeded(99);
  for (let i = 0; i < 16; i++) {
    disc(ctx, 164 + coinRnd() * 64, 366 + coinRnd() * 22, 4.4, '#fff3c4');
  }
  const gem = changed.has('gem-color') ? '#5ee0c0' : '#e2452f';
  poly(ctx, [[196, 348], [210, 362], [196, 380], [182, 362]], gem);
  poly(ctx, [[196, 348], [204, 362], [196, 380]], 'rgba(255,255,255,0.35)');
  sparkle(ctx, 222, 356, 6, '#ffffff');
  // Message bottle; it can wash away.
  if (!changed.has('bottle-gone')) {
    ctx.save();
    ctx.translate(300, 372);
    ctx.rotate(0.5);
    rbox(ctx, -9, -24, 18, 40, 7, 'rgba(46,160,140,0.85)');
    box(ctx, -4, -34, 8, 12, 'rgba(46,160,140,0.85)');
    box(ctx, -4, -38, 8, 6, '#c98a5e');
    rbox(ctx, -6, -14, 12, 22, 3, '#f4ead8');
    ctx.restore();
  }
  // Sandcastle; its flag can change colour.
  poly(ctx, [[384, 396], [392, 362], [420, 362], [428, 396]], '#e8c476');
  rbox(ctx, 368, 368, 22, 28, 3, '#e8c476');
  rbox(ctx, 422, 368, 22, 28, 3, '#e8c476');
  poly(ctx, [[368, 368], [379, 354], [390, 368]], '#d9a85c');
  poly(ctx, [[422, 368], [433, 354], [444, 368]], '#d9a85c');
  ell(ctx, 406, 390, 9, 12, '#c98a5e');
  line(ctx, [[406, 362], [406, 332]], '#6b4226', 3.4);
  const castleFlag = changed.has('sandcastle-flag') ? '#12b5a5' : '#e2452f';
  poly(ctx, [[406, 332], [430, 338], [406, 346]], castleFlag);
  // Starfish and shells; the starfish can change colour.
  const star = changed.has('starfish-color') ? '#b18cff' : '#f2852e';
  ctx.save();
  ctx.translate(508, 374);
  ctx.rotate(0.4);
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
    ell(ctx, Math.cos(a) * 13, Math.sin(a) * 13, 13, 6.4, star, a);
  }
  disc(ctx, 0, 0, 8, star);
  disc(ctx, 0, 0, 3, 'rgba(255,255,255,0.55)');
  ctx.restore();
  ell(ctx, 462, 392, 11, 7, '#ffb8c9');
  curve(ctx, 454, 392, 462, 386, 470, 392, '#e88aa5', 2.2);
  ell(ctx, 540, 402, 9, 6, '#f4ead8');
  vignette(ctx, 0.14);
}

// ---------- Scene 14: The Wizard's Workshop ----------

function potionBottle(ctx, x, y, s, liquid, shape = 0) {
  if (shape === 0) {
    ell(ctx, x, y - 12 * s, 11 * s, 13 * s, 'rgba(200,230,240,0.35)');
    ell(ctx, x, y - 8 * s, 9 * s, 9 * s, liquid);
    box(ctx, x - 3.4 * s, y - 30 * s, 6.8 * s, 10 * s, 'rgba(200,230,240,0.4)');
    box(ctx, x - 4 * s, y - 34 * s, 8 * s, 5 * s, '#c98a5e');
  } else if (shape === 1) {
    rbox(ctx, x - 8 * s, y - 26 * s, 16 * s, 26 * s, 4 * s, 'rgba(200,230,240,0.35)');
    rbox(ctx, x - 6.4 * s, y - 18 * s, 12.8 * s, 16 * s, 3 * s, liquid);
    box(ctx, x - 3 * s, y - 33 * s, 6 * s, 8 * s, '#c98a5e');
  } else {
    poly(ctx, [[x - 12 * s, y], [x + 12 * s, y], [x + 3.4 * s, y - 24 * s], [x - 3.4 * s, y - 24 * s]],
      'rgba(200,230,240,0.35)');
    poly(ctx, [[x - 9 * s, y - 2 * s], [x + 9 * s, y - 2 * s], [x + 4 * s, y - 15 * s], [x - 4 * s, y - 15 * s]],
      liquid);
    box(ctx, x - 3.4 * s, y - 30 * s, 6.8 * s, 7 * s, '#c98a5e');
  }
  disc(ctx, x - 4 * s, y - 14 * s, 2 * s, 'rgba(255,255,255,0.65)');
}

function bookRow(ctx, x, y, count, seed, colors) {
  const rnd = seeded(seed);
  let bx = x;
  for (let i = 0; i < count; i++) {
    const w = 11 + rnd() * 7, h = 34 + rnd() * 14;
    rbox(ctx, bx, y - h, w, h, 2, colors[Math.floor(rnd() * colors.length)]);
    box(ctx, bx + 2, y - h + 5, w - 4, 3, 'rgba(255,220,150,0.7)');
    box(ctx, bx + 2, y - 9, w - 4, 3, 'rgba(255,220,150,0.5)');
    bx += w + 2.4;
  }
  return bx;
}

function shelf(ctx, x, y, w) {
  box(ctx, x, y, w, 9, '#5b3a24');
  box(ctx, x, y, w, 3, '#7c4f26');
  poly(ctx, [[x + 8, y + 9], [x + 22, y + 9], [x + 8, y + 24]], '#3d2817');
  poly(ctx, [[x + w - 8, y + 9], [x + w - 22, y + 9], [x + w - 8, y + 24]], '#3d2817');
}

export function paintWizardWorkshop(ctx, changed, t) {
  sky(ctx, [[0, '#241b38'], [0.7, '#33234a'], [1, '#241b38']]);
  // Stone wall.
  const rnd = seeded(2024);
  for (let row = 0; row < 9; row++) {
    const y = 8 + row * 36;
    for (let col = 0; col < 8; col++) {
      const x = col * 74 + (row % 2 ? -34 : 4) + rnd() * 6;
      rbox(ctx, x, y, 66, 30, 7, row % 2 ? 'rgba(120,100,160,0.16)' : 'rgba(90,70,130,0.16)');
    }
  }
  // Floor planks.
  box(ctx, 0, 336, 560, 84, '#4a3220');
  for (let i = 0; i < 7; i++) line(ctx, [[0, 348 + i * 12], [560, 348 + i * 12]], 'rgba(30,18,10,0.5)', 2);
  for (let i = 0; i < 9; i++) line(ctx, [[i * 70 + 20, 336], [i * 70 - 6, 420]], 'rgba(30,18,10,0.35)', 2);
  // Arched window with the night sky; the moon can turn crescent and a
  // constellation line can go missing.
  rbox(ctx, 226, 26, 108, 168, 52, '#171126');
  ctx.save();
  ctx.beginPath(); ctx.roundRect(226, 26, 108, 168, 52); ctx.clip();
  sky(ctx, [[0, '#120e2e'], [0.6, '#2a2a63'], [1, '#3d2a63']]);
  const starRnd = seeded(555);
  for (let i = 0; i < 34; i++) {
    const x = 232 + starRnd() * 96, y = 34 + starRnd() * 150;
    ctx.globalAlpha = 0.5 + 0.5 * Math.sin(t * 2.4 + i * 1.9);
    disc(ctx, x, y, 1.4 + starRnd() * 1.4, '#ffffff');
  }
  ctx.globalAlpha = 1;
  glow(ctx, 280, 62, 42, 'rgba(255,240,190,0.4)');
  disc(ctx, 280, 62, 21, '#fdf3d8');
  if (changed.has('moon-phase')) disc(ctx, 292, 56, 18, '#1d1d4d');
  disc(ctx, 272, 56, 4, 'rgba(200,180,140,0.6)');
  disc(ctx, 286, 70, 3, 'rgba(200,180,140,0.6)');
  // Constellation under the moon.
  const cons = [[248, 128], [264, 142], [280, 134], [296, 150], [312, 140]];
  cons.forEach(([x, y]) => { disc(ctx, x, y, 3, '#ffe9a8'); sparkle(ctx, x, y, 6, 'rgba(255,233,168,0.8)'); });
  for (let i = 0; i < cons.length - 1; i++) {
    if (i === 1 && changed.has('window-star')) continue;
    line(ctx, [cons[i], cons[i + 1]], 'rgba(255,233,168,0.75)', 2);
  }
  poly(ctx, [[226, 194], [262, 158], [300, 182], [334, 162], [334, 194]], '#241b38');
  ctx.restore();
  ctx.strokeStyle = '#7c4f26'; ctx.lineWidth = 7;
  ctx.beginPath(); ctx.roundRect(226, 26, 108, 168, 52); ctx.stroke();
  line(ctx, [[280, 28], [280, 192]], '#7c4f26', 5);
  line(ctx, [[228, 112], [332, 112]], '#7c4f26', 5);
  box(ctx, 218, 192, 124, 10, '#5b3a24');
  // Owl on a perch, wearing a tiny hat that can change colour.
  line(ctx, [[46, 116], [122, 116]], '#6b4226', 6);
  line(ctx, [[60, 116], [48, 140]], '#6b4226', 4);
  ell(ctx, 84, 88, 21, 26, '#8a5f33');
  ell(ctx, 84, 94, 13, 18, '#e8cfa8');
  disc(ctx, 84, 64, 16, '#a06a38');
  poly(ctx, [[70, 54], [66, 40], [78, 50]], '#8a5f33');
  poly(ctx, [[98, 54], [102, 40], [90, 50]], '#8a5f33');
  disc(ctx, 77, 63, 6.4, '#fdf3d8');
  disc(ctx, 91, 63, 6.4, '#fdf3d8');
  const blink = Math.sin(t * 0.7) > 0.97;
  if (blink) {
    line(ctx, [[72, 63], [82, 63]], '#2b213f', 2.4);
    line(ctx, [[86, 63], [96, 63]], '#2b213f', 2.4);
  } else {
    disc(ctx, 77, 63, 3, '#2b213f');
    disc(ctx, 91, 63, 3, '#2b213f');
  }
  poly(ctx, [[84, 68], [80, 73], [88, 73]], '#f2852e');
  curve(ctx, 66, 84, 58, 98, 68, 110, '#6b4226', 6);
  curve(ctx, 102, 84, 110, 98, 100, 110, '#6b4226', 6);
  line(ctx, [[76, 112], [76, 118]], '#f2852e', 3.4);
  line(ctx, [[92, 112], [92, 118]], '#f2852e', 3.4);
  const owlHat = changed.has('owl-hat') ? '#12b5a5' : '#e2452f';
  ell(ctx, 96, 50, 13, 4, owlHat, -0.35);
  poly(ctx, [[88, 50], [94, 30], [106, 46]], owlHat);
  disc(ctx, 94, 30, 3.6, '#ffd34d');
  // Left shelves: potions above, books and a specimen jar below.
  shelf(ctx, 128, 104, 92);
  potionBottle(ctx, 146, 104, 1, '#2fe8b0', 0);
  const topPotion = changed.has('potion-color') ? '#ff7eb0' : '#4db8e8';
  potionBottle(ctx, 176, 104, 1.15, topPotion, 2);
  potionBottle(ctx, 204, 104, 0.9, '#ffd34d', 1);
  shelf(ctx, 24, 202, 196);
  bookRow(ctx, 30, 202, 4, 31, ['#7a3b4f', '#2f5f7a', '#3f7a4f', '#8a5f33']);
  // The gold spellbook can turn purple. Drawn over the row's end so its
  // spine sits at the marked spot.
  const goldBook = changed.has('book-spine') ? '#7a4fd0' : '#e8b93d';
  rbox(ctx, 64, 152, 17, 50, 3, goldBook);
  box(ctx, 67, 158, 11, 3.4, 'rgba(60,40,10,0.65)');
  sparkle(ctx, 72, 176, 7, '#ffffff');
  box(ctx, 67, 190, 11, 3.4, 'rgba(60,40,10,0.65)');
  // Specimen jar: a frog, or empty water.
  rbox(ctx, 148, 140, 40, 62, 9, 'rgba(180,225,235,0.28)');
  rbox(ctx, 148, 152, 40, 50, 9, 'rgba(90,200,190,0.3)');
  box(ctx, 144, 132, 48, 10, '#7c4f26');
  if (!changed.has('jar-frog')) {
    ell(ctx, 168, 182, 13, 10, '#3fae6a');
    disc(ctx, 160, 170, 5, '#3fae6a');
    disc(ctx, 176, 170, 5, '#3fae6a');
    disc(ctx, 160, 169, 2.2, '#1d1533');
    disc(ctx, 176, 169, 2.2, '#1d1533');
    curve(ctx, 160, 184, 168, 189, 176, 184, '#1d5c38', 2.4);
  }
  const bubbleRnd = seeded(88);
  for (let i = 0; i < 6; i++) {
    const bx = 154 + bubbleRnd() * 28;
    const by = 196 - ((t * 14 + i * 17) % 42);
    ring(ctx, bx, by, 2.2, 'rgba(255,255,255,0.7)', 1.4);
  }
  potionBottle(ctx, 206, 202, 1, '#b18cff', 0);
  // Hanging herbs right of the window; one bundle can vanish.
  line(ctx, [[356, 30], [428, 30]], '#6b4226', 4);
  [[364, '#3fae6a'], [392, '#57c47e'], [420, '#2e8b57']].forEach(([x, color], i) => {
    if (i === 1 && changed.has('herb-gone')) return;
    line(ctx, [[x, 30], [x, 48]], '#c9a86a', 2.4);
    for (let j = 0; j < 5; j++) {
      const a = -0.7 + j * 0.35;
      curve(ctx, x, 48, x + Math.sin(a) * 14, 66, x + Math.sin(a) * 20, 86, color, 4.4);
    }
    box(ctx, x - 5, 46, 10, 6, '#e2452f');
  });
  // Right shelves: candles above, crystal ball and scrolls below.
  shelf(ctx, 440, 112, 100);
  [[458, 34], [488, 44], [516, 30]].forEach(([x, h], i) => {
    rbox(ctx, x - 7, 112 - h, 14, h, 3, '#f4ead8');
    curve(ctx, x - 7, 112 - h + 8, x, 112 - h + 14, x + 7, 112 - h + 8, '#e8cfa8', 3);
    const lit = !(i === 1 && changed.has('candle-flame'));
    if (lit) {
      const flick = Math.sin(t * 9 + i * 2.1) * 1.6;
      glow(ctx, x, 104 - h, 17, 'rgba(255,190,90,0.45)');
      ell(ctx, x + flick * 0.4, 105 - h, 4.4, 8, '#ffb84d');
      ell(ctx, x + flick * 0.4, 107 - h, 2.2, 4.4, '#fff3c4');
    }
  });
  shelf(ctx, 348, 202, 192);
  // Crystal ball on a stand; its mist can change colour.
  poly(ctx, [[378, 202], [418, 202], [408, 186], [388, 186]], '#5b3a24');
  const mist = changed.has('crystal-ball') ? 'rgba(255,126,176,0.75)' : 'rgba(94,224,192,0.75)';
  glow(ctx, 398, 162, 40, 'rgba(120,200,255,0.28)');
  disc(ctx, 398, 162, 25, 'rgba(170,220,245,0.4)');
  ell(ctx, 398, 168, 17, 12, mist);
  ell(ctx, 390, 156, 11, 8, mist);
  sparkle(ctx, 406, 150, 6, '#ffffff');
  ring(ctx, 398, 162, 25, 'rgba(220,240,255,0.65)', 2.4);
  // Scrolls in a rack; one ribbon can change colour.
  [[462, '#e2452f'], [482, '#12b5a5'], [502, '#e8b93d']].forEach(([x, ribbon], i) => {
    rbox(ctx, x - 8, 146, 16, 56, 7, '#f4ead8');
    ell(ctx, x, 146, 8, 4, '#e8cfa8');
    const band = i === 1 && changed.has('scroll-ribbon') ? '#b18cff' : ribbon;
    box(ctx, x - 8, 168, 16, 8, band);
  });
  potionBottle(ctx, 528, 202, 0.95, '#ff7eb0', 1);
  // Wizard hat on a stand; one gold star can leave it.
  line(ctx, [[84, 336], [84, 292]], '#5b3a24', 6);
  line(ctx, [[64, 336], [104, 336]], '#5b3a24', 6);
  ell(ctx, 84, 290, 42, 10, '#4a2f7a');
  poly(ctx, [[58, 290], [92, 196], [104, 238], [118, 262], [110, 290]], '#5f3fa0');
  poly(ctx, [[58, 290], [92, 196], [98, 240], [84, 290]], '#6e4db8');
  box(ctx, 62, 276, 52, 10, '#e8b93d');
  sparkle(ctx, 84, 252, 7, '#ffd34d');
  if (!changed.has('hat-star')) sparkle(ctx, 96, 224, 6, '#ffd34d');
  sparkle(ctx, 76, 236, 5, '#ffe9a8');
  disc(ctx, 92, 196, 5, '#ffd34d');
  // Broom leaning by the cauldron; its band can change colour.
  line(ctx, [[188, 336], [166, 232]], '#8a5f33', 6);
  const broomBand = changed.has('broom-band') ? '#e2452f' : '#12b5a5';
  for (let i = 0; i < 6; i++) {
    curve(ctx, 166, 238, 148 + i * 7, 214, 142 + i * 9, 196, i % 2 ? '#c9a86a' : '#e0b96e', 4.6);
  }
  box(ctx, 156, 234, 22, 9, broomBand);
  // Cauldron over a fire; the brew can change colour and a log can go.
  const brew = changed.has('cauldron-brew') ? '#b18cff' : '#2fe8b0';
  glow(ctx, 280, 262, 58, changed.has('cauldron-brew')
    ? 'rgba(177,140,255,0.3)' : 'rgba(47,232,176,0.3)');
  ell(ctx, 280, 306, 56, 44, '#33414f');
  ell(ctx, 280, 300, 56, 40, '#3d4c5e');
  ell(ctx, 280, 264, 52, 15, '#1d2836');
  ell(ctx, 280, 262, 46, 12, brew);
  for (let i = 0; i < 7; i++) {
    const bx = 248 + ((i * 23) % 64);
    const rise = (t * 0.55 + i * 0.37) % 1;
    disc(ctx, bx, 262 - rise * 22, 3 + rise * 4.4, brew);
    ctx.globalAlpha = 0.55 * (1 - rise);
    disc(ctx, bx, 262 - rise * 22, 3 + rise * 4.4, '#ffffff');
    ctx.globalAlpha = 1;
  }
  curve(ctx, 228, 282, 206, 262, 232, 246, '#33414f', 6);
  curve(ctx, 332, 282, 354, 262, 328, 246, '#33414f', 6);
  line(ctx, [[244, 342], [236, 362]], '#1d2836', 8);
  line(ctx, [[316, 342], [324, 362]], '#1d2836', 8);
  // Fire and logs under the pot.
  const flame = Math.sin(t * 8) * 3;
  ell(ctx, 280, 356, 26, 15, '#e2452f');
  ell(ctx, 280 + flame * 0.4, 352, 17, 12, '#f2852e');
  ell(ctx, 280 - flame * 0.3, 350, 9, 9, '#ffd34d');
  line(ctx, [[240, 372], [320, 364]], '#6b4226', 9);
  if (!changed.has('fire-log')) line(ctx, [[246, 362], [316, 374]], '#7c4f26', 9);
  disc(ctx, 240, 372, 5, '#e8cfa8');
  disc(ctx, 320, 364, 5, '#e8cfa8');
  // Spell book on a lectern; the rune on the page can change.
  line(ctx, [[392, 336], [392, 300]], '#5b3a24', 7);
  line(ctx, [[368, 336], [416, 336]], '#5b3a24', 7);
  poly(ctx, [[348, 258], [392, 248], [392, 302], [348, 312]], '#fdf3d8');
  poly(ctx, [[436, 258], [392, 248], [392, 302], [436, 312]], '#f4ead8');
  poly(ctx, [[344, 262], [348, 258], [348, 312], [344, 316]], '#7a3b4f');
  poly(ctx, [[440, 262], [436, 258], [436, 312], [440, 316]], '#7a3b4f');
  for (let i = 0; i < 4; i++) {
    line(ctx, [[356, 270 + i * 10], [384, 264 + i * 10]], 'rgba(90,70,50,0.55)', 2.4);
    line(ctx, [[400, 264 + i * 10], [428, 270 + i * 10]], 'rgba(90,70,50,0.55)', 2.4);
  }
  if (changed.has('spellbook-rune')) {
    disc(ctx, 370, 288, 9, '#b18cff');
    disc(ctx, 374, 285, 7.4, '#fdf3d8');
  } else {
    sparkle(ctx, 370, 288, 11, '#e8b93d');
  }
  ring(ctx, 414, 288, 8, '#7a4fd0', 2.6);
  // Cat asleep on a cushion; its patch can vanish.
  ell(ctx, 492, 306, 42, 13, '#7a3b4f');
  ell(ctx, 492, 302, 42, 12, '#9a4a63');
  cat(ctx, 492, 300, 1.05, '#4a4a5e', {
    eyes: 'closed',
    patch: changed.has('cat-patch') ? null : '#e8e2d4',
  });
  // Rug with a moon medallion that can change colour.
  poly(ctx, [[36, 420], [70, 356], [210, 356], [238, 420]], '#5f3fa0');
  poly(ctx, [[52, 420], [82, 366], [198, 366], [220, 420]], '#6e4db8');
  const rugMoon = changed.has('rug-moon') ? '#ff7eb0' : '#ffd34d';
  disc(ctx, 92, 386, 13, rugMoon);
  disc(ctx, 99, 382, 11, '#6e4db8');
  sparkle(ctx, 150, 392, 7, '#ffe9a8');
  sparkle(ctx, 186, 378, 5.4, '#ffe9a8');
  // Tipped potion bottle on the floor; its spill can change colour.
  const spill = changed.has('spill-color') ? '#ff7eb0' : '#2fe8b0';
  ell(ctx, 196, 384, 30, 8, spill);
  ell(ctx, 176, 388, 16, 5.4, spill);
  ctx.save();
  ctx.translate(188, 366);
  ctx.rotate(1.25);
  potionBottle(ctx, 0, 16, 1, spill, 0);
  ctx.restore();
  // Mushroom basket; one cap can change colour.
  poly(ctx, [[368, 396], [428, 396], [418, 362], [378, 362]], '#a06a38');
  curve(ctx, 378, 362, 398, 338, 418, 362, '#8a5f33', 5);
  [[382, '#e2452f'], [398, null], [414, '#f2852e']].forEach(([x, color], i) => {
    box(ctx, x - 4, 352, 8, 14, '#f4ead8');
    const cap = i === 1
      ? (changed.has('mushroom-color') ? '#4db8e8' : '#b18cff')
      : color;
    ell(ctx, x, 352, 13, 8, cap);
    disc(ctx, x - 5, 349, 2.2, '#ffffff');
    disc(ctx, x + 5, 351, 1.8, '#ffffff');
  });
  line(ctx, [[368, 380], [428, 380]], '#7c4f26', 4);
  // Golden key on the floor; it can walk off.
  if (!changed.has('key-gone')) {
    ring(ctx, 486, 366, 10, '#e8b93d', 5);
    line(ctx, [[494, 372], [520, 384]], '#e8b93d', 6);
    line(ctx, [[512, 380], [518, 390]], '#e8b93d', 5);
    line(ctx, [[520, 384], [527, 392]], '#e8b93d', 5);
    sparkle(ctx, 480, 352, 6, '#ffffff');
  }
  // Drifting sparkles, same on both panels.
  const sparkRnd = seeded(31337);
  for (let i = 0; i < 14; i++) {
    const x = 30 + sparkRnd() * 500;
    const y = 40 + ((sparkRnd() * 320 + t * 9) % 330);
    ctx.globalAlpha = 0.35 + 0.4 * Math.sin(t * 2 + i * 2.3);
    sparkle(ctx, x, y, 4.4, '#ffe9a8');
  }
  ctx.globalAlpha = 1;
  vignette(ctx, 0.2);
}
