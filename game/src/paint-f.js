// Scenes 11-12: a clockwork toy shop and a balloon festival at dawn.
// The two biggest hunts in the game, seventeen and eighteen
// differences. Both pictures are crowded on purpose: shelves of toys
// and a sky full of balloons give a small lie plenty of honest detail
// to hide behind.
import {
  sky, disc, ell, box, rbox, poly, line, curve, label, glow,
  speckles, seeded, vignette, sparkle, ring, cloud, bird, awning,
} from './kit.js';

function starShape(ctx, x, y, r, color) {
  ctx.save();
  ctx.translate(x, y);
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2 - Math.PI / 2;
    const rr = i % 2 ? r * 0.45 : r;
    const px = Math.cos(a) * rr, py = Math.sin(a) * rr;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
  ctx.restore();
}

function toyShelf(ctx, y) {
  box(ctx, 24, y, 512, 10, '#6b4226');
  box(ctx, 24, y, 512, 3, '#8a5a33');
  for (const x of [52, 196, 340, 484]) {
    poly(ctx, [[x, y + 10], [x + 16, y + 10], [x, y + 28]], '#54331d');
  }
}

// A tin robot on the top shelf; its chest light can change colour.
function tinRobot(ctx, changed, t) {
  const x = 80, y = 190;
  box(ctx, x - 22, y - 8, 16, 8, '#33414f');
  box(ctx, x + 6, y - 8, 16, 8, '#33414f');
  rbox(ctx, x - 26, y - 62, 52, 56, 7, '#8a8f98');
  rbox(ctx, x - 26, y - 62, 52, 12, 6, '#6e747e');
  const light = changed.has('robot-light') ? '#e2452f' : '#2fe8b0';
  glow(ctx, x, y - 30, 20, 'rgba(120,255,210,0.25)');
  disc(ctx, x, y - 30, 9, light);
  ring(ctx, x, y - 30, 9, '#33414f', 2.4);
  disc(ctx, x - 14, y - 44, 4, '#ffd34d');
  disc(ctx, x + 14, y - 44, 4, '#ff7eb0');
  box(ctx, x - 15, y - 18, 30, 5, '#33414f');
  // Arms, one waving on a slow clockwork swing.
  const wave = Math.sin(t * 2.4) * 7;
  line(ctx, [[x - 26, y - 52], [x - 40, y - 30]], '#6e747e', 9);
  disc(ctx, x - 41, y - 27, 7, '#c9ced6');
  line(ctx, [[x + 26, y - 52], [x + 40, y - 72 + wave]], '#6e747e', 9);
  disc(ctx, x + 41, y - 75 + wave, 7, '#c9ced6');
  // Head with antenna and a wind-up key that turns.
  rbox(ctx, x - 20, y - 96, 40, 34, 6, '#a8aeb8');
  disc(ctx, x - 9, y - 82, 5, '#2b213f');
  disc(ctx, x + 9, y - 82, 5, '#2b213f');
  disc(ctx, x - 9, y - 82, 2, '#5ee0c0');
  disc(ctx, x + 9, y - 82, 2, '#5ee0c0');
  box(ctx, x - 9, y - 72, 18, 4, '#33414f');
  line(ctx, [[x, y - 96], [x, y - 110]], '#6e747e', 3.4);
  disc(ctx, x, y - 114, 5.5, '#e2452f');
  ctx.save();
  ctx.translate(x + 27, y - 79);
  ctx.rotate(t * 1.8);
  line(ctx, [[0, 0], [13, 0]], '#c9a86a', 4);
  ring(ctx, 19, -6, 6, '#c9a86a', 3.4);
  ring(ctx, 19, 6, 6, '#c9a86a', 3.4);
  ctx.restore();
}

// Teddy bear with a bow that can be re-dyed.
function teddyBear(ctx, changed) {
  const x = 178, y = 190, fur = '#b98a52', dark = '#8a5f33';
  ell(ctx, x - 22, y - 8, 13, 8, fur);
  ell(ctx, x + 22, y - 8, 13, 8, fur);
  ell(ctx, x, y - 34, 27, 30, fur);
  ell(ctx, x, y - 28, 16, 19, '#e8cfa8');
  line(ctx, [[x - 24, y - 48], [x - 40, y - 26]], fur, 13);
  line(ctx, [[x + 24, y - 48], [x + 40, y - 26]], fur, 13);
  disc(ctx, x - 21, y - 84, 11, fur);
  disc(ctx, x + 21, y - 84, 11, fur);
  disc(ctx, x - 21, y - 84, 5.5, '#e8cfa8');
  disc(ctx, x + 21, y - 84, 5.5, '#e8cfa8');
  disc(ctx, x, y - 72, 24, fur);
  ell(ctx, x, y - 62, 11, 8, '#e8cfa8');
  disc(ctx, x - 9, y - 77, 3, '#2b213f');
  disc(ctx, x + 9, y - 77, 3, '#2b213f');
  ell(ctx, x, y - 66, 4.6, 3.4, dark);
  const bow = changed.has('teddy-bow') ? '#12b5a5' : '#e2452f';
  poly(ctx, [[x, y - 50], [x - 15, y - 58], [x - 15, y - 42]], bow);
  poly(ctx, [[x, y - 50], [x + 15, y - 58], [x + 15, y - 42]], bow);
  disc(ctx, x, y - 50, 4.4, bow);
}

// Cuckoo clock; the bird can stay home.
function cuckooClock(ctx, changed, t) {
  const x = 282, y = 190;
  poly(ctx, [[x - 42, y - 92], [x + 42, y - 92], [x, y - 128]], '#54331d');
  poly(ctx, [[x - 34, y - 92], [x + 34, y - 92], [x, y - 119]], '#7c4f26');
  rbox(ctx, x - 34, y - 92, 68, 74, 6, '#8a5a33');
  rbox(ctx, x - 27, y - 86, 54, 62, 5, '#a06a38');
  // The little door at the top, bird out or shut.
  rbox(ctx, x - 11, y - 86, 22, 24, 10, '#54331d');
  if (!changed.has('cuckoo-bird')) {
    const bob = Math.sin(t * 3.2) * 2;
    ell(ctx, x, y - 72 + bob, 8, 6.5, '#4db8e8');
    disc(ctx, x + 7, y - 77 + bob, 4.6, '#4db8e8');
    poly(ctx, [[x + 11, y - 77 + bob], [x + 17, y - 75 + bob],
      [x + 11, y - 73 + bob]], '#f2852e');
    disc(ctx, x + 8, y - 78 + bob, 1.4, '#2b213f');
    poly(ctx, [[x - 7, y - 74 + bob], [x - 15, y - 80 + bob],
      [x - 12, y - 68 + bob]], '#2f7fb8');
  } else {
    rbox(ctx, x - 9, y - 84, 18, 20, 8, '#c98a5e');
    disc(ctx, x + 5, y - 74, 2.2, '#54331d');
  }
  // Face and hands.
  disc(ctx, x, y - 38, 21, '#fdf3d8');
  ring(ctx, x, y - 38, 21, '#54331d', 3.4);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    disc(ctx, x + Math.cos(a) * 16.5, y - 38 + Math.sin(a) * 16.5, 1.7, '#54331d');
  }
  line(ctx, [[x, y - 38], [x + 8, y - 48]], '#2b213f', 3.4);
  line(ctx, [[x, y - 38], [x - 12, y - 32]], '#2b213f', 3);
  disc(ctx, x, y - 38, 3, '#e2452f');
  // Pendulum and pine-cone weights, swinging on both panels alike.
  const swing = Math.sin(t * 2.6) * 12;
  line(ctx, [[x, y - 18], [x + swing, y + 16]], '#c9a86a', 3);
  disc(ctx, x + swing, y + 20, 8, '#ffd34d');
  for (const dx of [-24, 24]) {
    line(ctx, [[x + dx, y - 18], [x + dx, y + 8]], '#54331d', 2.2);
    ell(ctx, x + dx, y + 17, 6, 10, '#7c4f26');
  }
}

