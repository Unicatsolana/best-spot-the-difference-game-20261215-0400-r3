// Scenes 7-8: a coral aquarium and a grand library. The two densest
// hunts: fourteen and fifteen differences, most of them small.
import {
  sky, disc, ell, box, rbox, poly, line, curve, label, glow,
  speckles, seeded, vignette,
} from './kit.js';

function fish(ctx, x, y, s, body, fin, flip = 1) {
  poly(ctx, [[x - 16 * s * flip, y], [x - 30 * s * flip, y - 11 * s],
    [x - 30 * s * flip, y + 11 * s]], fin);
  ell(ctx, x, y, 19 * s, 11 * s, body);
  poly(ctx, [[x - 2 * s * flip, y - 9 * s], [x + 6 * s * flip, y - 17 * s],
    [x + 9 * s * flip, y - 7 * s]], fin);
  disc(ctx, x + 11 * s * flip, y - 2 * s, 2.6 * s, '#14202e');
  curve(ctx, x + 4 * s * flip, y - 8 * s, x + 1 * s * flip, y, x + 4 * s * flip, y + 8 * s,
    'rgba(20,32,46,0.35)', 2 * s);
}

function seaweed(ctx, x, y, h, color, t, phase) {
  for (let i = -1; i <= 1; i++) {
    const sway = Math.sin(t * 1.4 + phase + i) * 7;
    curve(ctx, x + i * 9, y, x + i * 9 - 10, y - h * 0.55,
      x + i * 9 + sway, y - h, color, 7);
    curve(ctx, x + i * 9, y, x + i * 9 - 10, y - h * 0.55,
      x + i * 9 + sway, y - h, 'rgba(255,255,255,0.16)', 2.4);
  }
}

function coral(ctx, x, y, s, color, tip) {
  const branch = (x0, y0, x1, y1, w) => {
    line(ctx, [[x0, y0], [x1, y1]], color, w);
    disc(ctx, x1, y1, w * 0.62, tip);
  };
  branch(x, y, x - 2 * s, y - 34 * s, 13 * s);
  branch(x, y - 14 * s, x - 24 * s, y - 38 * s, 10 * s);
  branch(x, y - 18 * s, x + 25 * s, y - 42 * s, 10 * s);
  branch(x - 14 * s, y - 30 * s, x - 32 * s, y - 52 * s, 7 * s);
  branch(x + 14 * s, y - 34 * s, x + 34 * s, y - 56 * s, 7 * s);
  branch(x - 2 * s, y - 30 * s, x + 4 * s, y - 58 * s, 8 * s);
}

