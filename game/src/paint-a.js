// Scenes 1-2: a picnic meadow and a harbor at dawn.
// paint(ctx, changed, t): `changed` holds the difference ids the twin
// applies; `t` is seconds, identical on both panels, so ambient motion
// (kite sway, gull bob, water shimmer) can never look like a difference.
import {
  sky, disc, ell, box, rbox, poly, line, curve, label, glow, cloud, bird,
  speckles, cat, crate, vignette, seeded,
} from './kit.js';

export function paintMeadow(ctx, changed, t) {
  sky(ctx, [[0, '#7ec8f2'], [0.55, '#bfe6f7'], [0.72, '#e8f6df'], [1, '#cdeeb4']]);
  glow(ctx, 502, 54, 74, 'rgba(255,220,120,0.55)');
  disc(ctx, 502, 54, 27, '#ffd94d');
  disc(ctx, 502, 54, 21, '#ffe98a');
  cloud(ctx, 150, 52, 1.0, 'rgba(255,255,255,0.95)');
  cloud(ctx, 372, 40, 0.75, 'rgba(255,255,255,0.9)');
  cloud(ctx, 512, 128, 0.62, 'rgba(255,255,255,0.85)');
  bird(ctx, 214, 96, 0.9, '#3c5a74');
  if (!changed.has('bird-gone')) bird(ctx, 292, 62, 1.15, '#2e4a63');
  bird(ctx, 338, 104, 0.8, '#3c5a74');

  // Kite, swaying gently on its string.
  const sway = Math.sin(t * 1.4) * 5;
  const kx = 432 + sway, ky = 108 + Math.cos(t * 1.1) * 4;
  curve(ctx, 356, 296, 392, 210, kx, ky + 26, 'rgba(70,60,50,0.65)', 1.6);
  const kiteMain = changed.has('kite-color') ? '#12b5a5' : '#e2452f';
  const kiteSide = changed.has('kite-color') ? '#0b7d72' : '#b02a1a';
  poly(ctx, [[kx, ky - 34], [kx + 27, ky], [kx, ky + 38], [kx - 27, ky]], kiteMain);
  poly(ctx, [[kx, ky - 34], [kx + 27, ky], [kx, ky]], kiteSide);
  poly(ctx, [[kx, ky + 38], [kx - 27, ky], [kx, ky]], '#ffd34d');
  line(ctx, [[kx, ky + 38], [kx - 8, ky + 74]], 'rgba(70,60,50,0.6)', 1.6);
  for (let i = 0; i < 3; i++) {
    const bx = kx - 3 - i * 3, by = ky + 48 + i * 11;
    poly(ctx, [[bx - 7, by], [bx + 7, by - 4], [bx + 2, by + 6]], i % 2 ? '#ffd34d' : kiteMain);
  }

  // Hills and field.
  ell(ctx, 90, 300, 260, 78, '#8fd07a');
  ell(ctx, 480, 306, 270, 84, '#7cc46a');
  box(ctx, 0, 292, 560, 128, '#69b857');
  ell(ctx, 280, 430, 380, 90, '#5cab4c');
  speckles(ctx, 41, 130, 0, 300, 560, 418, ['#57a047', '#7cc46a', '#8fd07a'], 1.8);

  // Fence along the hill line.
  for (let x = 6; x < 560; x += 46) {
    if (x > 60 && x < 170) continue; // the oak stands here
    rbox(ctx, x, 252, 9, 44, 3, '#a9764a');
  }
  box(ctx, 0, 264, 560, 6, '#96683e');
  box(ctx, 0, 282, 560, 6, '#96683e');

  // The big oak, with apples.
  poly(ctx, [[100, 308], [116, 308], [112, 196], [104, 196]], '#7a4a28');
  curve(ctx, 108, 220, 78, 190, 58, 158, '#7a4a28', 11);
  curve(ctx, 110, 210, 140, 182, 162, 150, '#7a4a28', 10);
  ell(ctx, 108, 314, 62, 11, 'rgba(40,90,40,0.35)');
  const leafBlobs = [
    [62, 150, 46], [108, 118, 56], [156, 150, 46], [84, 176, 42],
    [136, 178, 42], [110, 150, 50],
  ];
  leafBlobs.forEach(([x, y, r], i) =>
    disc(ctx, x, y, r, ['#3f9142', '#4da34d', '#357f38'][i % 3]));
  speckles(ctx, 7, 90, 30, 70, 190, 215, ['#5cb85c', '#2f7031', '#6fca6a'], 2.6);
  const apples = [[72, 132], [104, 104], [140, 128], [92, 168], [128, 172]];
  const shownApples = changed.has('tree-apples') ? apples.slice(0, 2) : apples;
  for (const [x, y] of shownApples) {
    disc(ctx, x, y, 7, '#e2452f');
    disc(ctx, x - 2, y - 2, 2.2, '#ff9a7a');
    line(ctx, [[x, y - 7], [x + 2, y - 12]], '#5b3a24', 2);
  }
  // Swing hanging from the right branch.
  line(ctx, [[162, 152], [162, 238]], '#8a6a45', 2.6);
  line(ctx, [[186, 158], [186, 238]], '#8a6a45', 2.6);
  rbox(ctx, 152, 238, 44, 8, 3, '#a9764a');

  // Picnic blanket with checks.
  ell(ctx, 276, 392, 128, 16, 'rgba(40,90,40,0.35)');
  poly(ctx, [[196, 316], [356, 316], [384, 388], [168, 388]], '#fdf6ec');
  const stripe = changed.has('blanket-stripe') ? '#12b5a5' : '#e2452f';
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(196, 316); ctx.lineTo(356, 316); ctx.lineTo(384, 388); ctx.lineTo(168, 388);
  ctx.closePath(); ctx.clip();
  ctx.globalAlpha = 0.75;
  for (let i = 0; i < 6; i++) box(ctx, 182 + i * 34, 310, 15, 86, stripe);
  for (let i = 0; i < 3; i++) box(ctx, 160, 326 + i * 24, 232, 10, stripe);
  ctx.globalAlpha = 1;
  ctx.restore();
  line(ctx, [[196, 316], [356, 316], [384, 388], [168, 388]], 'rgba(120,60,40,0.35)', 2.4, true);

  // On the blanket: cake, plates, bottle, book, watermelon.
  ell(ctx, 252, 344, 30, 9, '#e8dcc8');
  rbox(ctx, 230, 318, 44, 24, 5, '#f7c8d8');
  rbox(ctx, 230, 318, 44, 9, 4, '#e5638c');
  disc(ctx, 252, 314, 6, '#c21847');
  line(ctx, [[252, 309], [256, 302]], '#3f9142', 2.4);
  ell(ctx, 312, 356, 24, 8, '#ffffff');
  ell(ctx, 312, 354, 17, 5.5, '#f2e3c8');
  disc(ctx, 306, 352, 4.5, '#e2452f'); disc(ctx, 318, 353, 4.5, '#e2452f');
  rbox(ctx, 330, 318, 13, 34, 5, '#2e7d5b');
  box(ctx, 334, 306, 5, 14, '#2e7d5b');
  rbox(ctx, 330, 330, 13, 12, 2, '#fdf6ec');
  poly(ctx, [[214, 368], [238, 368], [226, 348]], '#3f9142');
  poly(ctx, [[218, 364], [234, 364], [226, 351]], '#ff6b7a');
  rbox(ctx, 282, 368, 34, 10, 2, '#31539e');
  box(ctx, 282, 368, 34, 3, '#f2e3c8');

  // Basket: lid open with a pie inside, or shut.
  ell(ctx, 176, 352, 40, 9, 'rgba(40,90,40,0.35)');
  if (changed.has('basket-lid')) {
    rbox(ctx, 146, 312, 60, 16, 7, '#b07a3e');
    line(ctx, [[146, 320], [206, 320]], '#8a5a2a', 2.4);
  } else {
    ell(ctx, 176, 316, 27, 9, '#f2c879');
    ell(ctx, 176, 314, 20, 6.5, '#d99a3d');
    line(ctx, [[160, 312], [192, 316]], '#b07a3e', 2.4);
    line(ctx, [[192, 312], [160, 316]], '#b07a3e', 2.4);
    poly(ctx, [[146, 318], [118, 292], [140, 284], [158, 312]], '#b07a3e');
  }
  poly(ctx, [[146, 324], [206, 324], [198, 354], [154, 354]], '#c98d47');
  for (let i = 0; i < 4; i++) line(ctx, [[150, 332 + i * 6], [202, 332 + i * 6]], '#a9764a', 2.2);
  curve(ctx, 152, 324, 176, 296, 200, 324, '#8a5a2a', 4);

  // Dog watching the kite; its brown ear patch is the tell.
  ell(ctx, 412, 372, 44, 9, 'rgba(40,90,40,0.35)');
  curve(ctx, 438, 348, 458, 338, 454, 318, '#f2e8da', 8);
  ell(ctx, 410, 346, 30, 20, '#f7f0e2');
  ell(ctx, 396, 340, 13, 11, '#c98d5a');
  box(ctx, 390, 356, 9, 16, '#f7f0e2'); box(ctx, 424, 356, 9, 16, '#f7f0e2');
  ell(ctx, 394, 374, 8, 4, '#e8dcc8'); ell(ctx, 428, 374, 8, 4, '#e8dcc8');
  disc(ctx, 408, 322, 17, '#f7f0e2');
  if (!changed.has('dog-ear')) ell(ctx, 396, 318, 8, 13, '#a96a38', 0.35);
  else ell(ctx, 396, 318, 8, 13, '#f7f0e2', 0.35);
  ell(ctx, 422, 328, 10, 7, '#f7f0e2');
  disc(ctx, 430, 325, 4, '#33302e');
  disc(ctx, 410, 318, 3, '#33302e');
  curve(ctx, 396, 334, 408, 340, 420, 334, '#e2452f', 5);
  disc(ctx, 408, 340, 4.5, '#ffd34d');

  // Flower patches; the near-left patch changes colour.
  const patch = (cx, cy, colors, seed) => {
    const rnd = seeded(seed);
    for (let i = 0; i < 16; i++) {
      const x = cx + (rnd() - 0.5) * 92, y = cy + (rnd() - 0.5) * 26;
      line(ctx, [[x, y + 8], [x, y]], '#3f9142', 2);
      disc(ctx, x, y - 2, 4.6, colors[i % colors.length]);
      disc(ctx, x, y - 2, 1.8, '#fff3b0');
    }
  };
  patch(84, 388, changed.has('flower-color') ? ['#ffd34d', '#ffb84d'] : ['#ff7eb0', '#e5638c'], 11);
  patch(492, 392, ['#b18cff', '#ff7eb0'], 23);
  patch(516, 322, ['#ffffff', '#ffd34d'], 31);

  // Butterflies, same flutter on both panels.
  const bf = (x, y, c, ph) => {
    const f = Math.sin(t * 9 + ph) * 0.55;
    ell(ctx, x - 6, y, 7, 4.5, c, -0.5 - f);
    ell(ctx, x + 6, y, 7, 4.5, c, 0.5 + f);
    ell(ctx, x, y, 2, 6, '#4a3a2a');
  };
  bf(244 + Math.sin(t * 0.9) * 14, 214 + Math.cos(t * 1.3) * 7, '#ff9a3d', 0);
  bf(472 + Math.cos(t * 0.7) * 12, 206 + Math.sin(t * 1.1) * 8, '#7ec8f2', 2);
  vignette(ctx, 0.10);
}