// Doll in a dress that can be swapped.
function toyDoll(ctx, changed) {
  const x = 388, y = 190;
  const dress = changed.has('doll-dress') ? '#4db8e8' : '#ff7eb0';
  const trim = changed.has('doll-dress') ? '#2f7fb8' : '#d14d7e';
  poly(ctx, [[x - 13, y - 66], [x + 13, y - 66], [x + 30, y - 4],
    [x - 30, y - 4]], dress);
  poly(ctx, [[x - 30, y - 4], [x + 30, y - 4], [x + 26, y - 16],
    [x - 26, y - 16]], trim);
  for (const [dx, dy] of [[-14, -30], [8, -40], [16, -20], [-4, -18]]) {
    disc(ctx, x + dx, y + dy, 3.4, '#fdf3d8');
  }
  line(ctx, [[x - 12, y - 60], [x - 30, y - 38]], '#f2c9a8', 8);
  line(ctx, [[x + 12, y - 60], [x + 30, y - 38]], '#f2c9a8', 8);
  rbox(ctx, x - 13, y - 74, 26, 12, 5, trim);
  disc(ctx, x, y - 88, 16, '#f2c9a8');
  // Hair in two bunches with ribbons.
  ell(ctx, x, y - 98, 17, 11, '#5d3a1e');
  disc(ctx, x - 19, y - 84, 9, '#5d3a1e');
  disc(ctx, x + 19, y - 84, 9, '#5d3a1e');
  disc(ctx, x - 19, y - 94, 4.4, '#ffd34d');
  disc(ctx, x + 19, y - 94, 4.4, '#ffd34d');
  disc(ctx, x - 6, y - 89, 2.2, '#2b213f');
  disc(ctx, x + 6, y - 89, 2.2, '#2b213f');
  curve(ctx, x - 5, y - 80, x, y - 76, x + 5, y - 80, '#d14d7e', 2.4);
  disc(ctx, x - 11, y - 82, 3.6, 'rgba(255,126,176,0.55)');
  disc(ctx, x + 11, y - 82, 3.6, 'rgba(255,126,176,0.55)');
  ell(ctx, x - 12, y - 2, 8, 4, '#2b213f');
  ell(ctx, x + 12, y - 2, 8, 4, '#2b213f');
}

// Drum with a stripe that can change colour, sticks crossed on top.
function toyDrum(ctx, changed) {
  const x = 488, y = 190;
  const stripe = changed.has('drum-stripe') ? '#12b5a5' : '#e2452f';
  ell(ctx, x, y - 6, 34, 9, '#93394a');
  box(ctx, x - 34, y - 52, 68, 46, '#c94f6d');
  box(ctx, x - 34, y - 40, 68, 13, stripe);
  for (let i = 0; i < 6; i++) {
    const px = x - 28 + i * 11.2;
    line(ctx, [[px, y - 50], [px + 5.6, y - 14]], '#fdf3d8', 2.2);
    line(ctx, [[px + 5.6, y - 14], [px + 11.2, y - 50]], '#fdf3d8', 2.2);
  }
  ell(ctx, x, y - 52, 34, 10, '#fdf3d8');
  ring(ctx, x, y - 52, 30, '#c9a86a', 2);
  line(ctx, [[x - 30, y - 76], [x - 4, y - 56]], '#c98a5e', 5);
  line(ctx, [[x + 30, y - 76], [x + 4, y - 56]], '#c98a5e', 5);
  disc(ctx, x - 32, y - 78, 6, '#e8cfa8');
  disc(ctx, x + 32, y - 78, 6, '#e8cfa8');
}

// Toy train on the middle shelf; the engine can be repainted.
function toyTrain(ctx, changed, t) {
  const y = 282;
  // Track.
  box(ctx, 30, y - 4, 180, 4, '#54331d');
  for (let i = 0; i < 9; i++) box(ctx, 36 + i * 20, y - 2, 10, 4, '#7c4f26');
  const engine = changed.has('train-color') ? '#9b5de5' : '#2e9e5b';
  const engineDark = changed.has('train-color') ? '#6d3bb8' : '#1f7040';
  // Tender and one carriage behind the engine.
  rbox(ctx, 36, y - 34, 44, 26, 4, '#e2452f');
  ell(ctx, 58, y - 36, 19, 8, '#2b213f');
  rbox(ctx, 88, y - 40, 52, 32, 4, '#f2852e');
  rbox(ctx, 96, y - 34, 15, 14, 3, '#bfe3f2');
  rbox(ctx, 117, y - 34, 15, 14, 3, '#bfe3f2');
  box(ctx, 84, y - 46, 60, 7, '#93394a');
  // Engine: boiler, cab, chimney with drifting puffs.
  rbox(ctx, 146, y - 38, 52, 24, 9, engine);
  rbox(ctx, 138, y - 58, 30, 44, 4, engineDark);
  rbox(ctx, 144, y - 52, 17, 16, 3, '#bfe3f2');
  box(ctx, 182, y - 56, 11, 20, '#33414f');
  box(ctx, 179, y - 60, 17, 6, '#33414f');
  disc(ctx, 198, y - 26, 7, '#ffd34d');
  glow(ctx, 198, y - 26, 16, 'rgba(255,210,90,0.4)');
  poly(ctx, [[196, y - 14], [212, y - 4], [196, y - 4]], '#93394a');
  for (let i = 0; i < 3; i++) {
    const f = ((t * 0.55 + i / 3) % 1);
    ctx.globalAlpha = 0.75 * (1 - f);
    disc(ctx, 187 + f * 16, y - 66 - f * 26, 5 + f * 7, '#e8ecf5');
  }
  ctx.globalAlpha = 1;
  for (const wx of [48, 70, 100, 128, 152, 186]) {
    disc(ctx, wx, y - 7, 7.5, '#2b213f');
    disc(ctx, wx, y - 7, 3, '#c9a86a');
  }
}

