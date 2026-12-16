// Scenes 9-10: a fairground at dusk and a dragon's hoard. The two
// densest hunts yet: fifteen and sixteen differences. Both are busy
// pictures on purpose — wheels, stalls, gold, gems — so a small lie
// has plenty of honest detail to hide behind.
import {
  sky, disc, ell, box, rbox, poly, line, curve, label, glow,
  speckles, seeded, vignette, stars, sparkle, ring,
} from './kit.js';

const CABIN_COLORS = ['#e2452f', '#ffd34d', '#12b5a5', '#ff7eb0',
  '#4db8e8', '#9b5de5', '#57b47e', '#f2852e'];

function ferrisWheel(ctx, changed, t) {
  const cx = 150, cy = 175, r = 118;
  // Support legs and cross brace, behind the rim.
  line(ctx, [[cx, cy], [cx - 74, 352]], '#3a2a52', 10);
  line(ctx, [[cx, cy], [cx + 74, 352]], '#3a2a52', 10);
  line(ctx, [[cx - 52, 300], [cx + 52, 300]], '#3a2a52', 6);
  // Rim, inner rim, spokes.
  ring(ctx, cx, cy, r, '#f2ead2', 5);
  ring(ctx, cx, cy, r - 26, 'rgba(242,234,210,0.55)', 3);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 - Math.PI / 2;
    line(ctx, [[cx, cy], [cx + Math.cos(a) * r, cy + Math.sin(a) * r]],
      'rgba(242,234,210,0.8)', 3.4);
  }
  // Rim bulbs twinkling in sequence, identical on both panels.
  for (let i = 0; i < 32; i++) {
    const a = (i / 32) * Math.PI * 2;
    const on = 0.45 + 0.55 * (0.5 + 0.5 * Math.sin(t * 4 + i * 1.9));
    ctx.globalAlpha = on;
    disc(ctx, cx + Math.cos(a) * r, cy + Math.sin(a) * r, 3.6,
      i % 2 ? '#ffd34d' : '#ff7eb0');
  }
  ctx.globalAlpha = 1;
  // Cabins hang from the rim; the top one can be repainted.
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 - Math.PI / 2;
    const hx = cx + Math.cos(a) * r, hy = cy + Math.sin(a) * r;
    let col = CABIN_COLORS[i];
    if (i === 0 && changed.has('cabin-top')) col = '#4db8e8';
    line(ctx, [[hx, hy], [hx, hy + 10]], '#f2ead2', 3);
    poly(ctx, [[hx - 17, hy + 12], [hx + 17, hy + 12], [hx + 10, hy + 2],
      [hx - 10, hy + 2]], '#2b213f');
    rbox(ctx, hx - 15, hy + 12, 30, 20, 5, col);
    rbox(ctx, hx - 10, hy + 16, 20, 10, 3, 'rgba(20,32,46,0.75)');
    disc(ctx, hx, hy + 12, 3, '#ffd34d');
  }
  // Hub star; it can turn from gold to teal.
  glow(ctx, cx, cy, 44, 'rgba(255,210,90,0.35)');
  disc(ctx, cx, cy, 19, '#2b213f');
  ring(ctx, cx, cy, 19, '#ffd34d', 3);
  const starCol = changed.has('ferris-hub') ? '#12b5a5' : '#ffd34d';
  ctx.save();
  ctx.translate(cx, cy);
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2 - Math.PI / 2;
    const rr = i % 2 ? 6.5 : 14;
    const px = Math.cos(a) * rr, py = Math.sin(a) * rr;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fillStyle = starCol;
  ctx.fill();
  ctx.restore();
}

