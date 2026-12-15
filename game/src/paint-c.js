// Scenes 5-6: a night market and a desert observatory.
import {
  sky, disc, ell, box, rbox, poly, line, curve, label, glow,
  speckles, stars, sparkle, cat, lantern, awning, crate, vignette, seeded,
} from './kit.js';

export function paintMarket(ctx, changed, t) {
  sky(ctx, [[0, '#191436'], [0.55, '#2c2150'], [0.8, '#453064'], [1, '#5a3d6b']]);
  stars(ctx, 2024, 90, 210, t);
  if (!changed.has('star-gone')) sparkle(ctx, 92, 52, 13, '#fff3cf');
  sparkle(ctx, 238, 38, 8, 'rgba(255,243,207,0.8)');
  sparkle(ctx, 386, 66, 7, 'rgba(255,243,207,0.7)');
  // Moon, flipped or not.
  glow(ctx, 480, 62, 58, 'rgba(240,235,210,0.35)');
  disc(ctx, 480, 62, 25, '#f2ead2');
  disc(ctx, changed.has('moon-flip') ? 468 : 492, 54, 21, '#241b45');
  // Rooftop silhouettes with lit windows.
  poly(ctx, [[0, 210], [0, 150], [70, 122], [140, 150], [140, 210]], '#241b45');
  poly(ctx, [[392, 210], [392, 142], [472, 114], [560, 146], [560, 210]], '#201840');
  const winLit = (x, y, c = '#ffd98a') => rbox(ctx, x, y, 13, 17, 2, c);
  winLit(28, 162); winLit(96, 168, '#ffb84d');
  winLit(424, 158); winLit(512, 166, '#ffb84d');

  // Lantern strings; one lantern can change colour.
  curve(ctx, -6, 96, 280, 140, 566, 92, 'rgba(20,14,40,0.8)', 2.4);
  const lanternXs = [52, 112, 172, 238, 304, 370, 436, 502];
  const lanternCols = ['#e2452f', '#ffb84d', '#ff7eb0', '#5ee0c0',
    '#ffb84d', '#e2452f', '#b18cff', '#ffb84d'];
  lanternXs.forEach((x, i) => {
    const y = 112 + Math.sin((x / 560) * Math.PI) * 16;
    const sway = Math.sin(t * 1.5 + i * 1.3) * 2;
    line(ctx, [[x, y - 18], [x + sway, y - 8]], 'rgba(20,14,40,0.8)', 2);
    const col = i === 1 && changed.has('lantern-color') ? '#12b5a5' : lanternCols[i];
    lantern(ctx, x + sway, y + 6, 15, col);
  });

  // Cobblestone street with puddles catching the light.
  box(ctx, 0, 352, 560, 68, '#3a2c55');
  const rnd = seeded(777);
  for (let i = 0; i < 46; i++) {
    ell(ctx, rnd() * 560, 358 + rnd() * 56, 16 + rnd() * 18, 5 + rnd() * 4,
      i % 2 ? '#453664' : '#33274e');
  }
  ell(ctx, 128, 394, 58, 9, 'rgba(255,180,90,0.28)');
  ell(ctx, 428, 402, 66, 9, 'rgba(120,200,230,0.22)');

  const stall = (x, w, awningCols) => {
    box(ctx, x + 6, 196, 9, 164, '#6b4226');
    box(ctx, x + w - 15, 196, 9, 164, '#6b4226');
    box(ctx, x, 298, w, 62, '#7c4f26');
    box(ctx, x, 298, w, 10, '#96683e');
    for (let px = x + 16; px < x + w - 8; px += 30) {
      box(ctx, px, 314, 3, 40, 'rgba(70,42,20,0.5)');
    }
    awning(ctx, x - 6, 168, w + 12, awningCols, 7);
    glow(ctx, x + w / 2, 252, 86, 'rgba(255,190,100,0.20)');
  };

  // Fruit stall; its awning can be re-dyed and its oranges swapped.
  stall(36, 160, changed.has('awning-stripe') ? ['#12b5a5', '#fdf6ec'] : ['#e2452f', '#fdf6ec']);
  const fruitCrate = (x, y, colors) => {
    crate(ctx, x, y, 62, 34);
    const r = seeded(x);
    for (let i = 0; i < 9; i++) {
      const fx = x + 10 + (i % 5) * 12 + r() * 4, fy = y - 2 - Math.floor(i / 5) * 11;
      disc(ctx, fx, fy, 8, colors[i % colors.length]);
      disc(ctx, fx - 2.5, fy - 2.5, 2.4, 'rgba(255,255,255,0.55)');
    }
  };
  fruitCrate(44, 292, changed.has('fruit-swap') ? ['#c21847', '#e2452f'] : ['#f2852e', '#ffb84d']);
  fruitCrate(118, 292, ['#ffd34d', '#f2c94d']);
  fruitCrate(80, 258, ['#a8d94d', '#7cc46a']);
  // Hanging scale.
  line(ctx, [[168, 196], [168, 224]], '#c9a86a', 2.4);
  curve(ctx, 148, 238, 168, 250, 188, 238, '#c9a86a', 4);
  disc(ctx, 160, 232, 7, '#f2852e'); disc(ctx, 176, 232, 7, '#f2852e');

  // Noodle stall; sign, steam.
  stall(216, 168, ['#17857c', '#fdf6ec']);
  rbox(ctx, 252, 206, 96, 32, 6, '#fdf6ec');
  label(ctx, changed.has('sign-text') ? 'NOODLE' : 'NOODLES', 300, 223, 22, '#b04a32');
  // Big pot with animated steam.
  ell(ctx, 300, 306, 44, 9, 'rgba(0,0,0,0.3)');
  poly(ctx, [[262, 272], [338, 272], [330, 306], [270, 306]], '#5d6b7a');
  ell(ctx, 300, 272, 38, 9, '#8aa5b2');
  ell(ctx, 300, 271, 30, 6.5, '#f2c879');
  if (!changed.has('steam-gone')) {
    for (let i = 0; i < 3; i++) {
      const x = 282 + i * 18, w = Math.sin(t * 2.6 + i * 2.1) * 4;
      curve(ctx, x, 262, x - 6 + w, 246, x + w, 232, 'rgba(255,255,255,0.8)', 3.4);
    }
  }
  const bowl = (x, y) => {
    poly(ctx, [[x - 17, y], [x + 17, y], [x + 11, y + 13], [x - 11, y + 13]], '#fdf6ec');
    ell(ctx, x, y, 17, 4.5, '#f2c879');
  };
  bowl(238, 290); bowl(362, 290);
  line(ctx, [[356, 276], [366, 256]], '#c9a86a', 3);
  line(ctx, [[364, 278], [376, 260]], '#c9a86a', 3);
  rbox(ctx, 226, 246, 30, 22, 3, '#b04a32');
  label(ctx, '$2', 241, 258, 14, '#fdf6ec');

  // Tea stall; teapot and banner.
  stall(404, 132, ['#7a4fd0', '#fdf6ec']);
  rbox(ctx, 438, 206, 64, 28, 6, '#26343a');
  label(ctx, 'TEA', 470, 221, 20, '#ffd98a');
  box(ctx, 414, 256, 112, 6, '#6b4226');
  ['#e2452f', '#ffb84d', '#57a047', '#5ee0c0'].forEach((c, i) => {
    const x = 422 + i * 28;
    rbox(ctx, x, 232, 20, 24, 4, c);
    box(ctx, x + 2, 227, 16, 6, '#c9a86a');
  });
  // Teapot on the counter.
  const pot = changed.has('teapot-color') ? '#12b5a5' : '#7a4fd0';
  ell(ctx, 468, 292, 27, 19, pot);
  ell(ctx, 468, 274, 13, 6, pot);
  disc(ctx, 468, 267, 4.5, '#ffd34d');
  curve(ctx, 444, 288, 428, 282, 424, 268, pot, 7);
  curve(ctx, 492, 282, 508, 288, 492, 300, pot, 6);
  bowl(424, 300); bowl(516, 300);
  // Banner flags strung across the tea counter front; one can vanish.
  curve(ctx, 408, 316, 470, 332, 532, 316, 'rgba(20,14,40,0.7)', 2);
  const bannerCols = ['#ffd34d', '#ff7eb0', '#5ee0c0', '#ffb84d', '#e2452f'];
  bannerCols.forEach((c, i) => {
    if (i === 3 && changed.has('banner-flag')) return;
    const fx = 420 + i * 26, fy = 320 + Math.sin((i / 4) * Math.PI) * 6;
    poly(ctx, [[fx, fy], [fx + 18, fy], [fx + 9, fy + 20]], c);
  });

  // Street life: sack, stools, cat.
  if (!changed.has('sack-gone')) {
    ell(ctx, 196, 392, 30, 8, 'rgba(0,0,0,0.3)');
    poly(ctx, [[176, 392], [182, 352], [196, 340], [210, 352], [216, 392]], '#c9a86a');
    curve(ctx, 184, 356, 196, 362, 208, 356, '#a9764a', 3.4);
    ell(ctx, 196, 372, 13, 9, '#b8945a');
  }
  const stool = (x, c) => {
    ell(ctx, x, 364, 19, 6, c);
    box(ctx, x - 14, 366, 5, 22, '#6b4226');
    box(ctx, x + 9, 366, 5, 22, '#6b4226');
  };
  if (!changed.has('stool-gone')) stool(262, '#e2452f');
  stool(356, '#ffb84d');
  cat(ctx, 322, 398, 1.0, '#2c2833', {
    eyes: changed.has('cat-eyes') ? 'closed' : 'open',
  });
  vignette(ctx, 0.16);
}