// Jack-in-the-box; his hat can change colour.
function jackInBox(ctx, changed, t) {
  const x = 238, y = 282;
  const bob = Math.sin(t * 3.6) * 3;
  // Spring.
  const pts = [];
  for (let i = 0; i <= 16; i++) {
    pts.push([x + Math.sin(i * 1.9) * 9, y - 44 - i * 1.7 + bob * (i / 16)]);
  }
  line(ctx, pts, '#8a8f98', 3);
  // Head, ruff collar, hat.
  disc(ctx, x, y - 84 + bob, 15, '#f2c9a8');
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    disc(ctx, x + Math.cos(a) * 14, y - 68 + bob + Math.sin(a) * 4, 5,
      i % 2 ? '#ffd34d' : '#ff7eb0');
  }
  disc(ctx, x - 5.5, y - 86 + bob, 2.2, '#2b213f');
  disc(ctx, x + 5.5, y - 86 + bob, 2.2, '#2b213f');
  disc(ctx, x, y - 81 + bob, 3.4, '#e2452f');
  curve(ctx, x - 6, y - 76 + bob, x, y - 71 + bob, x + 6, y - 76 + bob,
    '#93394a', 2.6);
  const hat = changed.has('jack-hat') ? '#12b5a5' : '#9b5de5';
  poly(ctx, [[x - 13, y - 95 + bob], [x + 13, y - 95 + bob],
    [x + 3, y - 122 + bob]], hat);
  disc(ctx, x + 3, y - 124 + bob, 5, '#ffd34d');
  starShape(ctx, x - 2, y - 106 + bob, 5, '#fdf3d8');
  // The box itself, crank on the side.
  rbox(ctx, x - 30, y - 46, 60, 46, 5, '#2f7fb8');
  rbox(ctx, x - 30, y - 46, 60, 11, 5, '#ffd34d');
  starShape(ctx, x, y - 20, 11, '#fdf3d8');
  disc(ctx, x - 19, y - 20, 4, '#ff7eb0');
  disc(ctx, x + 19, y - 20, 4, '#5ee0c0');
  line(ctx, [[x + 30, y - 24], [x + 42, y - 24]], '#c9a86a', 4);
  line(ctx, [[x + 42, y - 24], [x + 42, y - 12]], '#c9a86a', 4);
  disc(ctx, x + 42, y - 10, 4.6, '#e2452f');
}

// Spinning top, still turning; its paint can change.
function spinningTop(ctx, changed, t) {
  const x = 332, y = 282;
  ell(ctx, x, y - 2, 30, 6, 'rgba(0,0,0,0.22)');
  const body = changed.has('top-color') ? '#12b5a5' : '#e2452f';
  const band = changed.has('top-color') ? '#0b7a6e' : '#93394a';
  poly(ctx, [[x - 27, y - 34], [x + 27, y - 34], [x, y - 3]], body);
  poly(ctx, [[x - 20, y - 26], [x + 20, y - 26], [x + 13, y - 17],
    [x - 13, y - 17]], band);
  ell(ctx, x, y - 34, 27, 8, '#ffd34d');
  ell(ctx, x, y - 36, 20, 5.5, body);
  box(ctx, x - 3.4, y - 52, 6.8, 16, '#7c4f26');
  disc(ctx, x, y - 55, 6.4, '#c98a5e');
  // Motion arcs, same on both panels.
  for (const s of [-1, 1]) {
    const a0 = t * 5 + (s > 0 ? 0 : Math.PI);
    ctx.strokeStyle = 'rgba(253,243,216,0.5)';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.ellipse(x, y - 30, 36, 9, 0, a0, a0 + 1.5);
    ctx.stroke();
  }
  disc(ctx, x, y - 3, 3, '#33414f');
}

// Toy castle with a flag that can change colour.
function toyCastle(ctx, changed, t) {
  const x = 448, y = 282;
  for (const dx of [-52, 52]) {
    rbox(ctx, x + dx - 17, y - 78, 34, 78, 4, '#8a8f98');
    for (let i = 0; i < 3; i++) box(ctx, x + dx - 17 + i * 12, y - 88, 8, 11, '#8a8f98');
    rbox(ctx, x + dx - 6, y - 64, 12, 18, 6, '#2b213f');
    glow(ctx, x + dx, y - 55, 13, 'rgba(255,190,90,0.35)');
    disc(ctx, x + dx, y - 55, 3.4, '#ffd34d');
  }
  rbox(ctx, x - 40, y - 58, 80, 58, 4, '#a8aeb8');
  for (let i = 0; i < 6; i++) box(ctx, x - 40 + i * 13.6, y - 68, 8.6, 11, '#a8aeb8');
  // Brick lines.
  ctx.strokeStyle = 'rgba(51,65,79,0.35)';
  ctx.lineWidth = 1.6;
  for (const yy of [y - 42, y - 28, y - 14]) {
    ctx.beginPath(); ctx.moveTo(x - 40, yy); ctx.lineTo(x + 40, yy); ctx.stroke();
  }
  // Gate, shut, with a portcullis hint.
  rbox(ctx, x - 15, y - 38, 30, 38, 14, '#54331d');
  for (const dx of [-8, 0, 8]) line(ctx, [[x + dx, y - 34], [x + dx, y - 2]],
    'rgba(201,168,106,0.7)', 2.2);
  // Centre turret and flag.
  rbox(ctx, x - 14, y - 96, 28, 34, 4, '#8a8f98');
  poly(ctx, [[x - 19, y - 96], [x + 19, y - 96], [x, y - 120]], '#93394a');
  line(ctx, [[x, y - 120], [x, y - 142]], '#54331d', 3.4);
  const flag = changed.has('castle-flag') ? '#12b5a5' : '#e2452f';
  const wave = Math.sin(t * 3.8) * 3;
  poly(ctx, [[x, y - 142], [x - 30, y - 135 + wave], [x, y - 127]], flag);
  disc(ctx, x, y - 144, 4, '#ffd34d');
}

// Rocking horse on the floor; its mane can change colour.
function rockingHorse(ctx, changed, t) {
  const x = 92, y = 404;
  ctx.save();
  ctx.translate(x, y - 6);
  ctx.rotate(Math.sin(t * 1.9) * 0.045);
  ctx.translate(-x, -(y - 6));
  curve(ctx, x - 52, y - 16, x, y + 4, x + 52, y - 16, '#7c4f26', 7);
  line(ctx, [[x - 30, y - 14], [x - 18, y - 40]], '#8a5a33', 7);
  line(ctx, [[x + 30, y - 14], [x + 18, y - 40]], '#8a5a33', 7);
  ell(ctx, x, y - 52, 40, 19, '#fdf3d8');
  ell(ctx, x - 6, y - 50, 15, 12, '#e8cfa8');
  // Neck and head.
  poly(ctx, [[x + 26, y - 62], [x + 48, y - 92], [x + 62, y - 84],
    [x + 40, y - 46]], '#fdf3d8');
  ell(ctx, x + 58, y - 86, 15, 9, '#fdf3d8', 0.5);
  poly(ctx, [[x + 44, y - 98], [x + 50, y - 110], [x + 54, y - 96]], '#e8cfa8');
  disc(ctx, x + 52, y - 90, 2.6, '#2b213f');
  disc(ctx, x + 68, y - 80, 2.2, '#93394a');
  const mane = changed.has('horse-mane') ? '#12b5a5' : '#e2452f';
  for (let i = 0; i < 5; i++) {
    const mx = x + 44 - i * 6, my = y - 96 + i * 9;
    poly(ctx, [[mx, my], [mx - 13, my + 8], [mx + 2, my + 14]], mane);
  }
  curve(ctx, x - 38, y - 58, x - 56, y - 44, x - 50, y - 22, mane, 8);
  // Saddle and bridle.
  rbox(ctx, x - 16, y - 72, 34, 15, 6, '#93394a');
  box(ctx, x - 16, y - 60, 34, 5, '#ffd34d');
  line(ctx, [[x + 40, y - 70], [x + 58, y - 82]], '#93394a', 4);
  disc(ctx, x + 47, y - 77, 3.6, '#ffd34d');
  line(ctx, [[x - 28, y - 40], [x - 38, y - 18]], '#fdf3d8', 9);
  line(ctx, [[x + 28, y - 40], [x + 38, y - 18]], '#fdf3d8', 9);
  ctx.restore();
}