function carousel(ctx, changed, t) {
  const cx = 425;
  // Centre pole and mirror drum.
  box(ctx, cx - 7, 150, 14, 158, '#7c4f26');
  rbox(ctx, cx - 26, 196, 52, 92, 8, '#93394a');
  for (let i = 0; i < 3; i++) {
    rbox(ctx, cx - 20 + i * 16, 206, 12, 30, 5, '#bfe3f2');
    disc(ctx, cx - 14 + i * 16, 252, 4, '#ffd34d');
  }
  // Canopy: alternating wedges; one wedge on the left can be re-dyed.
  const canopyY = 196;
  for (let i = 0; i < 9; i++) {
    const x0 = cx - 118 + i * (236 / 9);
    const x1 = x0 + 236 / 9;
    let col = i % 2 ? '#fdf3d8' : '#e2452f';
    if (i === 1 && changed.has('carousel-canopy')) col = '#12b5a5';
    poly(ctx, [[cx, 138], [x0, canopyY], [x1, canopyY]], col);
  }
  // Scalloped valance and bulbs under the canopy edge.
  for (let i = 0; i < 12; i++) {
    const x = cx - 110 + i * 20;
    ctx.fillStyle = i % 2 ? '#e2452f' : '#fdf3d8';
    ctx.beginPath();
    ctx.arc(x + 10, canopyY, 10, 0, Math.PI);
    ctx.fill();
    const on = 0.5 + 0.5 * Math.sin(t * 5 + i * 2.4);
    ctx.globalAlpha = 0.45 + 0.55 * on;
    disc(ctx, x + 10, canopyY + 9, 3.2, '#ffd34d');
  }
  ctx.globalAlpha = 1;
  // Flag on the spire; it can change colour.
  line(ctx, [[cx, 138], [cx, 112]], '#f2ead2', 4);
  const flag = changed.has('carousel-flag') ? '#12b5a5' : '#ff7eb0';
  const wave = Math.sin(t * 3.4) * 3;
  poly(ctx, [[cx, 112], [cx + 34, 119 + wave], [cx, 128]], flag);
  disc(ctx, cx, 110, 5, '#ffd34d');
  // Horses on poles, bobbing gently; the right one can be repainted.
  const horses = [
    { x: cx - 82, col: '#fdf3d8', mane: '#e2452f', phase: 0 },
    { x: cx - 40, col: '#b98a52', mane: '#5d3a1e', phase: 2 },
    { x: cx + 43, col: '#8a8f98', mane: '#33414f', phase: 4, diff: 'horse' },
    { x: cx + 86, col: '#f2c9a8', mane: '#9b5de5', phase: 1 },
  ];
  for (const h of horses) {
    const bob = Math.sin(t * 2.2 + h.phase) * 4;
    const y = 262 + bob;
    const col = h.diff && changed.has('horse') ? '#4db8e8' : h.col;
    line(ctx, [[h.x, canopyY + 12], [h.x, 308]], '#c9a86a', 4);
    ell(ctx, h.x, y, 24, 11, col, -0.08);
    poly(ctx, [[h.x + 16, y - 6], [h.x + 30, y - 20], [h.x + 36, y - 14],
      [h.x + 24, y + 2]], col);
    poly(ctx, [[h.x + 14, y - 8], [h.x + 26, y - 22], [h.x + 20, y - 4]], h.mane);
    disc(ctx, h.x + 31, y - 15, 1.8, '#2b213f');
    line(ctx, [[h.x - 16, y + 8], [h.x - 24, y + 22]], col, 6);
    line(ctx, [[h.x + 14, y + 8], [h.x + 24, y + 20]], col, 6);
    curve(ctx, h.x - 23, y - 4, h.x - 36, y + 2, h.x - 33, y + 16, h.mane, 6);
    rbox(ctx, h.x - 11, y - 13, 22, 11, 4, h.mane);
    disc(ctx, h.x, y - 7, 3, '#ffd34d');
  }
  // Platform.
  ell(ctx, cx, 316, 124, 16, '#5d3a6e');
  ell(ctx, cx, 310, 124, 15, '#7a4a8a');
  for (let i = 0; i < 14; i++) {
    disc(ctx, cx - 110 + i * 17, 312, 2.6, i % 2 ? '#ffd34d' : '#ff7eb0');
  }
}

