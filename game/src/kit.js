// Shared canvas helpers. Every scene is painted in a 560x420 space;
// the boards scale it up, so painters never think about pixels.
export const SCENE_W = 560;
export const SCENE_H = 420;
const FONT = '"Avenir Next", "Segoe UI", system-ui, sans-serif';

export function sky(ctx, stops) {
  const g = ctx.createLinearGradient(0, 0, 0, SCENE_H);
  for (const [at, color] of stops) g.addColorStop(at, color);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, SCENE_W, SCENE_H);
}

export function disc(ctx, x, y, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
}

export function ring(ctx, x, y, r, color, width) {
  ctx.strokeStyle = color; ctx.lineWidth = width;
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.stroke();
}

export function ell(ctx, x, y, rx, ry, color, rot = 0) {
  ctx.fillStyle = color;
  ctx.beginPath(); ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2); ctx.fill();
}

export function box(ctx, x, y, w, h, color) {
  ctx.fillStyle = color; ctx.fillRect(x, y, w, h);
}

export function rbox(ctx, x, y, w, h, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.fill();
}

export function poly(ctx, points, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
  ctx.closePath(); ctx.fill();
}

export function line(ctx, points, color, width, close = false) {
  ctx.strokeStyle = color; ctx.lineWidth = width;
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
  if (close) ctx.closePath();
  ctx.stroke();
}

export function curve(ctx, x1, y1, cx, cy, x2, y2, color, width) {
  ctx.strokeStyle = color; ctx.lineWidth = width; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo(cx, cy, x2, y2); ctx.stroke();
}

export function label(ctx, text, x, y, size, color, align = 'center', weight = 800) {
  ctx.fillStyle = color;
  ctx.font = `${weight} ${size}px ${FONT}`;
  ctx.textAlign = align; ctx.textBaseline = 'middle';
  ctx.fillText(text, x, y);
}

export function glow(ctx, x, y, r, color) {
  const g = ctx.createRadialGradient(x, y, r * 0.15, x, y, r);
  g.addColorStop(0, color); g.addColorStop(1, 'rgba(255,190,90,0)');
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
}

export function cloud(ctx, x, y, s, color) {
  ell(ctx, x, y, 36 * s, 13 * s, color);
  ell(ctx, x - 24 * s, y + 5 * s, 23 * s, 10 * s, color);
  ell(ctx, x + 26 * s, y + 5 * s, 25 * s, 10 * s, color);
  ell(ctx, x + 2 * s, y - 10 * s, 21 * s, 13 * s, color);
}

export function bird(ctx, x, y, s, color) {
  curve(ctx, x - 11 * s, y, x - 5 * s, y - 7 * s, x, y, color, 2.6 * s);
  curve(ctx, x, y, x + 5 * s, y - 7 * s, x + 11 * s, y, color, 2.6 * s);
}

// Deterministic scatter: same seed, same specks, on both panels.
export function seeded(seed) {
  let n = seed >>> 0;
  return () => {
    n = (n * 1664525 + 1013904223) >>> 0;
    return n / 4294967296;
  };
}

export function speckles(ctx, seed, count, x0, y0, x1, y1, colors, rMax = 2.2) {
  const rnd = seeded(seed);
  for (let i = 0; i < count; i++) {
    disc(ctx, x0 + rnd() * (x1 - x0), y0 + rnd() * (y1 - y0),
      0.8 + rnd() * rMax, colors[Math.floor(rnd() * colors.length)]);
  }
}

export function stars(ctx, seed, count, yMax, t, color = '#ffffff') {
  const rnd = seeded(seed);
  for (let i = 0; i < count; i++) {
    const x = rnd() * SCENE_W, y = rnd() * yMax, r = 0.8 + rnd() * 1.7;
    const tw = 0.55 + 0.45 * Math.sin(t * 2.2 + i * 1.7);
    ctx.globalAlpha = tw;
    disc(ctx, x, y, r, color);
  }
  ctx.globalAlpha = 1;
}

export function sparkle(ctx, x, y, s, color) {
  line(ctx, [[x, y - s], [x, y + s]], color, 2.4);
  line(ctx, [[x - s, y], [x + s, y]], color, 2.4);
  disc(ctx, x, y, 2.2, color);
}

