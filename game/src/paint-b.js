// Scenes 3-4: a corner café interior and an alpine cabin at dusk.
import {
  sky, disc, ell, box, rbox, poly, line, curve, label, glow, cloud,
  speckles, stars, cat, pine, vignette, seeded,
} from './kit.js';

export function paintCafe(ctx, changed, t) {
  sky(ctx, [[0, '#f7e3c2'], [0.6, '#f2d5ae'], [1, '#e8c294']]);
  // Wall panels and wainscot.
  for (let x = 24; x < 560; x += 92) {
    line(ctx, [[x, 96], [x + 68, 96], [x + 68, 252], [x, 252]], 'rgba(160,110,70,0.35)', 2.4, true);
  }
  box(ctx, 0, 262, 560, 66, '#b07a4e');
  for (let x = 10; x < 560; x += 34) box(ctx, x, 262, 3, 66, 'rgba(120,75,40,0.5)');
  box(ctx, 0, 258, 560, 7, '#8a5a34');
  // Floor.
  box(ctx, 0, 328, 560, 92, '#9a6a42');
  for (let i = 0; i < 9; i++) {
    line(ctx, [[i * 70 - 40, 420], [i * 70 + 30, 328]], 'rgba(110,70,38,0.55)', 3);
  }
  box(ctx, 0, 328, 560, 4, 'rgba(110,70,38,0.6)');
  ell(ctx, 268, 386, 150, 26, '#a83e4e');
  ell(ctx, 268, 386, 128, 20, '#c0505f');
  ell(ctx, 268, 386, 100, 14, '#a83e4e');

  // String bulbs across the top; one can go missing.
  curve(ctx, -6, 22, 280, 62, 566, 18, 'rgba(90,60,40,0.7)', 2.2);
  const bulbXs = [34, 106, 178, 250, 322, 394, 466, 532];
  bulbXs.forEach((x, i) => {
    const y = 34 + Math.sin((x / 560) * Math.PI) * 17;
    if (i === 2 && changed.has('bulb-gone')) {
      line(ctx, [[x, y - 8], [x, y + 2]], 'rgba(90,60,40,0.7)', 2.2);
      return;
    }
    glow(ctx, x, y + 8, 24, 'rgba(255,205,110,0.4)');
    line(ctx, [[x, y - 8], [x, y]], '#6b4a2e', 2.4);
    disc(ctx, x, y + 8, 7, '#ffd98a');
    disc(ctx, x - 2, y + 5, 2.2, '#fff3cf');
  });

  // Framed picture: a sunny hill, or the same hill by moonlight.
  rbox(ctx, 66, 62, 78, 62, 4, '#7a4a28');
  rbox(ctx, 73, 69, 64, 48, 2, changed.has('picture-sun') ? '#2c3a5e' : '#bfe3f2');
  if (changed.has('picture-sun')) {
    disc(ctx, 104, 88, 10, '#f2ead2');
    disc(ctx, 109, 85, 8.5, '#2c3a5e');
    disc(ctx, 88, 80, 1.8, '#ffffff'); disc(ctx, 122, 96, 1.8, '#ffffff');
  } else {
    disc(ctx, 104, 88, 11, '#ffd94d');
    disc(ctx, 104, 88, 8, '#ffe98a');
  }
  ctx.save();
  ctx.beginPath(); ctx.roundRect(73, 69, 64, 48, 2); ctx.clip();
  ell(ctx, 92, 122, 34, 13, '#69b857');
  ell(ctx, 126, 124, 30, 12, '#57a047');
  poly(ctx, [[84, 112], [92, 96], [100, 112]], '#357f38');
  ctx.restore();

  // Pendant lamps; the middle one can go dark.
  [216, 292, 368].forEach((x, i) => {
    line(ctx, [[x, 0], [x, 56]], '#6b4a2e', 3);
    const off = i === 1 && changed.has('lamp-off');
    if (!off) glow(ctx, x, 88, 52, 'rgba(255,205,110,0.42)');
    poly(ctx, [[x - 26, 84], [x + 26, 84], [x + 11, 56], [x - 11, 56]], '#2e7d6b');
    ell(ctx, x, 85, 26, 5, off ? '#5d6b62' : '#ffd98a');
    if (!off) disc(ctx, x, 88, 6, '#fff0bc');
  });

  // Clock.
  disc(ctx, 452, 84, 32, '#7a4a28');
  disc(ctx, 452, 84, 27, '#fdf6ec');
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    disc(ctx, 452 + Math.sin(a) * 22, 84 - Math.cos(a) * 22, i % 3 ? 1.6 : 2.6, '#6b4a2e');
  }
  const hourA = changed.has('clock-hands') ? 5.6 : 3.35; // ~4:50 vs ~10:10
  const minA = changed.has('clock-hands') ? 5.24 : 1.05;
  line(ctx, [[452, 84], [452 + Math.sin(hourA) * 14, 84 - Math.cos(hourA) * 14]], '#33414f', 4.4);
  line(ctx, [[452, 84], [452 + Math.sin(minA) * 21, 84 - Math.cos(minA) * 21]], '#33414f', 3.2);
  disc(ctx, 452, 84, 3.4, '#e2452f');

  // Hanging plant, top corner; its pot can change colour.
  line(ctx, [[522, 0], [522, 26]], '#6b4a2e', 2.6);
  poly(ctx, [[504, 26], [540, 26], [533, 52], [511, 52]],
    changed.has('plant-pot') ? '#31539e' : '#c0503a');
  const rnd = seeded(17);
  for (let i = 0; i < 9; i++) {
    const a = -Math.PI / 2 + (rnd() - 0.5) * 2.2;
    curve(ctx, 522, 28, 522 + Math.cos(a) * 20, 28 + Math.sin(a) * 16,
      522 + Math.cos(a) * 32, 34 + Math.sin(a) * 26, i % 2 ? '#3f9142' : '#57a047', 4);
  }

  // Menu board.
  rbox(ctx, 428, 126, 116, 92, 6, '#33413a');
  line(ctx, [[428, 126], [544, 126], [544, 218], [428, 218]], '#7a4a28', 4, true);
  label(ctx, 'MENU', 486, 144, 17, '#ffd98a');
  const rows = [['ESPRESSO', '$3'], ['LATTE', '$4'], ['TART', changed.has('menu-price') ? '$9' : '$4']];
  rows.forEach(([name, price], i) => {
    const y = 168 + i * 20;
    label(ctx, name, 442, y, 13.5, '#f2ead2', 'left', 700);
    label(ctx, price, 532, y, 14, i === 2 ? '#ffd34d' : '#f2ead2', 'right');
  });

  // Counter with cake dome, till and a shelf of jam jars.
  rbox(ctx, 398, 272, 152, 86, 5, '#7a4a28');
  box(ctx, 398, 272, 152, 12, '#96683e');
  for (let x = 416; x < 545; x += 30) box(ctx, x, 292, 3, 58, 'rgba(70,42,20,0.55)');
  ell(ctx, 446, 268, 34, 7, '#e8dcc8');
  ctx.fillStyle = 'rgba(200,230,240,0.45)';
  ctx.beginPath(); ctx.arc(446, 268, 30, Math.PI, 0); ctx.fill();
  line(ctx, [[416, 268], [476, 268]], 'rgba(140,170,185,0.8)', 2.6);
  disc(ctx, 446, 236, 4, '#8aa5b2');
  rbox(ctx, 424, 248, 44, 18, 4, '#f7c8d8');
  disc(ctx, 438, 244, 5, '#c21847'); disc(ctx, 454, 244, 5, '#c21847');
  rbox(ctx, 502, 240, 36, 30, 4, '#4a5560');
  rbox(ctx, 508, 246, 24, 12, 2, '#bfe3c8');
  const jarCols = [changed.has('jar-color') ? '#7a4fd0' : '#e2452f', '#ffb84d', '#e5638c', '#57a047'];
  box(ctx, 404, 252, 128, 5, '#7a4a28');
  jarCols.forEach((c, i) => {
    const x = 418 + i * 30;
    rbox(ctx, x, 228, 20, 24, 4, c);
    box(ctx, x + 2, 223, 16, 6, '#c9a86a');
    box(ctx, x + 4, 234, 5, 12, 'rgba(255,255,255,0.45)');
  });

  // Window with a striped awning view, left wall.
  rbox(ctx, 28, 150, 104, 104, 6, '#7a4a28');
  rbox(ctx, 35, 157, 90, 90, 3, '#bfe3f2');
  ctx.save();
  ctx.beginPath(); ctx.roundRect(35, 157, 90, 90, 3); ctx.clip();
  cloud(ctx, 72, 182, 0.55, 'rgba(255,255,255,0.95)');
  ell(ctx, 60, 252, 52, 20, '#8fd07a');
  ell(ctx, 116, 254, 44, 18, '#7cc46a');
  ctx.restore();
  line(ctx, [[80, 157], [80, 247]], '#7a4a28', 4);
  line(ctx, [[35, 202], [125, 202]], '#7a4a28', 4);
  for (let i = 0; i < 6; i++) {
    poly(ctx, [[26 + i * 18, 150], [44 + i * 18, 150], [40 + i * 18, 132], [30 + i * 18, 132]],
      i % 2 ? '#fdf6ec' : '#e2452f');
  }

  // Tables, chairs, cups. The left table can lose its coffee.
  const table = (x, y) => {
    ell(ctx, x, y + 46, 52, 9, 'rgba(90,55,25,0.35)');
    box(ctx, x - 4, y + 6, 8, 42, '#6b4a2e');
    ell(ctx, x, y + 50, 24, 5, '#6b4a2e');
    ell(ctx, x, y, 56, 15, '#fdf6ec');
    ell(ctx, x, y - 2, 56, 15, '#fffaf0');
    line(ctx, [[x - 56, y], [x + 56, y]], 'rgba(160,120,80,0.35)', 2);
  };
  const chair = (x, y, flip) => {
    rbox(ctx, x - 20, y, 40, 10, 4, '#8a5a34');
    rbox(ctx, x + (flip ? 12 : -20), y - 38, 8, 42, 4, '#8a5a34');
    box(ctx, x - 16, y + 10, 6, 30, '#6b4a2e');
    box(ctx, x + 10, y + 10, 6, 30, '#6b4a2e');
  };
  const cup = (x, y, c) => {
    ell(ctx, x, y + 6, 15, 4, '#e8dcc8');
    rbox(ctx, x - 10, y - 8, 20, 14, 4, c);
    ell(ctx, x, y - 8, 10, 3.4, '#6b3a20');
    curve(ctx, x + 10, y - 4, x + 18, y, x + 10, y + 4, c, 3.4);
    const w = Math.sin(t * 2.4 + x) * 2;
    curve(ctx, x - 3, y - 14, x - 5 + w, y - 24, x - 2, y - 32, 'rgba(255,255,255,0.75)', 2.6);
    curve(ctx, x + 4, y - 14, x + 2 - w, y - 24, x + 5, y - 32, 'rgba(255,255,255,0.6)', 2.6);
  };
  chair(52, 322, false); chair(188, 322, true);
  table(118, 312);
  if (!changed.has('cup-gone')) cup(98, 304, '#e2452f');
  ell(ctx, 142, 308, 17, 5, '#e8dcc8');
  ell(ctx, 142, 304, 13, 6, '#e8a34d');
  curve(ctx, 132, 302, 142, 296, 152, 302, '#c97e2e', 3);
  chair(252, 330, false);
  table(316, 322);
  cup(298, 314, '#31539e');
  rbox(ctx, 330, 306, 26, 8, 2, '#a83e4e');
  box(ctx, 330, 306, 26, 3, '#f2e3c8');

  // Bench with cushions along the bottom; one cushion swaps colour.
  rbox(ctx, 300, 362, 170, 34, 8, '#7a4a28');
  rbox(ctx, 308, 352, 72, 26, 9, changed.has('cushion') ? '#12b5a5' : '#e8a34d');
  rbox(ctx, 388, 352, 72, 26, 9, '#c0505f');
  disc(ctx, 344, 365, 3.4, 'rgba(90,50,20,0.5)');
  disc(ctx, 424, 365, 3.4, 'rgba(90,50,20,0.5)');

  // The café cat on the rug; its bell can vanish.
  cat(ctx, 232, 368, 1.05, '#8a8f98', { bell: !changed.has('cat-bell'), eyes: 'open', patch: '#6d727c' });
  // Floor plant by the counter.
  poly(ctx, [[498, 362], [526, 362], [520, 394], [504, 394]], '#c0503a');
  for (let i = 0; i < 6; i++) {
    const a = -Math.PI / 2 + (i - 2.5) * 0.42;
    curve(ctx, 512, 362, 512 + Math.cos(a) * 22, 362 + Math.sin(a) * 30,
      512 + Math.cos(a) * 34, 362 + Math.sin(a) * 52, i % 2 ? '#3f9142' : '#57a047', 5);
  }
  vignette(ctx, 0.12);
}