// Alphabet blocks; the top block can change its letter.
function alphabetBlocks(ctx, changed) {
  const blocks = [
    [186, 376, '#4db8e8', 'T'], [216, 376, '#57b47e', 'O'],
    [201, 346, '#f2852e', 'Y'], [246, 376, '#ff7eb0', 'S'],
  ];
  blocks.forEach(([x, y, col, ch], i) => {
    const letter = i === 2 && changed.has('blocks-letter') ? 'X' : ch;
    const paint = i === 2 && changed.has('blocks-letter') ? '#9b5de5' : col;
    rbox(ctx, x - 15, y - 15, 30, 30, 4, paint);
    rbox(ctx, x - 11, y - 11, 22, 22, 3, 'rgba(253,243,216,0.92)');
    label(ctx, letter, x, y + 1, 19, paint);
  });
  // One block tipped over beside the stack.
  ctx.save();
  ctx.translate(272, 392);
  ctx.rotate(0.5);
  rbox(ctx, -13, -13, 26, 26, 4, '#ffd34d');
  label(ctx, '!', 0, 1, 17, '#93394a');
  ctx.restore();
}

// Striped ball; one stripe can change colour.
function toyBall(ctx, changed) {
  const x = 318, y = 376, r = 27;
  ell(ctx, x, y + r - 2, r + 4, 6, 'rgba(0,0,0,0.22)');
  disc(ctx, x, y, r, '#fdf3d8');
  const stripe = changed.has('ball-stripe') ? '#12b5a5' : '#e2452f';
  ctx.save();
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.clip();
  box(ctx, x - r, y - 9, r * 2, 18, stripe);
  box(ctx, x - 9, y - r, 18, r * 2, '#4db8e8');
  disc(ctx, x, y, 10, '#ffd34d');
  ctx.restore();
  ring(ctx, x, y, r, 'rgba(51,65,79,0.35)', 2.4);
  ell(ctx, x - 11, y - 14, 8, 5, 'rgba(255,255,255,0.75)', -0.6);
}

// Wind-up car; its paint can change.
function toyCar(ctx, changed, t) {
  const x = 428, y = 396;
  const body = changed.has('car-color') ? '#ff7eb0' : '#ffd34d';
  const dark = changed.has('car-color') ? '#d14d7e' : '#d9a62e';
  ell(ctx, x, y + 4, 52, 7, 'rgba(0,0,0,0.22)');
  rbox(ctx, x - 48, y - 30, 96, 26, 11, body);
  rbox(ctx, x - 26, y - 52, 52, 26, 10, body);
  rbox(ctx, x - 20, y - 48, 17, 17, 4, '#bfe3f2');
  rbox(ctx, x + 3, y - 48, 17, 17, 4, '#bfe3f2');
  box(ctx, x - 48, y - 16, 96, 6, dark);
  disc(ctx, x + 44, y - 22, 6, '#fdf3d8');
  disc(ctx, x - 44, y - 22, 5, '#e2452f');
  for (const wx of [x - 30, x + 30]) {
    disc(ctx, wx, y - 4, 13, '#2b213f');
    disc(ctx, wx, y - 4, 6, '#c9ced6');
    disc(ctx, wx, y - 4, 2.4, '#33414f');
  }
  // Wind-up key turning behind the car.
  ctx.save();
  ctx.translate(x - 54, y - 38);
  ctx.rotate(t * 2.6);
  line(ctx, [[0, 0], [-12, 0]], '#c9a86a', 4.4);
  ring(ctx, -18, -7, 7, '#c9a86a', 3.6);
  ring(ctx, -18, 7, 7, '#c9a86a', 3.6);
  ctx.restore();
  label(ctx, '7', x + 8, y - 20, 17, '#93394a');
}

// Xylophone; one bar can change colour.
function xylophone(ctx, changed) {
  const x = 508, y = 392;
  poly(ctx, [[x - 40, y], [x + 40, y], [x + 30, y - 34], [x - 30, y - 34]],
    '#7c4f26');
  const cols = ['#e2452f', '#f2852e', '#ffd34d', '#57b47e', '#4db8e8', '#9b5de5'];
  cols.forEach((col, i) => {
    const paint = i === 2 && changed.has('xylophone-bar') ? '#12b5a5' : col;
    const bx = x - 33 + i * 11;
    rbox(ctx, bx, y - 40 + i * 1.6, 9.4, 34 - i * 3.2, 3, paint);
    disc(ctx, bx + 4.7, y - 34 + i * 1.6, 1.8, 'rgba(43,33,63,0.6)');
  });
  line(ctx, [[x - 34, y - 58], [x - 12, y - 38]], '#c98a5e', 4.4);
  disc(ctx, x - 36, y - 60, 6, '#e2452f');
  line(ctx, [[x + 30, y - 62], [x + 14, y - 40]], '#c98a5e', 4.4);
  disc(ctx, x + 32, y - 64, 6, '#4db8e8');
}