export function paintFairground(ctx, changed, t) {
  sky(ctx, [[0, '#241b4a'], [0.42, '#5a2a63'], [0.72, '#b84a6e'],
    [0.92, '#f2852e'], [1, '#ffb84d']]);
  stars(ctx, 314, 60, 150, t);
  // Crescent moon, top left corner.
  glow(ctx, 44, 44, 40, 'rgba(242,234,210,0.35)');
  disc(ctx, 44, 44, 17, '#f2ead2');
  disc(ctx, 53, 38, 14, '#2c2154');
  // Firework burst over the coaster; it can blink out entirely.
  if (!changed.has('firework')) {
    const fx = 330, fy = 58;
    glow(ctx, fx, fy, 58, 'rgba(255,126,176,0.35)');
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * Math.PI * 2 + 0.2;
      const len = 26 + (i % 3) * 11;
      const tw = 0.65 + 0.35 * Math.sin(t * 6 + i * 2.1);
      ctx.globalAlpha = tw;
      line(ctx, [[fx + Math.cos(a) * 8, fy + Math.sin(a) * 8],
        [fx + Math.cos(a) * len, fy + Math.sin(a) * len]],
        i % 2 ? '#ff7eb0' : '#ffd34d', 3);
      disc(ctx, fx + Math.cos(a) * (len + 5), fy + Math.sin(a) * (len + 5),
        2.6, '#fdf3d8');
    }
    ctx.globalAlpha = 1;
    disc(ctx, fx, fy, 5, '#ffffff');
  }
  // String lights sagging between the wheel and the carousel.
  const sag = (x0, y0, x1, y1, dip) => {
    const pts = [];
    for (let i = 0; i <= 24; i++) {
      const f = i / 24;
      pts.push([x0 + (x1 - x0) * f, y0 + (y1 - y0) * f + Math.sin(f * Math.PI) * dip]);
    }
    line(ctx, pts, 'rgba(20,14,36,0.8)', 2);
    return pts;
  };
  const wire = sag(196, 66, 372, 96, 34);
  wire.forEach(([x, y], i) => {
    if (i % 2) return;
    // One bulb a third of the way along the wire can go missing.
    if (i === 8 && changed.has('string-bulb')) return;
    const cols = ['#ffd34d', '#ff7eb0', '#5ee0c0', '#4db8e8'];
    ctx.globalAlpha = 0.55 + 0.45 * (0.5 + 0.5 * Math.sin(t * 4 + i * 1.6));
    disc(ctx, x, y + 6, 4.2, cols[(i / 2) % 4]);
    ctx.globalAlpha = 1;
  });
  sag(372, 96, 548, 60, 26).forEach(([x, y], i) => {
    if (i % 2) return;
    const cols = ['#5ee0c0', '#ffd34d', '#ff7eb0', '#4db8e8'];
    ctx.globalAlpha = 0.55 + 0.45 * (0.5 + 0.5 * Math.sin(t * 4 + i * 2.2));
    disc(ctx, x, y + 6, 4.2, cols[(i / 2) % 4]);
    ctx.globalAlpha = 1;
  });

  // Roller coaster silhouette behind the stalls, one car on the hill.
  const track = [[238, 210], [262, 142], [300, 128], [338, 168], [366, 214]];
  line(ctx, track, '#2b213f', 6);
  line(ctx, track.map(([x, y]) => [x, y + 9]), '#2b213f', 4);
  for (const [x, y] of [[252, 176], [300, 140], [352, 192]]) {
    line(ctx, [[x, y], [x - 8, 300]], 'rgba(43,33,63,0.85)', 5);
    line(ctx, [[x, y], [x + 8, 300]], 'rgba(43,33,63,0.85)', 5);
  }
  const carCol = changed.has('coaster-car') ? '#12b5a5' : '#e2452f';
  ctx.save();
  ctx.translate(300, 138);
  ctx.rotate(0.06);
  rbox(ctx, -24, -14, 48, 17, 6, carCol);
  disc(ctx, -14, 6, 5, '#2b213f');
  disc(ctx, 14, 6, 5, '#2b213f');
  disc(ctx, -10, -20, 6, '#f2c9a8');
  disc(ctx, 8, -21, 6, '#c98a5e');
  line(ctx, [[-10, -14], [-20, -30]], '#f2c9a8', 4.4);
  line(ctx, [[8, -15], [18, -31]], '#c98a5e', 4.4);
  ctx.restore();

  ferrisWheel(ctx, changed, t);
  carousel(ctx, changed, t);

  // Balloon bunch tied to the carousel rail, top right.
  const bx = 508, by = 96;
  const balloons = [
    [-20, 6, '#e2452f'], [0, -14, '#ffd34d'], [20, 4, '#12b5a5'],
    [-10, 24, '#ff7eb0'], [12, 26, '#9b5de5'],
  ];
  balloons.forEach(([dx, dy, col], i) => {
    const sway = Math.sin(t * 1.8 + i * 1.3) * 3;
    curve(ctx, bx, by + 58, bx + dx * 0.5, by + dy + 34,
      bx + dx + sway, by + dy + 16, 'rgba(253,243,216,0.7)', 1.6);
    // The yellow balloon at the top can turn blue.
    const fill = i === 1 && changed.has('balloon') ? '#4db8e8' : col;
    ell(ctx, bx + dx + sway, by + dy, 15, 18, fill);
    ell(ctx, bx + dx + sway - 5, by + dy - 7, 4.5, 7, 'rgba(255,255,255,0.55)', 0.4);
    poly(ctx, [[bx + dx + sway - 3, by + dy + 17], [bx + dx + sway + 3, by + dy + 17],
      [bx + dx + sway, by + dy + 22]], fill);
  });

  // Ground: packed earth path with confetti.
  poly(ctx, [[0, 420], [0, 336], [560, 330], [560, 420]], '#4a2c4e');
  poly(ctx, [[0, 420], [0, 374], [560, 366], [560, 420]], '#5d3a5e');
  ell(ctx, 280, 402, 250, 20, 'rgba(255,184,77,0.10)');
  speckles(ctx, 777, 90, 0, 340, 560, 416,
    ['#ff7eb0', '#ffd34d', '#5ee0c0', '#4db8e8'], 2);

  // Lamppost, far left; its lamp can go out.
  line(ctx, [[26, 352], [26, 238]], '#2b213f', 7);
  line(ctx, [[26, 238], [44, 224]], '#2b213f', 5);
  if (!changed.has('lamp')) glow(ctx, 48, 226, 42, 'rgba(255,200,110,0.55)');
  poly(ctx, [[36, 236], [60, 236], [54, 214], [42, 214]], '#2b213f');
  disc(ctx, 48, 226, 8, changed.has('lamp') ? '#5d6169' : '#ffe9b0');

  // Ticket booth, bottom left; the price can jump.
  ell(ctx, 88, 402, 62, 9, 'rgba(0,0,0,0.35)');
  rbox(ctx, 36, 312, 104, 88, 6, '#93394a');
  rbox(ctx, 46, 330, 84, 44, 5, '#2b213f');
  rbox(ctx, 50, 334, 76, 36, 4, '#ffe9b0');
  disc(ctx, 88, 348, 11, '#c98a5e');
  poly(ctx, [[74, 370], [102, 370], [96, 356], [80, 356]], '#31539e');
  poly(ctx, [[28, 316], [88, 288], [148, 316]], '#e2452f');
  for (let i = 0; i < 6; i++) {
    disc(ctx, 38 + i * 20, 312 - Math.abs(i - 2.5) * -4, 3.4,
      i % 2 ? '#ffd34d' : '#5ee0c0');
  }
  rbox(ctx, 52, 378, 72, 20, 4, '#fdf3d8');
  label(ctx, changed.has('ticket-price') ? 'TICKETS $9' : 'TICKETS $5',
    88, 389, 13.5, '#93394a');

  // Popcorn cart, centre; its umbrella stripes can be re-dyed.
  ell(ctx, 258, 404, 58, 8, 'rgba(0,0,0,0.35)');
  rbox(ctx, 216, 348, 84, 42, 6, '#e2452f');
  rbox(ctx, 224, 318, 68, 34, 5, 'rgba(191,227,242,0.85)');
  const rnd = seeded(55);
  for (let i = 0; i < 26; i++) {
    disc(ctx, 230 + rnd() * 56, 326 + rnd() * 20, 4.6,
      i % 3 ? '#fdf3d8' : '#ffd34d');
  }
  label(ctx, 'POPCORN', 258, 370, 14, '#fdf3d8');
  disc(ctx, 232, 396, 10, '#2b213f');
  disc(ctx, 284, 396, 10, '#2b213f');
  disc(ctx, 232, 396, 4, '#c9a86a');
  disc(ctx, 284, 396, 4, '#c9a86a');
  line(ctx, [[258, 348], [258, 306]], '#7c4f26', 5);
  for (let i = 0; i < 6; i++) {
    const a0 = Math.PI + (i / 6) * Math.PI;
    const a1 = Math.PI + ((i + 1) / 6) * Math.PI;
    let col = i % 2 ? '#fdf3d8' : '#e2452f';
    if (changed.has('popcorn-umbrella')) col = i % 2 ? '#fdf3d8' : '#12b5a5';
    poly(ctx, [[258, 306],
      [258 + Math.cos(a0) * 56, 306 + Math.sin(a0) * 34],
      [258 + Math.cos(a1) * 56, 306 + Math.sin(a1) * 34]], col);
  }
  disc(ctx, 258, 300, 4.5, '#ffd34d');

  // Prize stall, centre right; the big teddy can vanish.
  ell(ctx, 356, 404, 56, 8, 'rgba(0,0,0,0.35)');
  rbox(ctx, 314, 360, 84, 40, 5, '#31539e');
  box(ctx, 314, 352, 84, 9, '#7c4f26');
  line(ctx, [[320, 360], [320, 322]], '#7c4f26', 5);
  line(ctx, [[392, 360], [392, 322]], '#7c4f26', 5);
  poly(ctx, [[308, 326], [356, 306], [404, 326]], '#12b5a5');
  label(ctx, 'WIN A BEAR', 356, 378, 12.5, '#fdf3d8');
  // Bottles to knock down, left of the counter.
  for (let i = 0; i < 3; i++) {
    rbox(ctx, 322 + i * 13, 334, 9, 18, 3, i % 2 ? '#57b47e' : '#4db8e8');
  }
  if (!changed.has('prize-teddy')) {
    const tx = 374, ty = 336;
    disc(ctx, tx - 10, ty - 16, 6, '#b98a52');
    disc(ctx, tx + 10, ty - 16, 6, '#b98a52');
    disc(ctx, tx - 10, ty - 16, 3, '#e8c9a0');
    disc(ctx, tx + 10, ty - 16, 3, '#e8c9a0');
    ell(ctx, tx, ty + 2, 13, 14, '#b98a52');
    ell(ctx, tx, ty + 5, 8, 9, '#e8c9a0');
    disc(ctx, tx, ty - 12, 10, '#b98a52');
    ell(ctx, tx, ty - 8, 5, 4, '#e8c9a0');
    disc(ctx, tx - 3.5, ty - 14, 1.6, '#2b213f');
    disc(ctx, tx + 3.5, ty - 14, 1.6, '#2b213f');
    ell(ctx, tx - 14, ty - 2, 5, 9, '#b98a52', 0.5);
    ell(ctx, tx + 14, ty - 2, 5, 9, '#b98a52', -0.5);
    poly(ctx, [[tx - 5, ty - 2], [tx + 5, ty - 2], [tx, ty + 5]], '#e2452f');
  }

  // High striker, far right; the bell can go missing.
  ell(ctx, 512, 404, 40, 8, 'rgba(0,0,0,0.35)');
  rbox(ctx, 486, 382, 52, 20, 5, '#7c4f26');
  box(ctx, 506, 262, 12, 122, '#93394a');
  for (let i = 0; i < 6; i++) {
    box(ctx, 506, 278 + i * 17, 12, 8, i % 2 ? '#fdf3d8' : '#ffd34d');
  }
  disc(ctx, 512, 374, 9, '#33414f');
  if (!changed.has('striker-bell')) {
    glow(ctx, 512, 248, 30, 'rgba(255,210,90,0.45)');
    poly(ctx, [[498, 262], [526, 262], [518, 240], [506, 240]], '#ffd34d');
    disc(ctx, 512, 264, 4, '#c98a2d');
  }
  // Mallet leaning on the base.
  line(ctx, [[478, 400], [492, 368]], '#96683e', 6);
  rbox(ctx, 480, 352, 24, 17, 5, '#5d3a1e');

  // Small dog with a balloon, bottom centre left; its patch can vanish.
  const dx = 168, dy = 384;
  ell(ctx, dx, dy + 14, 30, 5, 'rgba(0,0,0,0.3)');
  ell(ctx, dx, dy, 24, 13, '#fdf3d8');
  if (!changed.has('dog-patch')) ell(ctx, dx - 8, dy - 4, 10, 8, '#b04a32');
  disc(ctx, dx + 24, dy - 10, 11, '#fdf3d8');
  ell(ctx, dx + 19, dy - 14, 5, 9, '#b04a32', 0.4);
  disc(ctx, dx + 28, dy - 12, 2, '#2b213f');
  disc(ctx, dx + 34, dy - 7, 2.6, '#2b213f');
  line(ctx, [[dx - 22, dy - 6], [dx - 34, dy - 18 + Math.sin(t * 7) * 3]],
    '#fdf3d8', 6);
  line(ctx, [[dx - 14, dy + 10], [dx - 14, dy + 20]], '#fdf3d8', 6);
  line(ctx, [[dx + 14, dy + 10], [dx + 14, dy + 20]], '#fdf3d8', 6);
  curve(ctx, dx + 16, dy - 2, dx + 30, dy - 30, dx + 22, dy - 52,
    'rgba(253,243,216,0.8)', 1.8);
  ell(ctx, dx + 22, dy - 66, 12, 15, '#ff7eb0');
  ell(ctx, dx + 18, dy - 72, 3.6, 5.5, 'rgba(255,255,255,0.55)', 0.4);

  vignette(ctx, 0.16);
}