export function paintAquarium(ctx, changed, t) {
  sky(ctx, [[0, '#0d4d66'], [0.45, '#0a6b7d'], [0.8, '#0e8291'], [1, '#12a3a5']]);
  // Light rays from the surface, identical on both panels.
  for (let i = 0; i < 5; i++) {
    const x = 40 + i * 118 + Math.sin(t * 0.5 + i * 1.7) * 8;
    poly(ctx, [[x, 0], [x + 34, 0], [x + 96, 420], [x + 30, 420]],
      'rgba(190,245,240,0.07)');
  }
  speckles(ctx, 4242, 70, 0, 0, 560, 380, ['rgba(255,255,255,0.35)'], 1.6);
  // Bubbles rising on a loop.
  const rnd = seeded(99);
  for (let i = 0; i < 26; i++) {
    const bx = rnd() * 560;
    const speed = 14 + rnd() * 22;
    const by = 420 - ((rnd() * 420 + t * speed) % 440);
    ringBubble(ctx, bx + Math.sin(t * 2 + i) * 3, by, 2 + rnd() * 4);
  }
  function ringBubble(c, x, y, r) {
    c.strokeStyle = 'rgba(220,250,255,0.55)'; c.lineWidth = 1.4;
    c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.stroke();
    disc(c, x - r * 0.35, y - r * 0.35, r * 0.28, 'rgba(255,255,255,0.7)');
  }

  // Sandy floor and rocks.
  poly(ctx, [[0, 420], [0, 372], [140, 356], [300, 368], [440, 352], [560, 366], [560, 420]],
    '#e8d29a');
  poly(ctx, [[0, 420], [0, 392], [200, 380], [420, 388], [560, 384], [560, 420]], '#dcc084');
  speckles(ctx, 5150, 60, 0, 372, 560, 418, ['#c9ab6d', '#f2e2b2'], 2);
  ell(ctx, 512, 378, 58, 26, '#5d7a80');
  ell(ctx, 496, 362, 38, 20, '#6d8a90');
  ell(ctx, 36, 384, 52, 24, '#5d7a80');

  // Depth sign on the left rock.
  box(ctx, 117, 48, 6, 40, '#6b4a2f');
  rbox(ctx, 78, 22, 84, 34, 6, '#8a5a34');
  label(ctx, changed.has('depth-sign') ? 'DEEP 10m' : 'DEEP 40m', 120, 40, 17, '#fdf3d8');

  // Turtle cruising left; one shell plate can vanish.
  const tx = 158, ty = 108 + Math.sin(t * 1.1) * 5;
  ell(ctx, tx - 52, ty + 16, 20, 8, '#3f9e6e', 0.6);
  ell(ctx, tx + 34, ty + 20, 22, 8, '#3f9e6e', -0.5);
  ell(ctx, tx, ty, 52, 34, '#2e7d57');
  ell(ctx, tx, ty - 3, 44, 27, '#57b47e');
  const plates = [[-24, -10], [0, -16], [24, -10], [-13, 8], [13, 8]];
  plates.forEach(([dx, dy], i) => {
    if (i === 1 && changed.has('turtle-plate')) return;
    poly(ctx, [[tx + dx - 11, ty + dy], [tx + dx - 5, ty + dy - 9],
      [tx + dx + 6, ty + dy - 9], [tx + dx + 11, ty + dy],
      [tx + dx + 5, ty + dy + 9], [tx + dx - 6, ty + dy + 9]], '#2e7d57');
  });
  disc(ctx, tx + 60, ty - 6, 13, '#57b47e');
  disc(ctx, tx + 64, ty - 9, 2.6, '#14202e');
  curve(ctx, tx + 66, ty + 1, tx + 70, ty + 3, tx + 74, ty, '#1d5c3e', 2);

  // Lead fish and its school; one straggler can slip away.
  const lead = changed.has('lead-fish') ? '#9b5de5' : '#f2852e';
  const leadFin = changed.has('lead-fish') ? '#6d3bb5' : '#c75b16';
  fish(ctx, 404, 88 + Math.sin(t * 2) * 4, 1.25, lead, leadFin, -1);
  fish(ctx, 452, 118 + Math.sin(t * 2 + 1) * 4, 0.95, '#ffd34d', '#e0a81e', -1);
  fish(ctx, 362, 126 + Math.sin(t * 2 + 2) * 4, 0.85, '#ff7eb0', '#d94f86', -1);
  if (!changed.has('straggler')) {
    fish(ctx, 318, 168 + Math.sin(t * 2 + 3) * 4, 0.8, '#5ee0c0', '#2ba88c', -1);
  }
  fish(ctx, 96, 176 + Math.sin(t * 1.8) * 4, 0.9, '#4db8e8', '#2b7fb8', 1);
  fish(ctx, 146, 200 + Math.sin(t * 1.8 + 1) * 4, 0.7, '#ffd34d', '#e0a81e', 1);

  // Jellyfish drifting right.
  if (!changed.has('jellyfish')) {
    const jx = 492, jy = 158 + Math.sin(t * 1.3) * 7;
    glow(ctx, jx, jy, 52, 'rgba(255,150,200,0.30)');
    ctx.fillStyle = 'rgba(255,158,199,0.85)';
    ctx.beginPath(); ctx.arc(jx, jy, 26, Math.PI, 0); ctx.fill();
    ell(ctx, jx, jy, 26, 7, 'rgba(255,158,199,0.85)');
    for (let i = -2; i <= 2; i++) {
      curve(ctx, jx + i * 10, jy + 4, jx + i * 10 + Math.sin(t * 3 + i) * 6, jy + 30,
        jx + i * 10 - Math.sin(t * 3 + i) * 5, jy + 56, 'rgba(255,180,215,0.8)', 3.4);
    }
    disc(ctx, jx - 8, jy - 12, 4, 'rgba(255,255,255,0.75)');
  }

  // Seahorse by the left seaweed.
  const sea = changed.has('seahorse') ? '#4db8e8' : '#ffb84d';
  const sx = 108, sy = 252 + Math.sin(t * 1.6) * 5;
  curve(ctx, sx, sy - 24, sx + 18, sy - 6, sx + 6, sy + 16, sea, 12);
  curve(ctx, sx + 6, sy + 16, sx - 14, sy + 30, sx + 4, sy + 40, sea, 8);
  ell(ctx, sx + 8, sy + 2, 10, 15, sea, 0.25);
  disc(ctx, sx + 4, sy - 30, 11, sea);
  poly(ctx, [[sx + 11, sy - 35], [sx + 30, sy - 31], [sx + 11, sy - 25]], sea);
  poly(ctx, [[sx - 4, sy - 39], [sx + 1, sy - 48], [sx + 5, sy - 39]], sea);
  poly(ctx, [[sx + 3, sy - 40], [sx + 9, sy - 47], [sx + 11, sy - 38]], sea);
  disc(ctx, sx + 6, sy - 33, 2.6, '#14202e');
  poly(ctx, [[sx - 8, sy - 12], [sx - 24, sy - 22], [sx - 11, sy + 3]], sea);

  // Sunken mast with a flag.
  line(ctx, [[252, 300], [238, 196]], '#6b4a2f', 9);
  line(ctx, [[244, 224], [282, 212]], '#6b4a2f', 6);
  const flag = changed.has('mast-flag') ? '#12b5a5' : '#e2452f';
  const wave = Math.sin(t * 3) * 3;
  poly(ctx, [[240, 198], [272, 204 + wave], [240, 216]], flag);
  ell(ctx, 252, 306, 40, 12, '#5d7a80');

  // Octopus watching from the right rocks.
  const octo = changed.has('octopus') ? '#4db8e8' : '#e5638c';
  const ox = 516, oy = 272;
  for (let i = -2; i <= 2; i++) {
    curve(ctx, ox + i * 11, oy + 16, ox + i * 15, oy + 34,
      ox + i * 15 + (i % 2 ? 9 : -9), oy + 44, octo, 8);
  }
  ell(ctx, ox, oy, 27, 26, octo);
  disc(ctx, ox - 9, oy - 2, 3.4, '#2b1530');
  disc(ctx, ox + 9, oy - 2, 3.4, '#2b1530');
  disc(ctx, ox - 16, oy - 16, 4, 'rgba(255,255,255,0.5)');
  disc(ctx, ox + 14, oy - 20, 3, 'rgba(255,255,255,0.5)');

  // Seaweed beds; the tall middle one can be cut down.
  seaweed(ctx, 52, 386, 92, '#2e9e6b', t, 0);
  if (!changed.has('seaweed')) seaweed(ctx, 212, 384, 108, '#35b57a', t, 2);
  seaweed(ctx, 438, 382, 84, '#2e9e6b', t, 4);

  // Corals.
  coral(ctx, 462, 386, 1.0, changed.has('coral') ? '#4d7de8' : '#ff7eb0',
    changed.has('coral') ? '#9db9ff' : '#ffc2da');
  coral(ctx, 150, 392, 0.72, '#ff9e5e', '#ffd2a8');
  coral(ctx, 356, 394, 0.6, '#b18cff', '#d9c8ff');

  // Treasure chest, lid open or shut.
  const cx = 296, cy = 366;
  ell(ctx, cx, cy + 26, 48, 9, 'rgba(60,40,10,0.35)');
  rbox(ctx, cx - 42, cy - 8, 84, 36, 5, '#7c4f26');
  box(ctx, cx - 42, cy + 6, 84, 5, '#5d3a1a');
  box(ctx, cx - 5, cy - 8, 10, 36, '#c9a86a');
  if (changed.has('chest')) {
    rbox(ctx, cx - 42, cy - 30, 84, 24, 10, '#96683e');
    box(ctx, cx - 5, cy - 30, 10, 24, '#c9a86a');
  } else {
    ctx.save();
    ctx.translate(cx - 42, cy - 8); ctx.rotate(-0.62);
    rbox(ctx, 0, -22, 84, 24, 10, '#96683e');
    box(ctx, 37, -22, 10, 24, '#c9a86a');
    ctx.restore();
    glow(ctx, cx, cy - 14, 46, 'rgba(255,210,80,0.45)');
    for (let i = 0; i < 9; i++) {
      disc(ctx, cx - 30 + (i % 5) * 15, cy - 12 - Math.floor(i / 5) * 9, 7, '#ffd34d');
      disc(ctx, cx - 32 + (i % 5) * 15, cy - 14 - Math.floor(i / 5) * 9, 2, '#fff3b0');
    }
  }
  disc(ctx, cx, cy + 2, 7, '#ffd34d');
  disc(ctx, cx, cy + 2, 3, '#7c4f26');

  // Clam with a pearl, open or shut.
  const px = 182, py = 384;
  if (changed.has('clam')) {
    ell(ctx, px, py, 30, 13, '#8d7bb8');
    curve(ctx, px - 28, py, px, py + 8, px + 28, py, '#6d5a96', 3);
  } else {
    ell(ctx, px, py + 4, 30, 12, '#8d7bb8');
    ctx.save();
    ctx.translate(px - 26, py); ctx.rotate(-0.55);
    ell(ctx, 26, -4, 30, 12, '#a892cc');
    ctx.restore();
    glow(ctx, px, py - 6, 30, 'rgba(255,240,220,0.55)');
    disc(ctx, px, py - 6, 9, '#fdf6ec');
    disc(ctx, px - 3, py - 9, 3, '#ffffff');
  }

  // Starfish on the sand.
  const star = changed.has('starfish') ? '#4db8e8' : '#f2852e';
  ctx.save();
  ctx.translate(88, 392); ctx.rotate(0.4);
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
    ell(ctx, Math.cos(a) * 13, Math.sin(a) * 13, 13, 6.5, star, a);
  }
  disc(ctx, 0, 0, 8, star);
  disc(ctx, 0, 0, 2.4, 'rgba(255,255,255,0.8)');
  ctx.restore();

  // Crab, one claw can go missing.
  const kx = 392, ky = 392;
  line(ctx, [[kx - 16, ky + 6], [kx - 30, ky + 14]], '#c73e2e', 5);
  line(ctx, [[kx + 16, ky + 6], [kx + 30, ky + 14]], '#c73e2e', 5);
  ell(ctx, kx, ky, 21, 13, '#e2452f');
  disc(ctx, kx - 7, ky - 14, 3.4, '#2b1530');
  disc(ctx, kx + 7, ky - 14, 3.4, '#2b1530');
  disc(ctx, kx - 30, ky - 8, 10, '#e2452f');
  poly(ctx, [[kx - 36, ky - 16], [kx - 24, ky - 20], [kx - 28, ky - 8]], '#fdf3d8');
  if (!changed.has('crab-claw')) {
    disc(ctx, kx + 30, ky - 8, 10, '#e2452f');
    poly(ctx, [[kx + 36, ky - 16], [kx + 24, ky - 20], [kx + 28, ky - 8]], '#fdf3d8');
  }

  vignette(ctx, 0.14);
}