export function paintToyShop(ctx, changed, t) {
  sky(ctx, [[0, '#173f4d'], [0.55, '#1d5064'], [1, '#123240']]);
  // Wall panels and a warm window glow behind the shelves.
  for (let i = 0; i < 7; i++) {
    box(ctx, 18 + i * 78, 12, 62, 320, 'rgba(255,255,255,0.045)');
  }
  glow(ctx, 280, 170, 300, 'rgba(255,190,90,0.20)');
  speckles(ctx, 811, 70, 8, 8, 552, 330,
    ['rgba(255,211,77,0.5)', 'rgba(94,224,192,0.45)', 'rgba(255,126,176,0.4)'], 1.6);
  // Shop sign across the top; its gold star can vanish.
  rbox(ctx, 188, 14, 184, 46, 12, '#93394a');
  rbox(ctx, 196, 21, 168, 32, 9, '#fdf3d8');
  label(ctx, 'TOY   SHOP', 280, 38, 27, '#93394a');
  if (!changed.has('sign-star')) {
    glow(ctx, 280, 38, 30, 'rgba(255,211,77,0.55)');
    starShape(ctx, 280, 38, 13, '#ffd34d');
    ring(ctx, 280, 38, 13, '#d9a62e', 1.6);
  }
  for (const x of [206, 354]) disc(ctx, x, 37, 4, '#ffd34d');
  // Hanging plane, top left, swaying; its paint can change.
  const sway = Math.sin(t * 1.4) * 4;
  line(ctx, [[92, 0], [92 + sway, 52]], 'rgba(253,243,216,0.6)', 2);
  ctx.save();
  ctx.translate(92 + sway, 72);
  ctx.rotate(Math.sin(t * 1.4 + 0.6) * 0.06);
  const plane = changed.has('plane-color') ? '#4db8e8' : '#e2452f';
  ell(ctx, 0, 0, 38, 11, plane);
  poly(ctx, [[-6, -4], [10, -4], [20, -26], [4, -26]], '#ffd34d');
  poly(ctx, [[-34, -2], [-48, -18], [-38, 2]], '#ffd34d');
  poly(ctx, [[-6, 6], [12, 6], [20, 22], [4, 22]], '#f2852e');
  for (const dx of [-16, -2, 12]) disc(ctx, dx, -2, 4.4, '#bfe3f2');
  ell(ctx, 34, 0, 9, 8, '#93394a');
  line(ctx, [[44, -16], [44, 16]], 'rgba(253,243,216,0.85)', 4);
  disc(ctx, 44, 0, 4, '#33414f');
  ctx.restore();
  // Hanging rocket, top right; its window can go dark.
  const sway2 = Math.sin(t * 1.4 + 2.2) * 4;
  line(ctx, [[470, 0], [470 + sway2, 30]], 'rgba(253,243,216,0.6)', 2);
  ctx.save();
  ctx.translate(470 + sway2, 74);
  ctx.rotate(0.32 + Math.sin(t * 1.4 + 2.8) * 0.05);
  poly(ctx, [[0, -46], [17, -14], [-17, -14]], '#e2452f');
  rbox(ctx, -17, -16, 34, 52, 14, '#e8ecf5');
  box(ctx, -17, 22, 34, 9, '#e2452f');
  poly(ctx, [[-17, 14], [-32, 42], [-15, 38]], '#f2852e');
  poly(ctx, [[17, 14], [32, 42], [15, 38]], '#f2852e');
  const win = changed.has('rocket-window') ? '#33414f' : '#5ee0c0';
  disc(ctx, 0, 2, 10.5, win);
  ring(ctx, 0, 2, 10.5, '#93394a', 3.4);
  if (!changed.has('rocket-window')) {
    ell(ctx, -3.4, -2, 4, 2.6, 'rgba(255,255,255,0.8)', -0.6);
  }
  starShape(ctx, 0, 32, 6, '#ffd34d');
  ctx.restore();
  // Bunting under the sign.
  const buntCols = ['#e2452f', '#ffd34d', '#12b5a5', '#ff7eb0', '#4db8e8'];
  for (const [x0, x1] of [[16, 188], [372, 544]]) {
    const pts = [];
    for (let i = 0; i <= 20; i++) {
      const f = i / 20;
      pts.push([x0 + (x1 - x0) * f, 66 + Math.sin(f * Math.PI) * 16]);
    }
    line(ctx, pts, 'rgba(253,243,216,0.55)', 2);
    for (let i = 1; i < 10; i++) {
      const f = i / 10;
      const bx = x0 + (x1 - x0) * f, by = 66 + Math.sin(f * Math.PI) * 16;
      poly(ctx, [[bx - 8, by], [bx + 8, by], [bx, by + 17]], buntCols[i % 5]);
    }
  }
  // Shelves with the toys, plus small honest clutter between them.
  toyShelf(ctx, 190);
  tinRobot(ctx, changed, t);
  teddyBear(ctx, changed);
  cuckooClock(ctx, changed, t);
  toyDoll(ctx, changed);
  toyDrum(ctx, changed);
  for (const [x, col] of [[132, '#57b47e'], [140, '#ffd34d'], [148, '#e2452f']]) {
    rbox(ctx, x, 158, 7, 32, 2, col);
  }
  disc(ctx, 338, 176, 13, '#9b5de5');
  curve(ctx, 326, 168, 338, 158, 350, 168, '#fdf3d8', 3);
  toyShelf(ctx, 282);
  toyTrain(ctx, changed, t);
  jackInBox(ctx, changed, t);
  spinningTop(ctx, changed, t);
  toyCastle(ctx, changed, t);
  // Abacus between the top and the castle.
  rbox(ctx, 366, 238, 34, 44, 4, '#7c4f26');
  for (let r2 = 0; r2 < 4; r2++) {
    line(ctx, [[369, 246 + r2 * 10], [397, 246 + r2 * 10]], '#c9a86a', 2);
    for (let b = 0; b < 4; b++) {
      disc(ctx, 374 + b * 7 + (r2 % 2) * 3, 246 + r2 * 10, 3.2,
        buntCols[(r2 + b) % 5]);
    }
  }
  // Floor, rug, and the floor toys.
  box(ctx, 0, 330, 560, 90, '#5d3a1e');
  for (let i = 0; i < 6; i++) box(ctx, 0, 336 + i * 15, 560, 2.4, 'rgba(0,0,0,0.28)');
  for (let i = 0; i < 9; i++) box(ctx, 30 + i * 64, 330, 2.4, 90, 'rgba(0,0,0,0.18)');
  ell(ctx, 292, 392, 218, 30, '#93394a');
  ell(ctx, 292, 392, 192, 24, '#b84a6e');
  ell(ctx, 292, 392, 150, 17, '#93394a');
  rockingHorse(ctx, changed, t);
  alphabetBlocks(ctx, changed);
  toyBall(ctx, changed);
  toyCar(ctx, changed, t);
  xylophone(ctx, changed);
  // String lights along the shelf edges, twinkling alike on both panels.
  for (const shelfY of [206, 298]) {
    for (let i = 0; i < 18; i++) {
      const x = 34 + i * 29;
      const on = 0.4 + 0.6 * (0.5 + 0.5 * Math.sin(t * 4 + i * 1.8 + shelfY));
      ctx.globalAlpha = on;
      disc(ctx, x, shelfY, 3.2, buntCols[i % 5]);
    }
  }
  ctx.globalAlpha = 1;
  vignette(ctx, 0.2);
}