function gem(ctx, x, y, s, color, light) {
  poly(ctx, [[x - s, y - s * 0.4], [x - s * 0.45, y - s], [x + s * 0.45, y - s],
    [x + s, y - s * 0.4], [x, y + s]], color);
  poly(ctx, [[x - s * 0.45, y - s], [x + s * 0.45, y - s], [x, y - s * 0.4]], light);
  line(ctx, [[x - s, y - s * 0.4], [x + s, y - s * 0.4]], light, 1.8);
}

function coinPile(ctx, cx, cy, w, seed) {
  const rnd = seeded(seed);
  ell(ctx, cx, cy + 12, w, 16, '#c98a2d');
  ell(ctx, cx, cy + 4, w * 0.82, 15, '#e8a34d');
  ell(ctx, cx, cy - 4, w * 0.58, 12, '#ffd34d');
  for (let i = 0; i < 46; i++) {
    const x = cx + (rnd() - 0.5) * w * 1.7;
    const y = cy - 8 + rnd() * 24 - Math.abs(x - cx) * 0.08;
    ell(ctx, x, y, 6.5, 3.4, i % 3 ? '#ffd34d' : '#f2b84d');
    ell(ctx, x - 1.5, y - 1, 2.6, 1.3, 'rgba(255,243,176,0.9)');
  }
}