export function paintAlpine(ctx, changed, t) {
  sky(ctx, [[0, '#2c2a55'], [0.45, '#5a4a7d'], [0.68, '#a86a7d'], [0.8, '#e8a37c'], [1, '#f2c49a']]);
  stars(ctx, 61, 70, 190, t);
  // Moon: full, or a crescent.
  glow(ctx, 486, 62, 56, 'rgba(240,235,210,0.4)');
  disc(ctx, 486, 62, 24, '#f2ead2');
  if (changed.has('moon-phase')) disc(ctx, 498, 54, 20, '#37325e');
  else {
    disc(ctx, 478, 56, 4.5, '#ddd2b2'); disc(ctx, 494, 70, 3.4, '#ddd2b2');
    disc(ctx, 490, 50, 2.6, '#ddd2b2');
  }
  // Mountain ridges with snow caps.
  poly(ctx, [[-10, 268], [110, 132], [230, 268]], '#4a4a75');
  poly(ctx, [[84, 166], [110, 132], [136, 166], [122, 158], [110, 168], [98, 158]], '#e8ecf5');
  poly(ctx, [[330, 268], [452, 118], [570, 268]], '#403f6b');
  poly(ctx, [[424, 152], [452, 118], [480, 152], [466, 144], [452, 156], [438, 144]], '#e8ecf5');
  poly(ctx, [[150, 268], [280, 168], [410, 268]], '#55558a');
  // Snowfield.
  box(ctx, 0, 262, 560, 158, '#eef2fa');
  ell(ctx, 120, 420, 300, 70, '#e2e9f7');
  ell(ctx, 470, 424, 280, 64, '#e8eef9');
  speckles(ctx, 83, 90, 0, 280, 560, 416, ['#ffffff', '#d5def2'], 2);

  // Pines framing the cabin.
  pine(ctx, 44, 300, 1.05, '#22443c', '#2c5548', '#eef2fa');
  pine(ctx, 524, 306, 1.15, '#1f3f38', '#2a5044', '#eef2fa');
  pine(ctx, 470, 292, 0.8, '#22443c', '#2c5548', '#eef2fa');

  // Cabin body: horizontal logs.
  ell(ctx, 288, 372, 150, 16, 'rgba(90,100,150,0.35)');
  rbox(ctx, 192, 188, 192, 172, 6, '#8a5a38');
  for (let y = 204; y < 360; y += 17) box(ctx, 192, y, 192, 3.4, 'rgba(90,52,26,0.55)');
  box(ctx, 192, 188, 10, 172, '#75502e'); box(ctx, 374, 188, 10, 172, '#75502e');
  // Roof with snow.
  poly(ctx, [[172, 196], [404, 196], [288, 116]], '#5d3a24');
  poly(ctx, [[172, 196], [404, 196], [392, 182], [288, 110], [184, 182]], '#f4f7fd');
  poly(ctx, [[196, 184], [380, 184], [288, 122]], '#e6ecf8');
  // Chimney and its smoke.
  box(ctx, 344, 104, 24, 44, '#7d6a72');
  box(ctx, 340, 98, 32, 10, '#65545e');
  if (!changed.has('smoke-gone')) {
    for (let i = 0; i < 4; i++) {
      const drift = Math.sin(t * 1.2 + i * 1.4) * 4;
      ell(ctx, 356 + i * 7 + drift, 86 - i * 15, 11 + i * 4.5, 8 + i * 3,
        `rgba(238,240,248,${0.85 - i * 0.16})`);
    }
  }
  // Icicles along the eave; one cluster can melt away.
  const icicle = (x, len) => poly(ctx, [[x - 4, 196], [x + 4, 196], [x, 196 + len]], '#cfe4f5');
  [196, 222, 306, 332, 362, 386].forEach((x, i) => icicle(x, 14 + (i % 3) * 6));
  if (!changed.has('icicle-gone')) { icicle(252, 24); icicle(264, 17); }
  // String lights under the eave.
  curve(ctx, 186, 202, 288, 222, 390, 202, 'rgba(60,40,30,0.6)', 2);
  const lightCols = ['#ffd34d', '#ff7eb0', '#5ee0c0', '#ffb84d', '#7ec8f2'];
  for (let i = 0; i < 11; i++) {
    const x = 196 + i * 18.4, y = 206 + Math.sin((i / 10) * Math.PI) * 9;
    const flicker = 0.75 + 0.25 * Math.sin(t * 3 + i * 2.1);
    ctx.globalAlpha = flicker;
    glow(ctx, x, y + 5, 15, 'rgba(255,205,110,0.5)');
    disc(ctx, x, y + 5, 4, lightCols[i % lightCols.length]);
    ctx.globalAlpha = 1;
  }

  // Door with wreath; the bow can change colour.
  rbox(ctx, 266, 248, 52, 112, 5, '#5d3a24');
  for (let x = 278; x < 316; x += 12) box(ctx, x, 248, 2.6, 112, 'rgba(40,22,12,0.5)');
  disc(ctx, 308, 308, 4.5, '#ffd34d');
  ringWreath(ctx, 292, 282);
  const bow = changed.has('wreath-bow') ? '#31539e' : '#e2452f';
  poly(ctx, [[292, 300], [276, 290], [278, 306]], bow);
  poly(ctx, [[292, 300], [308, 290], [306, 306]], bow);
  disc(ctx, 292, 300, 4.5, bow);
  // Windows; the left one can go dark.
  const win = (x, lit) => {
    rbox(ctx, x, 238, 46, 46, 4, '#5d3a24');
    rbox(ctx, x + 5, 243, 36, 36, 2, lit ? '#ffd98a' : '#33414f');
    if (lit) glow(ctx, x + 23, 261, 44, 'rgba(255,205,110,0.45)');
    line(ctx, [[x + 23, 243], [x + 23, 279]], '#5d3a24', 3.4);
    line(ctx, [[x + 5, 261], [x + 41, 261]], '#5d3a24', 3.4);
    box(ctx, x - 3, 284, 52, 7, '#f4f7fd');
  };
  win(206, !changed.has('window-light'));
  win(326, true);
  // Skis leaning by the right wall; they can be repainted.
  const ski = changed.has('ski-color') ? '#12b5a5' : '#e2452f';
  line(ctx, [[398, 356], [386, 262]], ski, 7);
  line(ctx, [[412, 356], [400, 262]], ski, 7);
  curve(ctx, 386, 262, 384, 250, 392, 246, ski, 6);
  curve(ctx, 400, 262, 398, 250, 406, 246, ski, 6);
  line(ctx, [[420, 352], [404, 268]], '#8a6a45', 3.4);
  disc(ctx, 421, 354, 5, '#8a6a45');

  // Woodpile; the top row can lose its logs.
  const log = (x, y) => {
    disc(ctx, x, y, 11, '#c9a86a');
    ringStroke(ctx, x, y, 11, '#8a5a34', 3);
    disc(ctx, x, y, 3.4, '#a9764a');
  };
  [150, 174, 198].forEach((x) => log(x, 392));
  [162, 186].forEach((x) => log(x, 372));
  if (!changed.has('log-count')) log(174, 352);
  box(ctx, 134, 336, 88, 6, '#f4f7fd');

  // Signpost.
  box(ctx, 78, 300, 8, 76, '#6b4226');
  rbox(ctx, 34, 272, 96, 36, 6, '#fdf6ec');
  line(ctx, [[34, 272], [130, 272], [130, 308], [34, 308]], '#6b4226', 3.2, true);
  label(ctx, changed.has('sign-number') ? 'PINE 1' : 'PINE 7', 82, 291, 23, '#33414f');
  box(ctx, 30, 264, 104, 9, '#f4f7fd');

  // Snowman; his scarf can change colour.
  ell(ctx, 128, 378, 42, 9, 'rgba(90,100,150,0.3)');
  disc(ctx, 128, 352, 27, '#ffffff');
  disc(ctx, 128, 312, 19, '#ffffff');
  disc(ctx, 122, 308, 2.6, '#33302e'); disc(ctx, 134, 308, 2.6, '#33302e');
  poly(ctx, [[128, 312], [148, 316], [128, 318]], '#f2852e');
  curve(ctx, 120, 322, 128, 327, 136, 322, '#8a8f98', 2.2);
  const scarf = changed.has('snowman-scarf') ? '#12b5a5' : '#e2452f';
  rbox(ctx, 108, 328, 40, 11, 5, scarf);
  rbox(ctx, 136, 336, 11, 30, 4, scarf);
  box(ctx, 136, 358, 11, 4, 'rgba(255,255,255,0.7)');
  disc(ctx, 128, 348, 3.2, '#33302e'); disc(ctx, 128, 362, 3.2, '#33302e');
  line(ctx, [[104, 344], [76, 322]], '#7a4a28', 4.4);
  line(ctx, [[84, 330], [74, 332]], '#7a4a28', 3.4);
  line(ctx, [[152, 344], [178, 326]], '#7a4a28', 4.4);

  // Decorated pine on the right; one bauble can change.
  pine(ctx, 470, 356, 0.92, '#1f4a3e', '#2a5f4e', '#eef2fa');
  const baubles = [[452, 322, '#e2452f'], [486, 330, '#ffd34d'], [464, 296, '#ff7eb0'],
    [484, 276, '#5ee0c0'], [470, 248, '#ffd34d']];
  baubles.forEach(([x, y, c], i) => {
    const col = i === 2 && changed.has('ornament') ? '#31539e' : c;
    glow(ctx, x, y, 13, 'rgba(255,220,150,0.35)');
    disc(ctx, x, y, 5.5, col);
    disc(ctx, x - 1.8, y - 1.8, 1.8, 'rgba(255,255,255,0.85)');
  });
  sparkleStar(ctx, 470, 222, 10, '#ffd34d');

  // Sled; it can be taken away.
  if (!changed.has('sled-gone')) {
    ell(ctx, 452, 382, 52, 8, 'rgba(90,100,150,0.3)');
    curve(ctx, 404, 374, 492, 374, 502, 352, '#b04a32', 6);
    curve(ctx, 404, 384, 492, 384, 502, 362, '#8a3a26', 5);
    for (let i = 0; i < 5; i++) box(ctx, 414 + i * 17, 356, 12, 7, '#c98d5a');
    box(ctx, 420, 363, 7, 14, '#8a5a34'); box(ctx, 472, 363, 7, 14, '#8a5a34');
    curve(ctx, 404, 368, 384, 360, 372, 368, '#c9a86a', 3.4);
  }
  // Falling snow, identical flakes on both panels.
  const rnd = seeded(1234);
  ctx.fillStyle = 'rgba(255,255,255,0.9)';
  for (let i = 0; i < 80; i++) {
    const x0 = rnd() * 560, y0 = rnd() * 420, r = 1 + rnd() * 2.2, sp = 14 + rnd() * 22;
    const y = (y0 + t * sp) % 420;
    const x = x0 + Math.sin(t * 1.3 + i * 2.7) * 6;
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
  }
  vignette(ctx, 0.14);
}

function ringWreath(ctx, x, y) {
  ctx.strokeStyle = '#2a5f4e'; ctx.lineWidth = 11;
  ctx.beginPath(); ctx.arc(x, y, 17, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = '#357f5e'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.arc(x, y, 17, 0.4, Math.PI * 1.4); ctx.stroke();
  for (let i = 0; i < 7; i++) {
    const a = (i / 7) * Math.PI * 2 + 0.3;
    disc(ctx, x + Math.cos(a) * 17, y + Math.sin(a) * 17, 3, '#e2452f');
  }
}

function ringStroke(ctx, x, y, r, color, width) {
  ctx.strokeStyle = color; ctx.lineWidth = width;
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.stroke();
}

function sparkleStar(ctx, x, y, s, color) {
  poly(ctx, [[x, y - s], [x + s * 0.28, y - s * 0.28], [x + s, y], [x + s * 0.28, y + s * 0.28],
    [x, y + s], [x - s * 0.28, y + s * 0.28], [x - s, y], [x - s * 0.28, y - s * 0.28]], color);
}