// One hot-air balloon: striped envelope, ropes, basket. The caller
// picks which stripe, emblem or flag the twin can change.
function hotAirBalloon(ctx, x, y, r, stripes, opts = {}) {
  const bob = Math.sin(opts.t * 0.9 + (opts.phase || 0)) * 3;
  const cy = y + bob;
  // Ropes first, behind the envelope's lower curve.
  const basketY = cy + r * 1.32;
  for (const s of [-1, 1]) {
    line(ctx, [[x + s * r * 0.52, cy + r * 0.78], [x + s * r * 0.3, basketY]],
      'rgba(84,51,29,0.85)', Math.max(2, r * 0.035));
    line(ctx, [[x + s * r * 0.2, cy + r * 0.95], [x + s * r * 0.3, basketY]],
      'rgba(84,51,29,0.7)', Math.max(1.6, r * 0.028));
  }
  // Envelope: vertical gores clipped to the balloon silhouette.
  ctx.save();
  ctx.beginPath();
  ctx.ellipse(x, cy, r * 0.86, r, 0, 0, Math.PI * 2);
  ctx.clip();
  const goreW = (r * 1.72) / stripes.length;
  stripes.forEach((col, i) => {
    box(ctx, x - r * 0.86 + i * goreW, cy - r, goreW + 1, r * 2, col);
  });
  // Shading: lit on the left, falling off to the right.
  const shade = ctx.createLinearGradient(x - r, cy, x + r, cy);
  shade.addColorStop(0, 'rgba(255,255,255,0.28)');
  shade.addColorStop(0.45, 'rgba(255,255,255,0)');
  shade.addColorStop(1, 'rgba(20,10,40,0.30)');
  ctx.fillStyle = shade;
  ctx.fillRect(x - r, cy - r, r * 2, r * 2);
  // Horizontal seams.
  ctx.strokeStyle = 'rgba(43,33,63,0.18)';
  ctx.lineWidth = 2;
  for (const f of [-0.55, -0.18, 0.2, 0.58]) {
    ctx.beginPath();
    ctx.ellipse(x, cy + f * r, r * 0.86 * Math.sqrt(1 - f * f), r * 0.16,
      0, 0, Math.PI);
    ctx.stroke();
  }
  ctx.restore();
  ring(ctx, x, cy, r * 0.86, 'rgba(43,33,63,0.25)', 2);
  // Mouth and burner flame.
  poly(ctx, [[x - r * 0.3, cy + r * 0.9], [x + r * 0.3, cy + r * 0.9],
    [x + r * 0.2, cy + r * 1.08], [x - r * 0.2, cy + r * 1.08]], '#54331d');
  if (opts.flame) {
    const flick = 0.8 + 0.25 * Math.sin(opts.t * 11 + (opts.phase || 0));
    glow(ctx, x, cy + r * 1.14, r * 0.34, 'rgba(255,170,60,0.5)');
    ell(ctx, x, cy + r * 1.13, r * 0.09, r * 0.16 * flick, '#f2852e');
    ell(ctx, x, cy + r * 1.15, r * 0.05, r * 0.1 * flick, '#ffd34d');
  }
  // Basket with weave lines and sandbags.
  const bw = r * 0.62, bh = r * 0.44;
  poly(ctx, [[x - bw / 2, basketY], [x + bw / 2, basketY],
    [x + bw / 2 - 4, basketY + bh], [x - bw / 2 + 4, basketY + bh]], '#a06a38');
  box(ctx, x - bw / 2 - 2, basketY - 4, bw + 4, 7, '#7c4f26');
  for (let i = 1; i < 4; i++) {
    line(ctx, [[x - bw / 2 + 2, basketY + (bh / 4) * i],
      [x + bw / 2 - 2, basketY + (bh / 4) * i]], 'rgba(84,51,29,0.55)', 2);
  }
  for (const s of [-1, 1]) {
    ell(ctx, x + s * (bw / 2 + 3), basketY + bh * 0.45, r * 0.09, r * 0.14, '#c9a86a');
  }
  return { cy, basketY, bh };
}