function bookRow(ctx, x, y, w, seed, changed, diffIndex) {
  const rnd = seeded(seed);
  const cols = ['#b04a32', '#31539e', '#3f7d4e', '#c98a2d', '#7a4fd0',
    '#17857c', '#a83a5e', '#5d6b7a', '#8a5a34'];
  let bx = x;
  let i = 0;
  while (bx < x + w - 12) {
    const bw = 11 + rnd() * 9;
    const bh = 40 + rnd() * 14;
    let col = cols[Math.floor(rnd() * cols.length)];
    if (i === diffIndex && changed) col = '#ffd34d';
    if (i === diffIndex && changed === 'gap') { bx += bw + 2; i++; continue; }
    rbox(ctx, bx, y - bh, bw, bh, 2, col);
    box(ctx, bx + 2, y - bh + 6, bw - 4, 3, 'rgba(253,246,236,0.65)');
    box(ctx, bx + 2, y - 10, bw - 4, 3, 'rgba(253,246,236,0.45)');
    bx += bw + 2;
    i++;
  }
}

export function paintLibrary(ctx, changed, t) {
  sky(ctx, [[0, '#3a2a44'], [0.6, '#4a3350'], [1, '#5a3d52']]);
  // Floorboards and rug.
  box(ctx, 0, 348, 560, 72, '#6b4226');
  for (let x = 0; x < 560; x += 56) box(ctx, x, 348, 3, 72, 'rgba(40,22,10,0.5)');
  box(ctx, 0, 348, 560, 5, '#4a2c16');
  ell(ctx, 280, 392, 190, 26, '#7a2f3d');
  ell(ctx, 280, 392, 168, 20, changed.has('rug') ? '#31539e' : '#93394a');
  ell(ctx, 280, 392, 120, 13, '#7a2f3d');

  // Tall shelves left and right of the window.
  const shelf = (x, w) => {
    rbox(ctx, x, 36, w, 312, 6, '#4a2c16');
    rbox(ctx, x + 8, 44, w - 16, 296, 4, '#5d3a1e');
    for (const y of [118, 192, 266, 340]) box(ctx, x + 6, y, w - 12, 7, '#7c4f26');
  };
  shelf(24, 168);
  shelf(368, 168);
  bookRow(ctx, 36, 118, 144, 11, false, -1);
  bookRow(ctx, 36, 192, 144, 22, changed.has('vase') ? 'gap' : false, 4);
  if (!changed.has('vase')) {
    poly(ctx, [[104, 192], [110, 162], [122, 162], [128, 192]], '#12b5a5');
    ell(ctx, 116, 160, 8, 4, '#0b7d72');
    disc(ctx, 116, 148, 7, '#ff7eb0');
    disc(ctx, 106, 154, 5.5, '#ffd34d');
    disc(ctx, 126, 154, 5.5, '#ff9e5e');
  }
  bookRow(ctx, 36, 266, 144, 33, false, -1);
  bookRow(ctx, 36, 340, 144, 44, false, -1);
  bookRow(ctx, 380, 118, 144, 55, false, -1);
  bookRow(ctx, 380, 192, 144, 66, changed.has('gold-book'), 6);
  bookRow(ctx, 380, 266, 144, 77, false, -1);
  bookRow(ctx, 380, 340, 96, 88, false, -1);

  // Arched window with moon and curtains.
  const curtain = changed.has('curtains') ? '#31539e' : '#93394a';
  rbox(ctx, 222, 30, 116, 196, 52, '#2b213f');
  rbox(ctx, 230, 38, 100, 180, 46, '#1d2a52');
  const rnd = seeded(7);
  for (let i = 0; i < 34; i++) {
    disc(ctx, 238 + rnd() * 84, 48 + rnd() * 150, 0.8 + rnd() * 1.4,
      'rgba(255,255,255,0.85)');
  }
  glow(ctx, 296, 84, 40, 'rgba(240,235,210,0.4)');
  disc(ctx, 296, 84, 19, '#f2ead2');
  disc(ctx, 304, 78, 16, '#1d2a52');
  box(ctx, 276, 38, 5, 180, '#4a2c16');
  box(ctx, 230, 128, 100, 5, '#4a2c16');
  poly(ctx, [[222, 30], [252, 30], [240, 150], [226, 226], [222, 226]], curtain);
  poly(ctx, [[338, 30], [308, 30], [320, 150], [334, 226], [338, 226]], curtain);
  box(ctx, 214, 22, 132, 8, '#c9a86a');

  // Wall clock above the window arch... hung on the left shelf top.
  const clockX = 96, clockY = 255;
  disc(ctx, clockX, clockY, 19, '#fdf6ec');
  ring2(ctx, clockX, clockY, 19, '#c9a86a', 4);
  function ring2(c, x, y, r, col, w) {
    c.strokeStyle = col; c.lineWidth = w;
    c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.stroke();
  }
  const hourA = changed.has('clock') ? 2.2 : 5.5;
  const minA = changed.has('clock') ? 0.6 : 3.9;
  line(ctx, [[clockX, clockY],
    [clockX + Math.sin(hourA) * 11, clockY - Math.cos(hourA) * 11]], '#33414f', 3.4);
  line(ctx, [[clockX, clockY],
    [clockX + Math.sin(minA) * 16, clockY - Math.cos(minA) * 16]], '#33414f', 2.4);
  disc(ctx, clockX, clockY, 2.6, '#b04a32');

  // Portrait on the right shelf top: sun or moon over hills.
  line(ctx, [[436, 88], [430, 116]], '#7c4f26', 5);
  line(ctx, [[468, 88], [474, 116]], '#7c4f26', 5);
  rbox(ctx, 424, 44, 56, 44, 3, '#c9a86a');
  rbox(ctx, 429, 49, 46, 34, 2, changed.has('portrait') ? '#2c3a5e' : '#bfe3f2');
  if (changed.has('portrait')) {
    disc(ctx, 462, 60, 7, '#f2ead2');
    disc(ctx, 466, 57, 6, '#2c3a5e');
  } else {
    disc(ctx, 462, 60, 8, '#ffd34d');
  }
  poly(ctx, [[429, 83], [448, 66], [462, 76], [475, 83]], '#3f7d4e');

  // Rolling ladder against the left shelves; a rung can vanish.
  line(ctx, [[168, 348], [196, 96]], '#96683e', 8);
  line(ctx, [[204, 348], [228, 96]], '#96683e', 8);
  for (let i = 0; i < 7; i++) {
    if (i === 3 && changed.has('ladder-rung')) continue;
    const f = i / 6;
    const y = 322 - f * 200;
    line(ctx, [[172 + f * 24, y], [208 + f * 20, y]], '#b98a52', 6);
  }
  disc(ctx, 168, 354, 8, '#33414f');
  disc(ctx, 204, 354, 8, '#33414f');

  // Globe on a stand, right of the window.
  const gx = 452, gy = 300;
  line(ctx, [[gx, gy + 26], [gx, gy + 48]], '#7c4f26', 6);
  ell(ctx, gx, gy + 50, 24, 6, '#5d3a1e');
  disc(ctx, gx, gy, 27, '#4db8e8');
  const land = changed.has('globe') ? '#e8a34d' : '#57b47e';
  ell(ctx, gx - 11, gy - 9, 12, 8, land, 0.5);
  ell(ctx, gx + 12, gy + 6, 10, 13, land, -0.4);
  ell(ctx, gx - 4, gy + 16, 8, 5, land, 0.2);
  ctx.strokeStyle = 'rgba(20,50,80,0.35)'; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.ellipse(gx, gy, 27, 10, 0, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(gx, gy, 11, 27, 0, 0, Math.PI * 2); ctx.stroke();
  curve(ctx, gx - 30, gy + 20, gx - 34, gy - 26, gx - 6, gy - 32, '#c9a86a', 3.4);

  // Fireplace, bottom left, flame lit or out.
  rbox(ctx, 44, 282, 104, 66, 6, '#6d4a52');
  box(ctx, 38, 274, 116, 10, '#7c4f26');
  rbox(ctx, 62, 298, 68, 50, 24, '#2b1a20');
  line(ctx, [[76, 340], [116, 334]], '#5d3a1e', 8);
  line(ctx, [[78, 334], [114, 342]], '#4a2c16', 8);
  if (!changed.has('fireplace')) {
    const flick = Math.sin(t * 9) * 3;
    glow(ctx, 96, 322, 44, 'rgba(255,150,60,0.5)');
    poly(ctx, [[80, 340], [88, 312 + flick], [96, 330], [104, 308 - flick], [112, 340]],
      '#f2852e');
    poly(ctx, [[88, 340], [94, 322], [100, 330], [104, 340]], '#ffd34d');
  } else {
    ell(ctx, 96, 340, 22, 5, '#8d8d96');
  }
  // Candles on the mantel.
  for (const mx of [58, 134]) {
    rbox(ctx, mx - 4, 252, 8, 22, 2, '#fdf6ec');
    glow(ctx, mx, 246, 16, 'rgba(255,190,90,0.55)');
    ell(ctx, mx, 246, 3.4, 6, '#ffb84d');
  }

  // Armchair center-right with a cushion.
  const ax = 318, ay = 330;
  ell(ctx, ax, ay + 34, 52, 9, 'rgba(0,0,0,0.35)');
  rbox(ctx, ax - 40, ay - 58, 80, 78, 18, '#5d4a8a');
  rbox(ctx, ax - 52, ay - 22, 24, 52, 11, '#4a3a70');
  rbox(ctx, ax + 28, ay - 22, 24, 52, 11, '#4a3a70');
  rbox(ctx, ax - 34, ay + 2, 68, 26, 10, '#6d5a9e');
  rbox(ctx, ax - 17, ay - 30, 34, 34, 8,
    changed.has('cushion') ? '#12b5a5' : '#e8a34d');
  box(ctx, ax - 42, ay + 28, 9, 14, '#4a2c16');
  box(ctx, ax + 33, ay + 28, 9, 14, '#4a2c16');

  // Side table with teapot and cup; the cup can vanish.
  const tx2 = 404, ty2 = 352;
  ell(ctx, tx2, ty2, 34, 8, '#7c4f26');
  line(ctx, [[tx2, ty2 + 4], [tx2, ty2 + 34]], '#5d3a1e', 7);
  ell(ctx, tx2, ty2 + 38, 20, 5, '#4a2c16');
  ell(ctx, tx2 - 12, ty2 - 12, 15, 11, '#b04a32');
  disc(ctx, tx2 - 12, ty2 - 22, 3.4, '#ffd34d');
  curve(ctx, tx2 - 26, ty2 - 14, tx2 - 36, ty2 - 18, tx2 - 34, ty2 - 26, '#b04a32', 5);
  if (!changed.has('cup')) {
    poly(ctx, [[tx2 + 12, ty2 - 10], [tx2 + 28, ty2 - 10], [tx2 + 25, ty2 + 1],
      [tx2 + 15, ty2 + 1]], '#fdf6ec');
    curve(ctx, tx2 + 17, ty2 - 16, tx2 + 14, ty2 - 24, tx2 + 18, ty2 - 30,
      'rgba(255,255,255,0.75)', 2.6);
  }

  // Floor lamp, far right; shade can change colour.
  const lx = 522;
  line(ctx, [[lx, 348], [lx, 252]], '#33414f', 6);
  ell(ctx, lx, 352, 20, 6, '#26343a');
  glow(ctx, lx, 238, 54, 'rgba(255,200,110,0.4)');
  poly(ctx, [[lx - 24, 252], [lx - 14, 218], [lx + 14, 218], [lx + 24, 252]],
    changed.has('lamp-shade') ? '#12b5a5' : '#ffb84d');

  // Hanging plant top right corner; pot can change colour.
  line(ctx, [[524, 0], [524, 30]], '#c9a86a', 2.6);
  poly(ctx, [[506, 30], [542, 30], [534, 58], [514, 58]],
    changed.has('plant-pot') ? '#31539e' : '#c0503a');
  for (let i = -2; i <= 2; i++) {
    curve(ctx, 524 + i * 6, 32, 524 + i * 14, 52, 524 + i * 16, 78 + Math.abs(i) * -6,
      '#3f9e6e', 4.4);
    disc(ctx, 524 + i * 16, 78 - Math.abs(i) * 6, 5, '#57b47e');
  }

  // Stack of books by the fireplace; the top one can walk off.
  const stack = [['#31539e', 0], ['#b04a32', 1], ['#3f7d4e', 2]];
  stack.forEach(([col, i]) => {
    if (i === 2 && changed.has('book-stack')) return;
    rbox(ctx, 176 + (i % 2) * 5, 340 - i * 15, 52, 14, 3, col);
    box(ctx, 180 + (i % 2) * 5, 344 - i * 15, 44, 3, 'rgba(253,246,236,0.7)');
  });

  // Library cat asleep on the rug; its patch can vanish.
  const kx = 252, ky = 386;
  ell(ctx, kx, ky, 34, 15, '#8a8f98');
  if (!changed.has('cat-patch')) ell(ctx, kx - 12, ky - 6, 13, 9, '#5d6169');
  disc(ctx, kx + 30, ky - 8, 13, '#8a8f98');
  poly(ctx, [[kx + 21, ky - 16], [kx + 23, ky - 28], [kx + 29, ky - 18]], '#8a8f98');
  poly(ctx, [[kx + 36, ky - 18], [kx + 41, ky - 28], [kx + 42, ky - 15]], '#8a8f98');
  curve(ctx, kx + 24, ky - 8, kx + 28, ky - 6, kx + 32, ky - 8, '#3a3f47', 2);
  curve(ctx, kx - 32, ky + 4, kx - 48, ky - 6, kx - 40, ky - 18, '#8a8f98', 7);

  vignette(ctx, 0.15);
}