export function paintObservatory(ctx, changed, t) {
  sky(ctx, [[0, '#10142e'], [0.5, '#1d2447'], [0.74, '#3a3464'], [0.86, '#6b4a6e'], [1, '#8a5a5e']]);
  stars(ctx, 4242, 150, 300, t);
  // Milky way: a soft diagonal band of faint stars.
  const mw = seeded(314);
  for (let i = 0; i < 130; i++) {
    const x = mw() * 560;
    const y = 30 + x * 0.34 + (mw() - 0.5) * 54;
    ctx.globalAlpha = 0.16 + mw() * 0.4;
    disc(ctx, x, y, 0.8 + mw() * 1.6, '#dfe8ff');
  }
  ctx.globalAlpha = 1;
  // Saturn; its ring can disappear.
  glow(ctx, 92, 74, 52, 'rgba(240,210,160,0.35)');
  if (!changed.has('planet-ring')) {
    ctx.save();
    ctx.translate(92, 74); ctx.rotate(-0.32);
    ctx.strokeStyle = 'rgba(240,214,160,0.9)'; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.ellipse(0, 0, 40, 11, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = 'rgba(200,170,120,0.7)'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.ellipse(0, 0, 48, 14, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();
  }
  disc(ctx, 92, 74, 21, '#e8c98a');
  ell(ctx, 92, 68, 20, 5, '#d9b26e');
  ell(ctx, 92, 80, 19, 4.5, '#cfa85e');
  // Constellation with one bright star and connecting lines.
  const con = [[286, 66], [330, 92], [372, 70], [404, 104], [356, 126]];
  const conLines = [[0, 1], [1, 2], [2, 3], [1, 4]];
  conLines.forEach(([a, b], i) => {
    if (i === 1 && changed.has('constellation')) return;
    line(ctx, [con[a], con[b]], 'rgba(170,200,255,0.55)', 1.8);
  });
  con.forEach(([x, y]) => { disc(ctx, x, y, 3.2, '#eaf2ff'); glow(ctx, x, y, 13, 'rgba(190,215,255,0.4)'); });
  if (!changed.has('star-gone')) sparkle(ctx, 214, 54, 12, '#fff3cf');
  sparkle(ctx, 152, 128, 7, 'rgba(255,243,207,0.75)');
  // Moon with a crater that can vanish.
  glow(ctx, 486, 66, 54, 'rgba(240,235,210,0.35)');
  disc(ctx, 486, 66, 24, '#f2ead2');
  disc(ctx, 478, 58, 5, '#ddd2b2');
  if (!changed.has('moon-crater')) disc(ctx, 496, 76, 6.5, '#ddd2b2');
  disc(ctx, 490, 52, 3, '#ddd2b2');

  // Dunes and desert floor.
  poly(ctx, [[0, 300], [150, 252], [320, 300], [470, 262], [560, 292], [560, 420], [0, 420]], '#4a3a5e');
  box(ctx, 0, 316, 560, 104, '#6b4a52');
  ell(ctx, 140, 428, 320, 66, '#7a5458');
  ell(ctx, 470, 430, 300, 60, '#75504f');
  speckles(ctx, 606, 110, 0, 324, 560, 416, ['#8a6258', '#5d4048', '#96705f'], 1.9);
  // Path of flat stones to the observatory door.
  [[300, 404], [338, 392], [376, 384], [410, 378]].forEach(([x, y]) =>
    ell(ctx, x, y, 24, 7, '#8d7d84'));

  // Observatory: stone base, dome, slit, telescope.
  ell(ctx, 430, 368, 104, 14, 'rgba(20,14,34,0.45)');
  rbox(ctx, 352, 262, 156, 102, 6, '#8d8296');
  for (let y = 282; y < 362; y += 20) box(ctx, 352, y, 156, 3, 'rgba(90,78,104,0.6)');
  for (let x = 382; x < 505; x += 32) box(ctx, x, 262, 3, 102, 'rgba(90,78,104,0.45)');
  ctx.fillStyle = '#c8cede';
  ctx.beginPath(); ctx.arc(430, 264, 84, Math.PI, 0); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#aeb8cc';
  ctx.beginPath(); ctx.arc(430, 264, 84, Math.PI * 1.18, Math.PI * 1.62); ctx.lineTo(430, 264); ctx.closePath(); ctx.fill();
  box(ctx, 342, 258, 176, 12, '#7d748c');
  // Dome window, lit or dark.
  disc(ctx, 384, 216, 14, '#5d5470');
  disc(ctx, 384, 216, 10.5, changed.has('dome-window') ? '#2c3247' : '#ffd98a');
  if (!changed.has('dome-window')) glow(ctx, 384, 216, 34, 'rgba(255,205,110,0.45)');
  line(ctx, [[384, 206], [384, 226]], '#5d5470', 2.6);
  // Slit and telescope tube poking out, with a painted stripe.
  poly(ctx, [[438, 264], [472, 264], [492, 186], [462, 178]], '#3a3f57');
  ctx.save();
  ctx.translate(466, 214); ctx.rotate(-0.62);
  rbox(ctx, -13, -58, 26, 96, 8, '#e8ecf5');
  box(ctx, -13, -34, 26, 13, changed.has('telescope-stripe') ? '#12b5a5' : '#e2452f');
  box(ctx, -13, 22, 26, 10, '#8d99b2');
  ell(ctx, 0, -58, 13, 5, '#33414f');
  ell(ctx, 0, -58, 8, 3.2, '#7ec8f2');
  ctx.restore();
  // Door and windows of the base.
  rbox(ctx, 412, 306, 38, 58, 14, '#4a3a2e');
  disc(ctx, 442, 336, 3.6, '#ffd34d');
  const baseWin = (x) => {
    rbox(ctx, x, 292, 28, 34, 12, '#5d5470');
    rbox(ctx, x + 4, 296, 20, 26, 9, '#ffd98a');
    glow(ctx, x + 14, 309, 32, 'rgba(255,205,110,0.4)');
  };
  baseWin(368); baseWin(466);

  // Small radio dish on a tripod; it can tilt the other way.
  line(ctx, [[168, 232], [150, 272]], '#8d99b2', 4);
  line(ctx, [[168, 232], [188, 272]], '#8d99b2', 4);
  line(ctx, [[168, 232], [168, 274]], '#76839c', 4);
  ctx.save();
  ctx.translate(168, 210); ctx.rotate(changed.has('dish-tilt') ? 0.85 : -0.55);
  ctx.fillStyle = '#dfe6f2';
  ctx.beginPath(); ctx.ellipse(0, 0, 34, 15, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#b9c4da';
  ctx.beginPath(); ctx.ellipse(0, 2, 26, 10, 0, 0, Math.PI * 2); ctx.fill();
  line(ctx, [[0, 0], [0, -22]], '#76839c', 3);
  disc(ctx, 0, -24, 4.5, '#e2452f');
  ctx.restore();
  rbox(ctx, 146, 272, 44, 26, 4, '#4a5560');
  disc(ctx, 158, 285, 3.4, '#5ee0c0'); disc(ctx, 172, 285, 3.4, '#ffd34d');

  // Tent with a flag; the flag can change colour.
  ell(ctx, 238, 352, 76, 11, 'rgba(20,14,34,0.4)');
  poly(ctx, [[176, 350], [238, 262], [300, 350]], '#c96a3a');
  poly(ctx, [[238, 262], [300, 350], [262, 350]], '#b0572e');
  poly(ctx, [[216, 350], [238, 300], [260, 350]], '#5d3a24');
  poly(ctx, [[238, 300], [260, 350], [238, 350]], '#7a4a28');
  glow(ctx, 238, 332, 30, 'rgba(255,190,100,0.4)');
  line(ctx, [[238, 262], [238, 240]], '#8a6a45', 3.4);
  const flagWave = Math.sin(t * 3.2) * 3;
  poly(ctx, [[238, 240], [264, 246 + flagWave], [238, 254]],
    changed.has('tent-flag') ? '#12b5a5' : '#ffd34d');
  line(ctx, [[176, 350], [156, 362]], '#8a6a45', 2.4);
  line(ctx, [[300, 350], [320, 362]], '#8a6a45', 2.4);

  // Signpost; its arrow can point the other way.
  box(ctx, 58, 292, 8, 72, '#6b4226');
  const arrowDir = changed.has('sign-arrow') ? -1 : 1;
  const ax = 62, ay = 284;
  poly(ctx, [
    [ax - 34 * arrowDir, ay - 13], [ax + 26 * arrowDir, ay - 13],
    [ax + 44 * arrowDir, ay], [ax + 26 * arrowDir, ay + 13],
    [ax - 34 * arrowDir, ay + 13],
  ], '#fdf6ec');
  label(ctx, 'STARS', ax - 2 * arrowDir, ay + 1, 15, '#33414f');

  // Saguaro cactus with a flower that can change colour.
  ell(ctx, 132, 382, 40, 8, 'rgba(20,14,34,0.4)');
  rbox(ctx, 120, 292, 24, 92, 12, '#2e7d5b');
  rbox(ctx, 92, 316, 16, 40, 8, '#2e7d5b');
  box(ctx, 92, 344, 36, 14, '#2e7d5b');
  rbox(ctx, 156, 306, 16, 46, 8, '#35916a');
  box(ctx, 136, 340, 36, 14, '#35916a');
  for (let x = 127; x <= 138; x += 5.5) line(ctx, [[x, 300], [x, 378]], 'rgba(20,80,55,0.5)', 2);
  const flower = changed.has('cactus-flower') ? '#ffd34d' : '#ff7eb0';
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    ell(ctx, 132 + Math.cos(a) * 8, 288 + Math.sin(a) * 6, 6.5, 4.5, flower, a);
  }
  disc(ctx, 132, 288, 4.5, '#fff3b0');
  disc(ctx, 100, 312, 5, '#ff7eb0'); disc(ctx, 164, 302, 5, '#ff7eb0');

  // Campfire; one log can go missing. Flames flicker identically.
  glow(ctx, 330, 366, 62, 'rgba(255,160,70,0.45)');
  for (let i = 0; i < 7; i++) {
    const a = (i / 7) * Math.PI;
    ell(ctx, 330 + Math.cos(a) * 34, 384 - Math.sin(a) * 6, 9, 6, '#8d7d84');
  }
  line(ctx, [[306, 382], [354, 368]], '#7a4a28', 8);
  if (!changed.has('campfire-log')) line(ctx, [[354, 382], [306, 368]], '#8a5a34', 8);
  const flick = Math.sin(t * 7) * 3 + Math.sin(t * 11.3) * 2;
  poly(ctx, [[314, 374], [330, 338 + flick], [346, 374]], '#f2852e');
  poly(ctx, [[320, 374], [330, 350 + flick], [340, 374]], '#ffd34d');
  poly(ctx, [[325, 374], [330, 360], [335, 374]], '#fff3b0');
  for (let i = 0; i < 5; i++) {
    const rise = ((t * 26 + i * 17) % 44);
    ctx.globalAlpha = 1 - rise / 44;
    disc(ctx, 330 + Math.sin(t * 3 + i * 2.4) * 8, 356 - rise, 2, '#ffb84d');
  }
  ctx.globalAlpha = 1;
  rbox(ctx, 282, 378, 34, 12, 5, '#8a5a34');
  rbox(ctx, 348, 378, 34, 12, 5, '#8a5a34');

  // Lantern on a post by the path; its colour can change.
  box(ctx, 394, 326, 7, 52, '#5d3a24');
  line(ctx, [[397, 326], [397, 314]], '#5d3a24', 3);
  lantern(ctx, 397, 330, 13, changed.has('lantern-color') ? '#5ee0c0' : '#ffb84d');

  // Fox in the foreground; its tail tip can darken.
  ell(ctx, 492, 398, 52, 9, 'rgba(20,14,34,0.4)');
  curve(ctx, 520, 378, 548, 368, 544, 340, '#d97a3a', 15);
  curve(ctx, 544, 352, 547, 344, 544, 340,
    changed.has('fox-tail') ? '#8a4a26' : '#fdf6ec', 13);
  ell(ctx, 492, 374, 32, 19, '#e8894a');
  box(ctx, 472, 384, 9, 16, '#c96a3a'); box(ctx, 504, 384, 9, 16, '#c96a3a');
  ell(ctx, 476, 402, 8, 4, '#8a4a26'); ell(ctx, 508, 402, 8, 4, '#8a4a26');
  disc(ctx, 466, 356, 16, '#e8894a');
  poly(ctx, [[454, 346], [450, 328], [462, 340]], '#c96a3a');
  poly(ctx, [[476, 344], [480, 326], [486, 342]], '#c96a3a');
  poly(ctx, [[452, 360], [436, 368], [454, 372]], '#fdf6ec');
  disc(ctx, 438, 367, 3.6, '#33302e');
  disc(ctx, 464, 352, 3, '#33302e');
  ell(ctx, 486, 382, 20, 10, '#f2a86a');
  // Rocks.
  poly(ctx, [[524, 330], [542, 312], [558, 330]], '#7d748c');
  poly(ctx, [[30, 398], [52, 380], [72, 398]], '#7d748c');
  vignette(ctx, 0.16);
}