export function paintDragon(ctx, changed, t) {
  sky(ctx, [[0, '#14102e'], [0.55, '#241a44'], [1, '#33204a']]);
  // Cave mouth opening top right, night sky inside it.
  poly(ctx, [[420, 0], [560, 0], [560, 150], [512, 108], [468, 118],
    [440, 66]], '#1d2a52');
  stars(ctx, 909, 26, 100, t);
  // One bright star in the opening can blink out.
  if (!changed.has('cave-star')) {
    glow(ctx, 486, 62, 26, 'rgba(255,240,200,0.5)');
    sparkle(ctx, 486, 62, 11, '#fdf3d8');
  }
  disc(ctx, 532, 34, 13, '#f2ead2');
  disc(ctx, 539, 29, 11, '#1d2a52');

  // Rock walls: layered polygons left, right and across the top.
  poly(ctx, [[0, 0], [150, 0], [118, 90], [140, 190], [96, 300], [110, 420],
    [0, 420]], '#3a2c56');
  poly(ctx, [[0, 0], [92, 0], [70, 110], [88, 220], [52, 330], [60, 420],
    [0, 420]], '#2c2145');
  poly(ctx, [[560, 130], [520, 210], [548, 310], [528, 420], [560, 420]],
    '#3a2c56');
  poly(ctx, [[560, 190], [536, 260], [552, 340], [544, 420], [560, 420]],
    '#2c2145');
  poly(ctx, [[0, 0], [560, 0], [560, 26], [470, 12], [380, 34], [290, 14],
    [200, 36], [110, 16], [0, 34]], '#241a44');
  speckles(ctx, 606, 70, 0, 0, 150, 420, ['rgba(255,255,255,0.10)'], 2.4);
  speckles(ctx, 707, 40, 470, 120, 560, 420, ['rgba(255,255,255,0.10)'], 2.4);
  // Stalactites; the long one over the dragon can snap off short.
  const stalactites = [[70, 64], [140, 92], [330, 74], [398, 96], [452, 58]];
  for (const [x, len] of stalactites) {
    poly(ctx, [[x - 15, 0], [x + 15, 0], [x, len]], '#453a63');
    poly(ctx, [[x - 15, 0], [x, 0], [x, len]], '#55477a');
  }
  const longLen = changed.has('stalactite') ? 34 : 108;
  poly(ctx, [[223, 0], [253, 0], [238, longLen]], '#453a63');
  poly(ctx, [[223, 0], [238, 0], [238, longLen]], '#55477a');

  // Bat hanging top left; it can fly off.
  if (!changed.has('bat')) {
    const bx = 82, by = 58 + Math.sin(t * 2.4) * 3;
    line(ctx, [[bx, 18], [bx, by - 12]], 'rgba(253,243,216,0.5)', 2);
    ell(ctx, bx, by, 10, 13, '#4a3a70');
    poly(ctx, [[bx - 8, by - 6], [bx - 30, by - 16], [bx - 24, by + 2],
      [bx - 30, by + 8], [bx - 10, by + 6]], '#5d4a8a');
    poly(ctx, [[bx + 8, by - 6], [bx + 30, by - 16], [bx + 24, by + 2],
      [bx + 30, by + 8], [bx + 10, by + 6]], '#5d4a8a');
    poly(ctx, [[bx - 7, by - 11], [bx - 5, by - 20], [bx - 1, by - 12]], '#4a3a70');
    poly(ctx, [[bx + 7, by - 11], [bx + 5, by - 20], [bx + 1, by - 12]], '#4a3a70');
    disc(ctx, bx - 3.5, by - 5, 1.8, '#ffd34d');
    disc(ctx, bx + 3.5, by - 5, 1.8, '#ffd34d');
    poly(ctx, [[bx - 3, by + 2], [bx - 1, by + 7], [bx + 1, by + 2]], '#fdf3d8');
  }

  // Floor of the cave.
  poly(ctx, [[0, 420], [0, 362], [180, 344], [380, 352], [560, 342],
    [560, 420]], '#2c2145');
  speckles(ctx, 808, 60, 0, 356, 560, 418, ['rgba(255,210,90,0.25)'], 2);

  // Torch on the left wall; it can go out.
  line(ctx, [[44, 196], [54, 158]], '#7c4f26', 8);
  poly(ctx, [[42, 160], [66, 160], [60, 142], [48, 142]], '#5d3a1e');
  if (!changed.has('torch')) {
    const flick = Math.sin(t * 9) * 3;
    glow(ctx, 54, 132, 52, 'rgba(255,150,60,0.5)');
    poly(ctx, [[42, 146], [50, 118 + flick], [56, 136], [62, 112 - flick],
      [66, 146]], '#f2852e');
    poly(ctx, [[49, 146], [54, 128], [59, 138], [61, 146]], '#ffd34d');
  } else {
    ell(ctx, 54, 146, 9, 4, '#5d6169');
    curve(ctx, 54, 140, 48, 124, 56, 110, 'rgba(200,200,215,0.55)', 3);
  }

  // Knight's shield and sword leaning on the left rocks.
  const sx = 122, sy = 228;
  ctx.save();
  ctx.translate(sx, sy);
  ctx.rotate(0.1);
  poly(ctx, [[-30, -38], [30, -38], [30, 6], [0, 44], [-30, 6]], '#8a8f98');
  poly(ctx, [[-24, -32], [24, -32], [24, 4], [0, 36], [-24, 4]],
    changed.has('shield') ? '#31539e' : '#b04a32');
  poly(ctx, [[-24, -32], [0, -32], [0, 36], [-24, 4]], 'rgba(255,255,255,0.16)');
  disc(ctx, 0, -8, 10, '#ffd34d');
  poly(ctx, [[0, -26], [6, -8], [0, 12], [-6, -8]], '#fdf3d8');
  ctx.restore();
  line(ctx, [[168, 186], [150, 262]], '#c9ccd4', 7);
  poly(ctx, [[168, 186], [174, 172], [162, 178]], '#c9ccd4');
  line(ctx, [[156, 196], [176, 208]], '#c9a86a', 6);
  disc(ctx, 182, 180, 5, '#e2452f');

  // Crystal cluster, bottom left; the tall shard can change colour.
  const crystal = changed.has('crystal') ? '#ff7eb0' : '#5ee0c0';
  const crystalLight = changed.has('crystal') ? '#ffc2da' : '#b8f5e2';
  const shards = [[64, 318, 62, crystal, crystalLight],
    [38, 332, 40, '#9b5de5', '#d9c8ff'], [92, 336, 44, '#4db8e8', '#bfe3f2'],
    [52, 348, 30, '#5ee0c0', '#b8f5e2']];
  glow(ctx, 64, 322, 56, 'rgba(94,224,192,0.22)');
  for (const [x, y, h, col, light] of shards) {
    poly(ctx, [[x - 13, y + 34], [x - 6, y + 34 - h], [x + 4, y + 34 - h - 12],
      [x + 13, y + 34]], col);
    poly(ctx, [[x - 6, y + 34 - h], [x + 4, y + 34 - h - 12], [x + 2, y + 34],
      [x - 4, y + 34]], light);
  }
  ell(ctx, 64, 356, 44, 10, '#3a2c56');

  // Gold piles under and around the dragon.
  coinPile(ctx, 300, 368, 150, 111);
  coinPile(ctx, 452, 384, 92, 222);
  coinPile(ctx, 168, 392, 78, 333);

  // The dragon, curled on the hoard. Wing first, then body, neck, head.
  const breathe = Math.sin(t * 1.4) * 2;
  const wingCol = changed.has('wing') ? '#31539e' : '#93394a';
  const wingLight = changed.has('wing') ? '#4db8e8' : '#c0506e';
  poly(ctx, [[316, 252], [236, 102], [296, 150], [286, 102], [348, 190],
    [356, 252]], wingCol);
  poly(ctx, [[316, 252], [264, 140], [300, 176], [298, 138], [340, 208],
    [344, 252]], wingLight);
  line(ctx, [[322, 254], [240, 106]], '#2e7d57', 9);
  line(ctx, [[322, 254], [290, 108]], '#2e7d57', 7);
  line(ctx, [[322, 254], [350, 194]], '#2e7d57', 7);
  // Tail curling out to the left; its spade tip can change colour.
  curve(ctx, 262, 318, 196, 330, 182, 292, '#2e7d57', 24);
  curve(ctx, 262, 314, 204, 322, 190, 292, '#57b47e', 10);
  const tailCol = changed.has('tail-tip') ? '#ffd34d' : '#e2452f';
  poly(ctx, [[196, 268], [214, 292], [196, 306], [178, 292]], tailCol);
  // Body and belly plates; one plate can turn gold.
  ell(ctx, 348, 282 + breathe * 0.4, 96, 66, '#2e7d57');
  ell(ctx, 348, 272 + breathe * 0.4, 88, 58, '#3f9e6e');
  for (let i = 0; i < 4; i++) {
    const py = 238 + i * 26;
    const w = 44 - Math.abs(i - 1.5) * 7;
    const col = i === 1 && changed.has('belly-plate') ? '#ffd34d' : '#f2e2b2';
    ell(ctx, 348, py + breathe * 0.4, w, 13, col);
    curve(ctx, 348 - w + 6, py + 4, 348, py + 14, 348 + w - 6, py + 4,
      'rgba(124,79,38,0.5)', 2.4);
  }
  // Back spikes.
  for (let i = 0; i < 5; i++) {
    const x = 282 + i * 30;
    const y = 232 - Math.sin(i / 4 * Math.PI) * 22;
    poly(ctx, [[x - 9, y + 10], [x + 2, y - 16], [x + 12, y + 10]], '#f2e2b2');
  }
  // Front leg with the ruby under its claw; the ruby can vanish.
  curve(ctx, 420, 300, 448, 316, 452, 344, '#2e7d57', 26);
  ell(ctx, 452, 350, 24, 12, '#3f9e6e');
  for (let i = -1; i <= 1; i++) {
    poly(ctx, [[452 + i * 14 - 4, 356], [452 + i * 14 + 4, 356],
      [452 + i * 14, 368]], '#fdf3d8');
  }
  if (!changed.has('claw-ruby')) {
    glow(ctx, 448, 330, 30, 'rgba(226,69,47,0.45)');
    gem(ctx, 448, 330, 15, '#e2452f', '#ffb3a0');
  }
  // Neck and head, smoke curling from one nostril.
  curve(ctx, 408, 248, 428, 196, 414, 152, '#3f9e6e', 44);
  curve(ctx, 416, 240, 434, 196, 422, 158, '#57b47e', 20);
  const hx = 408, hy = 126 + breathe;
  poly(ctx, [[hx - 26, hy - 22], [hx - 44, hy - 48], [hx - 12, hy - 34]], '#f2e2b2');
  poly(ctx, [[hx + 2, hy - 30], [hx - 2, hy - 58], [hx + 18, hy - 34]], '#f2e2b2');
  ell(ctx, hx, hy, 34, 27, '#3f9e6e');
  ell(ctx, hx + 30, hy + 10, 24, 15, '#57b47e');
  ell(ctx, hx + 34, hy + 20, 18, 8, '#f2e2b2');
  disc(ctx, hx + 46, hy + 4, 3.4, '#1d5c3e');
  disc(ctx, hx + 36, hy + 2, 3, '#1d5c3e');
  // Eye: open and watchful, or shut in sleep.
  if (changed.has('dragon-eye')) {
    curve(ctx, hx - 8, hy - 8, hx, hy - 3, hx + 8, hy - 8, '#1d5c3e', 3.4);
  } else {
    disc(ctx, hx, hy - 9, 7, '#ffd34d');
    ell(ctx, hx, hy - 9, 2.6, 6, '#2b1530');
    disc(ctx, hx + 2.4, hy - 12, 1.8, '#ffffff');
  }
  curve(ctx, hx - 14, hy - 20, hx, hy - 25, hx + 12, hy - 19, '#2e7d57', 5);
  // Teeth along the jaw.
  for (let i = 0; i < 3; i++) {
    poly(ctx, [[hx + 22 + i * 11, hy + 18], [hx + 27 + i * 11, hy + 18],
      [hx + 24 + i * 11, hy + 27]], '#fdf3d8');
  }
  // Smoke puffs rising and looping, same on both panels.
  for (let i = 0; i < 4; i++) {
    const f = ((t * 0.22 + i / 4) % 1);
    ctx.globalAlpha = 0.5 * (1 - f);
    disc(ctx, hx + 52 + f * 26 + Math.sin(t * 2 + i) * 4, hy - 2 - f * 52,
      5 + f * 11, '#c9c2dc');
  }
  ctx.globalAlpha = 1;
  // Ear frill.
  poly(ctx, [[hx - 30, hy - 6], [hx - 52, hy - 18], [hx - 44, hy + 6],
    [hx - 54, hy + 14], [hx - 30, hy + 14]], '#93394a');

  // Crown on the gold, centre; its centre gem can change colour.
  const kx = 238, ky = 338;
  glow(ctx, kx, ky, 40, 'rgba(255,210,90,0.35)');
  poly(ctx, [[kx - 26, ky + 14], [kx - 26, ky - 12], [kx - 13, ky + 2],
    [kx, ky - 18], [kx + 13, ky + 2], [kx + 26, ky - 12], [kx + 26, ky + 14]],
    '#ffd34d');
  box(ctx, kx - 26, ky + 10, 52, 7, '#e8a34d');
  disc(ctx, kx - 26, ky - 14, 4.5, '#ffd34d');
  disc(ctx, kx, ky - 21, 5, '#ffd34d');
  disc(ctx, kx + 26, ky - 14, 4.5, '#ffd34d');
  gem(ctx, kx, ky + 2, 8, changed.has('crown-gem') ? '#12b5a5' : '#e2452f',
    '#ffb3a0');
  disc(ctx, kx - 16, ky + 4, 4, '#4db8e8');
  disc(ctx, kx + 16, ky + 4, 4, '#57b47e');

  // Treasure chest, bottom left of the pile; lid open or shut.
  const cx = 142, cy = 366;
  ell(ctx, cx, cy + 24, 46, 8, 'rgba(0,0,0,0.4)');
  rbox(ctx, cx - 40, cy - 6, 80, 34, 5, '#7c4f26');
  box(ctx, cx - 40, cy + 8, 80, 5, '#5d3a1a');
  box(ctx, cx - 5, cy - 6, 10, 34, '#c9a86a');
  if (changed.has('chest')) {
    rbox(ctx, cx - 40, cy - 28, 80, 24, 10, '#96683e');
    box(ctx, cx - 5, cy - 28, 10, 24, '#c9a86a');
  } else {
    ctx.save();
    ctx.translate(cx - 40, cy - 6);
    ctx.rotate(-0.58);
    rbox(ctx, 0, -22, 80, 24, 10, '#96683e');
    box(ctx, 35, -22, 10, 24, '#c9a86a');
    ctx.restore();
    glow(ctx, cx, cy - 12, 42, 'rgba(255,210,90,0.45)');
    gem(ctx, cx - 18, cy - 14, 9, '#e2452f', '#ffb3a0');
    gem(ctx, cx + 4, cy - 18, 10, '#12b5a5', '#b8f5e2');
    gem(ctx, cx + 24, cy - 12, 8, '#9b5de5', '#d9c8ff');
  }
  disc(ctx, cx, cy + 4, 6.5, '#ffd34d');
  disc(ctx, cx, cy + 4, 2.8, '#7c4f26');

  // Dragon egg in a nest of coins; its spots can change colour.
  const ex = 330, ey = 382;
  ell(ctx, ex, ey + 16, 40, 10, '#5d3a1e');
  for (let i = 0; i < 7; i++) {
    line(ctx, [[ex - 34 + i * 11, ey + 18], [ex - 26 + i * 11, ey + 8]],
      '#7c4f26', 3.4);
  }
  ell(ctx, ex, ey - 8, 22, 28, '#57b47e');
  ell(ctx, ex - 7, ey - 18, 7, 11, 'rgba(255,255,255,0.35)', 0.3);
  const spot = changed.has('egg-spots') ? '#ffd34d' : '#2e7d57';
  disc(ctx, ex + 6, ey - 22, 5, spot);
  disc(ctx, ex - 10, ey - 4, 6, spot);
  disc(ctx, ex + 11, ey + 4, 4.6, spot);
  disc(ctx, ex - 2, ey + 10, 4, spot);

  // Pearl necklace spilling over the coins; pearls can turn pink.
  const pearl = changed.has('pearls') ? '#ff7eb0' : '#fdf6ec';
  for (let i = 0; i < 11; i++) {
    const f = i / 10;
    const px = 396 + f * 64;
    const py = 364 + Math.sin(f * Math.PI) * 16;
    disc(ctx, px, py, 5.2, pearl);
    disc(ctx, px - 1.6, py - 1.8, 1.7, '#ffffff');
  }
  gem(ctx, 428, 388, 9, '#4db8e8', '#bfe3f2');

  // Golden goblet, far right; it can walk off.
  if (!changed.has('goblet')) {
    const gx = 502, gy = 352;
    glow(ctx, gx, gy - 6, 34, 'rgba(255,210,90,0.35)');
    poly(ctx, [[gx - 17, gy - 26], [gx + 17, gy - 26], [gx + 11, gy + 2],
      [gx - 11, gy + 2]], '#ffd34d');
    ell(ctx, gx, gy - 26, 17, 5, '#f2b84d');
    ell(ctx, gx, gy - 27, 13, 3.6, '#93394a');
    box(ctx, gx - 3, gy + 2, 6, 14, '#e8a34d');
    ell(ctx, gx, gy + 18, 16, 5, '#ffd34d');
    gem(ctx, gx, gy - 12, 6, '#e2452f', '#ffb3a0');
    disc(ctx, gx - 11, gy - 14, 3.4, '#12b5a5');
    disc(ctx, gx + 11, gy - 14, 3.4, '#9b5de5');
  }

  // Scattered gems and sparkles across the hoard.
  gem(ctx, 208, 402, 8, '#9b5de5', '#d9c8ff');
  gem(ctx, 486, 404, 7, '#12b5a5', '#b8f5e2');
  gem(ctx, 96, 404, 7, '#e2452f', '#ffb3a0');
  for (let i = 0; i < 8; i++) {
    const sxp = 120 + i * 52;
    const tw = 0.4 + 0.6 * (0.5 + 0.5 * Math.sin(t * 3.4 + i * 2.7));
    ctx.globalAlpha = tw;
    sparkle(ctx, sxp, 352 + (i % 3) * 22, 6, '#fff3b0');
  }
  ctx.globalAlpha = 1;

  vignette(ctx, 0.18);
}