export function paintBalloonFestival(ctx, changed, t) {
  sky(ctx, [[0, '#2a4d8f'], [0.34, '#7a6bb8'], [0.58, '#e87a8a'],
    [0.78, '#ffb84d'], [1, '#ffd98a']]);
  // Low sun behind the main balloon, clouds drifting alike.
  glow(ctx, 292, 236, 150, 'rgba(255,200,100,0.55)');
  disc(ctx, 292, 236, 40, '#ffe9b0');
  cloud(ctx, 96, 44, 0.9, 'rgba(255,235,220,0.85)');
  cloud(ctx, 452, 36, 0.75, 'rgba(255,235,220,0.8)');
  cloud(ctx, 300, 96, 0.55, 'rgba(255,220,205,0.65)');
  cloud(ctx, 60, 150, 0.6, 'rgba(255,220,205,0.55)');
  cloud(ctx, 520, 130, 0.55, 'rgba(255,220,205,0.55)');
  // A little plane towing a banner, top right; it can be gone.
  if (!changed.has('plane-gone')) {
    const px = 492, py = 42 + Math.sin(t * 1.6) * 2.4;
    ell(ctx, px, py, 21, 6.5, '#e2452f');
    poly(ctx, [[px - 4, py - 3], [px + 6, py - 3], [px + 12, py - 17],
      [px + 2, py - 17]], '#ffd34d');
    poly(ctx, [[px - 19, py - 2], [px - 28, py - 12], [px - 24, py + 1]], '#ffd34d');
    disc(ctx, px + 19, py, 4.6, '#93394a');
    line(ctx, [[px + 24, py - 9], [px + 24, py + 9]], 'rgba(253,243,216,0.9)', 3);
    line(ctx, [[px - 26, py + 2], [px - 44, py + 6]], 'rgba(43,33,63,0.7)', 1.8);
    rbox(ctx, px - 96, py - 4, 52, 17, 3, '#fdf3d8');
    label(ctx, 'GO!', px - 70, py + 5, 14, '#e2452f');
  }
  // Bird flock crossing the dawn; one bird can slip away.
  const flock = [[306, 44], [330, 52], [354, 42], [318, 64], [344, 66]];
  flock.forEach(([bx, by], i) => {
    if (i === 1 && changed.has('bird-gone')) return;
    bird(ctx, bx + Math.sin(t * 1.2 + i) * 2, by, 0.85, '#2b213f');
  });
  // Distant hills and the village rooftops along the horizon.
  poly(ctx, [[0, 300], [90, 258], [190, 292], [300, 262], [410, 296],
    [500, 268], [560, 292], [560, 420], [0, 420]], '#5a4a7a');
  poly(ctx, [[0, 326], [120, 296], [260, 322], [390, 300], [560, 326],
    [560, 420], [0, 420]], '#3d6b4f');
  const houses = [
    [36, 318, '#e8cfa8', '#93394a'], [104, 326, '#fdf3d8', '#b84a6e'],
    [238, 322, '#e8cfa8', '#7a4a8a'], [356, 324, '#fdf3d8', '#93394a'],
    [420, 318, '#e8cfa8', '#2f7fb8'],
  ];
  for (const [hx, hy, wall, roof] of houses) {
    box(ctx, hx - 17, hy - 20, 34, 22, wall);
    poly(ctx, [[hx - 21, hy - 20], [hx + 21, hy - 20], [hx, hy - 36]], roof);
    glow(ctx, hx, hy - 9, 11, 'rgba(255,190,90,0.4)');
    rbox(ctx, hx - 5, hy - 15, 10, 12, 2, '#ffd34d');
  }
  // Clock tower in the village; its hands can tell another time.
  box(ctx, 288, 282, 25, 52, '#c98a5e');
  poly(ctx, [[284, 282], [317, 282], [300, 256]], '#93394a');
  disc(ctx, 300, 300, 11, '#fdf3d8');
  ring(ctx, 300, 300, 11, '#54331d', 2.6);
  if (changed.has('clock-hands')) {
    line(ctx, [[300, 300], [300, 292]], '#2b213f', 2.6);
    line(ctx, [[300, 300], [307, 303]], '#2b213f', 2.4);
  } else {
    line(ctx, [[300, 300], [294, 294]], '#2b213f', 2.6);
    line(ctx, [[300, 300], [306, 296]], '#2b213f', 2.4);
  }
  disc(ctx, 300, 300, 2, '#e2452f');
  rbox(ctx, 295, 318, 10, 16, 4, '#54331d');
  // Windmill on the right hill; one blade can snap off.
  const wx = 492, wy = 330;
  poly(ctx, [[wx - 17, wy], [wx + 17, wy], [wx + 10, wy - 52],
    [wx - 10, wy - 52]], '#e8cfa8');
  poly(ctx, [[wx - 14, wy - 52], [wx + 14, wy - 52], [wx, wy - 70]], '#7a4a8a');
  rbox(ctx, wx - 6, wy - 18, 12, 18, 5, '#54331d');
  ctx.save();
  ctx.translate(wx, wy - 58);
  ctx.rotate(t * 0.35);
  for (let i = 0; i < 4; i++) {
    if (i === 1 && changed.has('windmill-blade')) continue;
    ctx.save();
    ctx.rotate((i / 4) * Math.PI * 2 + 0.4);
    poly(ctx, [[0, 0], [7, -34], [15, -32], [5, -2]], '#fdf3d8');
    line(ctx, [[0, 0], [8, -34]], '#7c4f26', 3);
    ctx.restore();
  }
  disc(ctx, 0, 0, 5, '#54331d');
  ctx.restore();
  // Vineyard rows sweeping down to the festival field.
  box(ctx, 0, 332, 560, 88, '#2e5b3a');
  for (let i = 0; i < 11; i++) {
    const x0 = -40 + i * 62;
    line(ctx, [[x0, 420], [x0 + 90, 336]], 'rgba(20,50,28,0.65)', 7);
    line(ctx, [[x0 + 14, 420], [x0 + 102, 336]], 'rgba(120,200,110,0.35)', 3);
  }
  speckles(ctx, 517, 90, 4, 340, 556, 416,
    ['#7ec850', '#a8e063', '#ffd34d', '#ff7eb0'], 1.9);
  // Small balloons far off, then the two big ones.
  if (!changed.has('small-balloon')) {
    hotAirBalloon(ctx, 72, 64, 21, ['#ff7eb0', '#fdf3d8', '#ff7eb0'],
      { t, phase: 1.7 });
  }
  const purple = changed.has('purple-balloon')
    ? ['#12b5a5', '#fdf3d8', '#0b7a6e'] : ['#9b5de5', '#fdf3d8', '#6d3bb8'];
  hotAirBalloon(ctx, 62, 196, 30, purple, { t, phase: 3.1, flame: true });
  const teal = changed.has('teal-balloon')
    ? ['#e2452f', '#fdf3d8', '#93394a'] : ['#12b5a5', '#fdf3d8', '#0b7a6e'];
  hotAirBalloon(ctx, 512, 196, 30, teal, { t, phase: 5.2, flame: true });
  hotAirBalloon(ctx, 352, 178, 24, ['#f2852e', '#fdf3d8', '#e2452f'],
    { t, phase: 2.4 });
  // Right balloon with a gold star on its belly; the star can vanish.
  const right = hotAirBalloon(ctx, 425, 116, 60,
    ['#2f7fb8', '#fdf3d8', '#4db8e8', '#fdf3d8', '#2f7fb8'],
    { t, phase: 0.8, flame: true });
  if (!changed.has('balloon-star')) {
    glow(ctx, 425, right.cy + 4, 34, 'rgba(255,211,77,0.45)');
    starShape(ctx, 425, right.cy + 4, 21, '#ffd34d');
    ring(ctx, 425, right.cy + 4, 21, 'rgba(160,106,56,0.6)', 1.6);
  }
  // The main balloon: one gore can be re-dyed, its racing number can
  // change, and the flag on its basket can swap colour.
  const mainStripes = ['#e2452f', '#fdf3d8', '#f2852e', '#ffd34d',
    '#12b5a5', '#fdf3d8', '#9b5de5'];
  if (changed.has('main-stripe')) mainStripes[3] = '#4db8e8';
  const main = hotAirBalloon(ctx, 185, 148, 80, mainStripes,
    { t, phase: 0, flame: true });
  disc(ctx, 185, main.cy + 40, 19, '#fdf3d8');
  ring(ctx, 185, main.cy + 40, 19, '#93394a', 3);
  label(ctx, changed.has('balloon-number') ? '1' : '7', 185, main.cy + 41,
    27, '#93394a');
  const flagCol = changed.has('basket-flag') ? '#12b5a5' : '#e2452f';
  line(ctx, [[212, main.basketY - 2], [212, main.basketY - 30]],
    '#54331d', 3);
  const fwave = Math.sin(t * 4.2) * 3;
  poly(ctx, [[212, main.basketY - 30], [240, main.basketY - 23 + fwave],
    [212, main.basketY - 15]], flagCol);
  // A waving pilot in the main basket.
  disc(ctx, 172, main.basketY - 12, 8, '#c98a5e');
  poly(ctx, [[163, main.basketY - 17], [181, main.basketY - 17],
    [172, main.basketY - 27]], '#93394a');
  line(ctx, [[178, main.basketY - 8], [190, main.basketY - 22]], '#c98a5e', 5);
  // Festival gate banner between two poles; it can lose a letter.
  for (const px of [238, 362]) {
    box(ctx, px - 3, 230, 6, 110, '#54331d');
    disc(ctx, px, 226, 6, '#ffd34d');
  }
  rbox(ctx, 238, 232, 124, 27, 6, '#93394a');
  rbox(ctx, 244, 237, 112, 17, 4, '#fdf3d8');
  label(ctx, changed.has('banner-letter') ? 'FEST!' : 'FESTIVAL', 300, 246,
    16, '#93394a');
  const gateCols = ['#e2452f', '#ffd34d', '#12b5a5', '#ff7eb0'];
  for (let i = 0; i < 8; i++) {
    const bx = 248 + i * 15;
    poly(ctx, [[bx - 6, 259], [bx + 6, 259], [bx, 272]], gateCols[i % 4]);
  }
  // Striped festival tent, left; one stripe can be re-dyed.
  const tentCols = changed.has('tent-stripe')
    ? ['#12b5a5', '#fdf3d8'] : ['#e2452f', '#fdf3d8'];
  awning(ctx, 30, 292, 96, tentCols, 6);
  box(ctx, 36, 308, 84, 34, '#7a4a8a');
  poly(ctx, [[62, 342], [94, 342], [78, 312]], '#2b213f');
  line(ctx, [[78, 292], [78, 274]], '#54331d', 3);
  poly(ctx, [[78, 274], [100, 280], [78, 287]], '#ffd34d');
  for (let i = 0; i < 5; i++) disc(ctx, 44 + i * 17, 316, 3.4, gateCols[i % 4]);
  // Grape cart in the vineyard; the grapes can ripen the wrong colour.
  const gx = 188, gy = 378;
  box(ctx, gx - 34, gy - 22, 68, 20, '#7c4f26');
  box(ctx, gx - 34, gy - 22, 68, 5, '#a06a38');
  for (const wx2 of [gx - 22, gx + 22]) {
    disc(ctx, wx2, gy + 2, 11, '#54331d');
    disc(ctx, wx2, gy + 2, 4.4, '#c9a86a');
  }
  line(ctx, [[gx + 34, gy - 14], [gx + 56, gy - 4]], '#54331d', 4.4);
  const grape = changed.has('grape-color') ? '#7ec850' : '#9b5de5';
  const grapeDark = changed.has('grape-color') ? '#4d8f2e' : '#6d3bb8';
  const rnd = seeded(99);
  for (let i = 0; i < 26; i++) {
    disc(ctx, gx - 28 + rnd() * 56, gy - 30 + rnd() * 12, 5.4,
      i % 3 ? grape : grapeDark);
  }
  ell(ctx, gx + 6, gy - 38, 12, 6, '#2e9e5b', -0.4);
  // Picnic umbrella and blanket, right of the gate.
  const ux = 392, uy = 366;
  poly(ctx, [[ux - 34, uy + 34], [ux + 38, uy + 34], [ux + 28, uy + 16],
    [ux - 24, uy + 16]], '#e2452f');
  poly(ctx, [[ux - 24, uy + 16], [ux + 28, uy + 16], [ux + 18, uy + 25],
    [ux - 14, uy + 25]], '#fdf3d8');
  line(ctx, [[ux, uy + 18], [ux - 6, uy - 26]], '#54331d', 4);
  const umb = changed.has('umbrella-color') ? '#12b5a5' : '#ff7eb0';
  for (let i = 0; i < 6; i++) {
    const a0 = Math.PI + (i / 6) * Math.PI;
    const a1 = Math.PI + ((i + 1) / 6) * Math.PI;
    poly(ctx, [[ux - 6, uy - 26],
      [ux - 6 + Math.cos(a0) * 46, uy - 26 + Math.sin(a0) * 30],
      [ux - 6 + Math.cos(a1) * 46, uy - 26 + Math.sin(a1) * 30]],
      i % 2 ? '#fdf3d8' : umb);
  }
  disc(ctx, ux - 6, uy - 58, 4.4, '#ffd34d');
  disc(ctx, ux - 16, uy + 24, 6, '#ffd34d');
  rbox(ctx, ux + 8, uy + 18, 14, 10, 3, '#7c4f26');
  // Festival dog with a bandana that can change colour.
  const dx = 292, dy = 398;
  ell(ctx, dx, dy - 12, 21, 12, '#c98a5e');
  disc(ctx, dx + 21, dy - 22, 10.5, '#c98a5e');
  ell(ctx, dx + 15, dy - 30, 5, 9, '#8a5f33', 0.4);
  ell(ctx, dx + 30, dy - 18, 7, 5, '#e8cfa8');
  disc(ctx, dx + 36, dy - 20, 2.6, '#2b213f');
  disc(ctx, dx + 23, dy - 25, 2.2, '#2b213f');
  const bandana = changed.has('dog-bandana') ? '#12b5a5' : '#e2452f';
  poly(ctx, [[dx + 10, dy - 20], [dx + 24, dy - 18], [dx + 16, dy - 6]],
    bandana);
  curve(ctx, dx - 20, dy - 16, dx - 34, dy - 26, dx - 30, dy - 36,
    '#c98a5e', 6);
  for (const lx of [dx - 13, dx + 12]) {
    line(ctx, [[lx, dy - 4], [lx, dy + 8]], '#c98a5e', 6.4);
    ell(ctx, lx + 2, dy + 9, 6, 3.4, '#e8cfa8');
  }
  ell(ctx, dx - 4, dy - 14, 8, 7, '#8a5f33');
  // Sunflowers along the bottom-left fence; one head can vanish.
  line(ctx, [[6, 392], [120, 392]], '#54331d', 4);
  for (let i = 0; i < 5; i++) box(ctx, 12 + i * 27, 380, 5, 26, '#7c4f26');
  const flowers = [[24, 368], [52, 358], [82, 366], [110, 356]];
  flowers.forEach(([fx, fy], i) => {
    line(ctx, [[fx, 404], [fx, fy + 8]], '#2e9e5b', 4);
    ell(ctx, fx - 8, fy + 22, 9, 4.4, '#57b47e', -0.5);
    if (i === 1 && changed.has('sunflower-gone')) return;
    for (let p = 0; p < 10; p++) {
      const a = (p / 10) * Math.PI * 2;
      ell(ctx, fx + Math.cos(a) * 11, fy + Math.sin(a) * 11, 7, 3.8,
        '#ffd34d', a);
    }
    disc(ctx, fx, fy, 8.6, '#7c4f26');
    speckles(ctx, 300 + i, 12, fx - 6, fy - 6, fx + 6, fy + 6,
      ['#54331d', '#a06a38'], 1.2);
  });
  // A black sheep in the right field; it can turn white.
  const sx = 470, sy = 396;
  for (const lx of [sx - 14, sx + 12]) {
    line(ctx, [[lx, sy - 8], [lx, sy + 10]], '#33414f', 5.4);
  }
  const wool = changed.has('sheep-color') ? '#fdf3d8' : '#33414f';
  const woolDark = changed.has('sheep-color') ? '#e8dcc0' : '#232c38';
  for (const [ox, oy, rr] of [[-18, -18, 14], [0, -24, 17], [18, -18, 14],
    [-8, -12, 15], [10, -12, 15]]) {
    disc(ctx, sx + ox, sy + oy, rr, (ox + oy) % 2 ? wool : woolDark);
  }
  ell(ctx, sx + 32, sy - 22, 9, 7.5, '#232c38');
  ell(ctx, sx + 27, sy - 30, 6, 3.6, '#232c38', -0.5);
  disc(ctx, sx + 35, sy - 24, 2, '#fdf3d8');
  // Two white sheep for company, and the crowd as coloured dots.
  for (const [ox, oy, s] of [[-64, 6, 0.62], [58, 12, 0.55]]) {
    ell(ctx, sx + ox, sy + oy - 12 * s, 24 * s, 15 * s, '#fdf3d8');
    ell(ctx, sx + ox + 24 * s, sy + oy - 16 * s, 8 * s, 6.4 * s, '#33414f');
    line(ctx, [[sx + ox - 12 * s, sy + oy], [sx + ox - 12 * s, sy + oy + 9]],
      '#33414f', 4);
    line(ctx, [[sx + ox + 12 * s, sy + oy], [sx + ox + 12 * s, sy + oy + 9]],
      '#33414f', 4);
  }
  const crowd = seeded(4242);
  for (let i = 0; i < 34; i++) {
    const cx2 = 130 + crowd() * 300, cy2 = 344 + crowd() * 26;
    disc(ctx, cx2, cy2, 3.6, gateCols[Math.floor(crowd() * 4)]);
    disc(ctx, cx2, cy2 - 5.4, 2.6, '#f2c9a8');
  }
  sparkle(ctx, 246, 66, 8, 'rgba(255,255,255,0.8)');
  sparkle(ctx, 500, 262, 7, 'rgba(255,211,77,0.8)');
  vignette(ctx, 0.14);
}