// Sitting cat: body, ears, curled tail, optional bell collar, eye state.
export function cat(ctx, x, y, s, fur, { bell = false, eyes = 'open', patch = null } = {}) {
  curve(ctx, x + 15 * s, y + 2 * s, x + 34 * s, y + 7 * s, x + 27 * s, y - 15 * s, fur, 6 * s);
  ell(ctx, x, y - 12 * s, 15 * s, 18 * s, fur);
  if (patch) ell(ctx, x - 6 * s, y - 16 * s, 7 * s, 10 * s, patch);
  disc(ctx, x, y - 36 * s, 11.5 * s, fur);
  poly(ctx, [[x - 10 * s, y - 43 * s], [x - 8 * s, y - 55 * s], [x - 2 * s, y - 45 * s]], fur);
  poly(ctx, [[x + 10 * s, y - 43 * s], [x + 8 * s, y - 55 * s], [x + 2 * s, y - 45 * s]], fur);
  ell(ctx, x - 6 * s, y + 4 * s, 6 * s, 3.5 * s, fur);
  ell(ctx, x + 6 * s, y + 4 * s, 6 * s, 3.5 * s, fur);
  if (eyes === 'open') {
    disc(ctx, x - 4 * s, y - 37 * s, 1.7 * s, '#ffd34d');
    disc(ctx, x + 4 * s, y - 37 * s, 1.7 * s, '#ffd34d');
  } else if (eyes === 'closed') {
    curve(ctx, x - 6.5 * s, y - 37 * s, x - 4 * s, y - 35 * s, x - 1.5 * s, y - 37 * s, '#e8e2d4', 1.8 * s);
    curve(ctx, x + 1.5 * s, y - 37 * s, x + 4 * s, y - 35 * s, x + 6.5 * s, y - 37 * s, '#e8e2d4', 1.8 * s);
  }
  if (bell) {
    curve(ctx, x - 8 * s, y - 27 * s, x, y - 21 * s, x + 8 * s, y - 27 * s, '#e2452f', 3.5 * s);
    disc(ctx, x, y - 22 * s, 3.4 * s, '#ffd34d');
  }
}

// Paper lantern with ribs, caps, tassel and optional glow.
export function lantern(ctx, x, y, r, body, withGlow = true) {
  if (withGlow) glow(ctx, x, y, r * 3.0, 'rgba(255,180,80,0.30)');
  ell(ctx, x, y, r, r * 0.86, body);
  ctx.strokeStyle = 'rgba(90,40,20,0.32)'; ctx.lineWidth = 1.4;
  for (const f of [-0.55, 0, 0.55]) {
    ctx.beginPath();
    ctx.ellipse(x, y, Math.max(2, r * Math.abs(f) + 2), r * 0.86, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  box(ctx, x - r * 0.42, y - r * 0.98, r * 0.84, 5, '#7a3b22');
  box(ctx, x - r * 0.42, y + r * 0.86, r * 0.84, 5, '#7a3b22');
  line(ctx, [[x, y + r * 0.86 + 5], [x, y + r * 0.86 + 16]], '#e2452f', 3);
}

export function pine(ctx, x, y, s, dark, light, snow = null) {
  box(ctx, x - 4 * s, y - 14 * s, 8 * s, 16 * s, '#5b3a24');
  const tiers = [[46, 0], [38, -34], [29, -64], [19, -90]];
  tiers.forEach(([w, dy], i) => {
    poly(ctx, [[x - w * s, y + dy * s], [x + w * s, y + dy * s], [x, y + (dy - 42) * s]],
      i % 2 ? light : dark);
    if (snow) {
      poly(ctx, [[x - w * 0.55 * s, y + (dy - 20) * s], [x + w * 0.55 * s, y + (dy - 20) * s],
        [x, y + (dy - 42) * s]], snow);
    }
  });
}

export function crate(ctx, x, y, w, h, wood = '#a06a38', edge = '#7c4f26') {
  box(ctx, x, y, w, h, wood);
  line(ctx, [[x, y], [x + w, y], [x + w, y + h], [x, y + h]], edge, 3, true);
  line(ctx, [[x, y], [x + w, y + h]], edge, 2.4);
  line(ctx, [[x + w, y], [x, y + h]], edge, 2.4);
}

export function awning(ctx, x, y, w, colors, scallops = 7) {
  const sw = w / scallops;
  for (let i = 0; i < scallops; i++) {
    const cx = x + sw * i;
    box(ctx, cx, y, sw, 16, colors[i % colors.length]);
    ctx.fillStyle = colors[i % colors.length];
    ctx.beginPath();
    ctx.arc(cx + sw / 2, y + 16, sw / 2, 0, Math.PI);
    ctx.fill();
  }
  box(ctx, x - 3, y - 5, w + 6, 7, '#6b4226');
}

export function vignette(ctx, strength = 0.16) {
  const g = ctx.createRadialGradient(280, 200, 240, 280, 210, 460);
  g.addColorStop(0, 'rgba(0,0,0,0)');
  g.addColorStop(1, `rgba(8,6,20,${strength})`);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, SCENE_W, SCENE_H);
}