export function paintHarbor(ctx, changed, t) {
  sky(ctx, [[0, '#8fc7e8'], [0.42, '#cfe8f2'], [0.62, '#f7dfae'], [0.72, '#f2c98a'], [1, '#e8b478']]);
  glow(ctx, 118, 212, 92, 'rgba(255,205,110,0.6)');
  disc(ctx, 118, 212, 30, '#ffd94d');
  disc(ctx, 118, 212, 23, '#ffe98a');
  cloud(ctx, 196, 66, 1.05, 'rgba(255,255,255,0.95)');
  cloud(ctx, 356, 46, 0.8, 'rgba(255,255,255,0.9)');
  cloud(ctx, 486, 96, 0.66, 'rgba(255,246,230,0.9)');
  cloud(ctx, 74, 128, 0.7, 'rgba(255,255,255,0.85)');
  const bob = Math.sin(t * 1.6) * 2.5;
  if (!changed.has('gull-gone')) bird(ctx, 92, 70 + bob, 1.2, '#33506b');
  bird(ctx, 150, 104 - bob, 0.95, '#33506b');
  bird(ctx, 330, 84 + bob, 1.0, '#33506b');
  bird(ctx, 396, 118 - bob, 0.85, '#33506b');

  // Far headlands.
  poly(ctx, [[0, 262], [120, 214], [250, 262]], '#7d97ad');
  poly(ctx, [[330, 262], [452, 222], [560, 262]], '#6d8aa3');

  // Sea with a sun path and shimmering wavelets (same phase both sides).
  box(ctx, 0, 258, 560, 74, '#2e8aa8');
  box(ctx, 0, 258, 560, 10, '#3aa3c2');
  const rnd = seeded(99);
  for (let i = 0; i < 42; i++) {
    const x = rnd() * 560, y = 268 + rnd() * 56, w = 12 + rnd() * 26;
    const drift = Math.sin(t * 1.8 + i * 2.3) * 3;
    const nearSun = Math.abs(x - 118) < 46;
    curve(ctx, x + drift, y, x + w / 2 + drift, y - 3, x + w + drift, y,
      nearSun ? 'rgba(255,214,130,0.85)' : 'rgba(210,240,248,0.5)', 2.4);
  }

  // Lighthouse on its rock, cottage beside it.
  poly(ctx, [[404, 292], [448, 258], [528, 258], [552, 292]], '#5d6b7a');
  poly(ctx, [[404, 292], [448, 258], [480, 258], [452, 292]], '#6d7d8d');
  const stripe = changed.has('lighthouse-stripes') ? '#17857c' : '#e2452f';
  poly(ctx, [[462, 262], [494, 262], [490, 150], [466, 150]], '#fdf6ec');
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(462, 262); ctx.lineTo(494, 262); ctx.lineTo(490, 150); ctx.lineTo(466, 150);
  ctx.closePath(); ctx.clip();
  box(ctx, 458, 238, 42, 20, stripe);
  box(ctx, 458, 196, 42, 20, stripe);
  box(ctx, 458, 156, 42, 16, stripe);
  ctx.restore();
  rbox(ctx, 462, 128, 32, 24, 3, '#33414f');
  glow(ctx, 478, 140, 30, 'rgba(255,220,130,0.55)');
  rbox(ctx, 470, 132, 16, 16, 2, '#ffd94d');
  poly(ctx, [[458, 130], [498, 130], [478, 108]], '#33414f');
  rbox(ctx, 472, 222, 12, 18, 5, '#33414f');
  // Cottage.
  rbox(ctx, 404, 238, 52, 36, 3, '#fdf3e0');
  poly(ctx, [[398, 240], [462, 240], [430, 216]], '#b04a32');
  rbox(ctx, 414, 252, 13, 20, 2, '#6b4226');
  rbox(ctx, 436, 248, 13, 13, 2, changed.has('cottage-window') ? '#3a4654' : '#ffd94d');
  line(ctx, [[442, 248], [442, 261]], '#8a6a45', 2);

  // Sailboat.
  const heel = Math.sin(t * 0.9) * 1.6;
  ell(ctx, 252, 330, 92, 9, 'rgba(20,70,90,0.35)');
  poly(ctx, [[176, 304], [330, 304], [306, 332], [198, 332]], '#8a4a2a');
  box(ctx, 176, 298, 154, 9, '#a55a34');
  rbox(ctx, 222, 284, 56, 16, 4, '#6b3a20');
  disc(ctx, 238, 292, 5, '#ffd94d'); disc(ctx, 256, 292, 5, '#ffd94d');
  line(ctx, [[250, 300], [250, 104]], '#5b3a24', 5);
  poly(ctx, [[256, 116 + heel], [256, 288], [322, 288]], '#fdf6ec');
  poly(ctx, [[244, 130 + heel], [244, 288], [188, 288]], '#f7ead2');
  line(ctx, [[256, 116], [322, 288]], 'rgba(150,120,90,0.4)', 2);
  if (changed.has('sail-patch')) {
    rbox(ctx, 246, 200, 26, 26, 3, '#e5638c');
    line(ctx, [[246, 200], [272, 200], [272, 226], [246, 226]], '#b03a5e', 2, true);
    line(ctx, [[252, 206], [266, 220]], '#fdf6ec', 2);
    line(ctx, [[266, 206], [252, 220]], '#fdf6ec', 2);
  }
  poly(ctx, [[250, 104], [282, 112 + heel], [250, 122]],
    changed.has('pennant') ? '#12b5a5' : '#e2452f');
  // Rowboat behind.
  poly(ctx, [[348, 306], [428, 306], [412, 324], [362, 324]], '#3f7d6b');
  box(ctx, 348, 300, 80, 8, '#2f6355');
  line(ctx, [[362, 302], [344, 288]], '#8a6a45', 4);
  ell(ctx, 342, 286, 8, 4, '#8a6a45', -0.6);

  // Dock.
  box(ctx, 0, 330, 560, 90, '#9a6a40');
  for (let y = 344; y < 420; y += 18) box(ctx, 0, y, 560, 3, '#7c522e');
  for (let x = 34; x < 560; x += 68) box(ctx, x, 330, 3, 90, 'rgba(124,82,46,0.55)');
  speckles(ctx, 55, 70, 0, 334, 560, 416, ['#8a5c34', '#ab7a4c'], 1.6);

  // Pier sign.
  box(ctx, 66, 306, 9, 62, '#6b4226');
  rbox(ctx, 24, 272, 94, 38, 7, '#fdf6ec');
  line(ctx, [[24, 272], [118, 272], [118, 310], [24, 310]], '#6b4226', 3.4, true);
  label(ctx, changed.has('pier-sign') ? 'PIER 6' : 'PIER 9', 71, 292, 25, '#33414f');

  // Bunting from the sign post to the boat; one flag can vanish.
  curve(ctx, 118, 306, 168, 330, 222, 310, 'rgba(80,60,40,0.7)', 2);
  const flagCols = ['#e2452f', '#ffd34d', '#12b5a5', '#ff7eb0', '#e2452f', '#ffd34d'];
  flagCols.forEach((c, i) => {
    if (i === 2 && changed.has('bunting-flag')) return;
    const fx = 130 + i * 16, fy = 312 + Math.sin(i / 5 * Math.PI) * 9;
    poly(ctx, [[fx, fy], [fx + 13, fy + 1], [fx + 6, fy + 15]], c);
  });

  // Fish crate, rope coil, bucket, barrels, crates, cat.
  crate(ctx, 128, 356, 62, 42);
  ell(ctx, 159, 354, 24, 8, '#cfe3ea');
  poly(ctx, [[176, 354], [190, 346], [190, 362]], '#9fc3d4');
  disc(ctx, 146, 352, 2.6, '#33414f');
  ell(ctx, 248, 390, 34, 10, '#c9a86a');
  ell(ctx, 248, 388, 24, 7, '#b8945a');
  ell(ctx, 248, 387, 14, 4.5, '#c9a86a');
  poly(ctx, [[308, 368], [336, 368], [331, 400], [313, 400]],
    changed.has('bucket') ? '#ffd34d' : '#3a7bd5');
  curve(ctx, 308, 368, 322, 352, 336, 368, '#5d6b7a', 3);
  ell(ctx, 322, 368, 14, 4, 'rgba(255,255,255,0.55)');
  const barrel = (x, y) => {
    rbox(ctx, x, y, 40, 46, 9, '#a9764a');
    box(ctx, x, y + 9, 40, 5, '#6b4226');
    box(ctx, x, y + 32, 40, 5, '#6b4226');
    ell(ctx, x + 20, y + 2, 19, 5, '#c98d5a');
  };
  barrel(376, 356);
  cat(ctx, 396, 352, 0.92, '#33302e', { bell: true, eyes: 'open' });
  crate(ctx, 430, 362, 56, 40);
  if (!changed.has('crate-gone')) crate(ctx, 446, 318, 52, 42);
  crate(ctx, 492, 368, 54, 38);
  vignette(ctx, 0.12);
}
