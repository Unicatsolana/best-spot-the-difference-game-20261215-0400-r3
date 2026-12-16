// Game state and rules: what is found, what it costs, when a scene ends.
// Pure logic with no DOM, so it can be unit-tested under Node.
import { SCENES } from './scenes.js';

export const WRONG_CLICK_SECONDS = 5;
export const COMBO_WINDOW_MS = 7000;
// Blitz mode: one 60-second clock for the whole run. Every find buys
// 3 seconds back (capped at 90 on the clock), a wrong click still
// costs 5, and clearing a scene moves straight to the next hunt with
// the same clock running. The run ends when the clock does.
export const BLITZ_SECONDS = 60;
export const BLITZ_FIND_SECONDS = 3;
export const BLITZ_MAX_SECONDS = 90;
// Hints come in two stages for the same hiding difference: first the
// quadrant glows (cheap, vague), then exact rings (dearer, certain).
export const HINT_STAGES = [
  { cost: 25, cooldown: 6, label: 'quadrant' },
  { cost: 50, cooldown: 10, label: 'exact' },
];

export function newGame() {
  return {
    sceneIndex: 0,
    mode: 'classic', // classic | blitz | daily
    dailyQueue: null, // scene indices for today's Daily Hunt
    dailyStep: 0,
    dailyDate: null,
    score: 0,
    cleared: new Set(),
    stars: {}, // sceneIndex -> best stars this run
    totalFound: 0,
    totalMistakes: 0,
    totalHints: 0,
    ...freshScene(0),
  };
}

export function freshScene(sceneIndex) {
  const scene = SCENES[sceneIndex];
  return {
    scene,
    found: new Set(),
    mistakes: 0,
    hintsUsed: 0,
    timeLeft: scene.seconds,
    // The clock waits for the first click (or hint) of the scene, so
    // reading the goal strip never costs time.
    started: false,
    lastWrongFree: false,
    lastWrongClose: false,
    hintReadyAt: 0,
    hintTarget: null, // difference id the current hint chain points at
    hintLevel: 0, // 0 none, 1 quadrant shown, 2 exact rings shown
    hintUntil: 0,
    phase: 'playing', // playing | paused | cleared | timeup | finished
    lastFindAt: -Infinity,
    combo: 0,
    marks: [], // transient feedback: {x, y, kind, at, gained, free, close}
    particles: [], // find bursts: {x, y, vx, vy, at, color}
    dailyQueue: null,
    dailyStep: 0,
    dailyDate: null,
    reticle: null, // keyboard ring {x, y} once arrows are used
    hover: null, // magnifier position {x, y, twin} from the pointer
    timeBonus: 0,
  };
}

// Start (or restart) a blitz run on the given scene: fresh score and
// counters, 60 seconds on the clock, clock waits for the first click
// like a classic scene so reading the goal strip is free.
export function startBlitz(game, sceneIndex = game.sceneIndex) {
  const stars = game.stars;
  const cleared = game.cleared;
  Object.assign(game, freshScene(sceneIndex));
  game.sceneIndex = sceneIndex;
  game.mode = 'blitz';
  game.score = 0;
  game.cleared = cleared;
  game.stars = stars;
  game.totalFound = 0;
  game.totalMistakes = 0;
  game.totalHints = 0;
  game.timeLeft = BLITZ_SECONDS;
  return game;
}

// Daily Hunt: the same three scenes for everyone today, picked by a
// seed made from the date, so two players on the same day hunt the
// same three pictures in the same order and can compare one score.
export const DAILY_SCENES = 3;

export function todayKey(date = new Date()) {
  const pad = (n) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

export function dailyScenesFor(dateKey, count = DAILY_SCENES) {
  let seed = 2166136261;
  for (const ch of String(dateKey)) {
    seed = Math.imul(seed ^ ch.charCodeAt(0), 16777619) >>> 0;
  }
  const next = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const order = SCENES.map((_, i) => i);
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(next() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order.slice(0, Math.min(count, SCENES.length));
}

// Start today's Daily Hunt: fresh score and counters, then the three
// seeded scenes back to back on their own classic clocks. Running out
// of time ends the run; clearing all three gives the score line.
export function startDaily(game, dateKey = todayKey()) {
  const stars = game.stars;
  const cleared = game.cleared;
  const queue = dailyScenesFor(dateKey);
  Object.assign(game, freshScene(queue[0]));
  game.sceneIndex = queue[0];
  game.mode = 'daily';
  game.dailyQueue = queue;
  game.dailyStep = 0;
  game.dailyDate = dateKey;
  game.score = 0;
  game.cleared = cleared;
  game.stars = stars;
  game.totalFound = 0;
  game.totalMistakes = 0;
  game.totalHints = 0;
  return game;
}

export function remaining(game) {
  return game.scene.differences.length - game.found.size;
}

export function accuracy(game) {
  const tries = game.totalFound + game.totalMistakes;
  return tries === 0 ? 1 : game.totalFound / tries;
}

const PARTICLE_COLORS = ['#2fe8b0', '#ffd34d', '#ff7eb0', '#7ec8f2', '#ffffff'];

// Try to mark a spot.
// Returns 'found' | 'wrong' | 'wrong-free' | 'already' | 'idle'.
// The first wrong click of a scene is free: a player testing whether
// either picture accepts clicks should learn the rule, not pay 5
// seconds for it. A wrong click near a hiding difference is flagged
// close, so the feedback can say so instead of a flat no.
export function markSpot(game, x, y, now) {
  if (game.phase !== 'playing') return 'idle';
  let nearest = null;
  let nearestDist = Infinity;
  for (const diff of game.scene.differences) {
    const dist = Math.hypot(diff.x - x, diff.y - y);
    if (dist < nearestDist) { nearestDist = dist; nearest = diff; }
  }
  if (nearest && nearestDist <= nearest.r) {
    if (game.found.has(nearest.id)) return 'already';
    game.started = true;
    game.found.add(nearest.id);
    game.totalFound += 1;
    game.combo = now - game.lastFindAt < COMBO_WINDOW_MS ? game.combo + 1 : 0;
    game.lastFindAt = now;
    const gained = 100 + Math.min(game.combo, 8) * 25;
    game.score += gained;
    // In blitz a find buys time back; the mark carries the bonus so
    // the score popup can show "+175 · +3s" where the eye already is.
    let bonus = 0;
    if (game.mode === 'blitz') {
      bonus = BLITZ_FIND_SECONDS;
      game.timeLeft = Math.min(BLITZ_MAX_SECONDS, game.timeLeft + bonus);
    }
    game.marks.push({ x: nearest.x, y: nearest.y, kind: 'found', at: now, gained, bonus });
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2 + (i % 3) * 0.35;
      const speed = 42 + (i % 4) * 22;
      game.particles.push({
        x: nearest.x, y: nearest.y,
        vx: Math.cos(a) * speed, vy: Math.sin(a) * speed - 26,
        at: now, color: PARTICLE_COLORS[i % PARTICLE_COLORS.length],
      });
    }
    if (game.hintTarget === nearest.id) { game.hintTarget = null; game.hintLevel = 0; }
    if (remaining(game) === 0) clearScene(game);
    return 'found';
  }
  game.started = true;
  game.mistakes += 1;
  game.totalMistakes += 1;
  game.combo = 0;
  const free = game.mistakes === 1;
  const close = Boolean(
    nearest && !game.found.has(nearest.id) && nearestDist <= nearest.r + 34,
  );
  game.lastWrongFree = free;
  game.lastWrongClose = close;
  if (!free) game.timeLeft = Math.max(0, game.timeLeft - WRONG_CLICK_SECONDS);
  game.marks.push({ x, y, kind: 'wrong', at: now, free, close });
  if (game.timeLeft <= 0) game.phase = 'timeup';
  return free ? 'wrong-free' : 'wrong';
}

export function clearScene(game) {
  // Blitz pays no time bonus: the seconds left are worth more as the
  // next scene's clock than as points.
  game.timeBonus = game.mode === 'blitz' ? 0 : Math.round(game.timeLeft) * 2;
  game.score += game.timeBonus;
  game.cleared.add(game.sceneIndex);
  game.stars[game.sceneIndex] = Math.max(game.stars[game.sceneIndex] || 0, starsFor(game));
  if (game.mode === 'daily' && game.dailyQueue) {
    game.phase = game.dailyStep >= game.dailyQueue.length - 1 ? 'finished' : 'cleared';
  } else {
    game.phase = game.sceneIndex === SCENES.length - 1 ? 'finished' : 'cleared';
  }
}

// Stars for the clear card: mistakes and hints are what cost them.
export function starsFor(game) {
  const faults = game.mistakes + game.hintsUsed;
  if (faults === 0) return 3;
  if (faults <= 3) return 2;
  return 1;
}

export function totalStars(game) {
  return Object.values(game.stars).reduce((n, s) => n + s, 0);
}

// Ask for a hint. The first press picks a hiding difference and glows
// its quadrant; a second press (after the short cooldown) rings it
// exactly. Returns {diff, level} or null while cooling down.
export function requestHint(game, now) {
  if (game.phase !== 'playing') return null;
  if (now < game.hintReadyAt) return null;
  const hiding = game.scene.differences.filter((d) => !game.found.has(d.id));
  if (hiding.length === 0) return null;
  game.started = true;
  let diff = hiding.find((d) => d.id === game.hintTarget);
  let level;
  if (diff && game.hintLevel === 1) {
    level = 2;
  } else {
    diff = hiding[Math.floor(Math.random() * hiding.length)];
    level = 1;
  }
  const stage = HINT_STAGES[level - 1];
  game.hintTarget = diff.id;
  game.hintLevel = level;
  game.hintUntil = now + (level === 1 ? 2600 : 2000);
  game.hintReadyAt = now + stage.cooldown * 1000;
  game.hintsUsed += 1;
  game.totalHints += 1;
  game.score = Math.max(0, game.score - stage.cost);
  return { diff, level };
}

export function togglePause(game) {
  if (game.phase === 'playing') { game.phase = 'paused'; return true; }
  if (game.phase === 'paused') { game.phase = 'playing'; return true; }
  return false;
}

export function tickClock(game, dtSeconds, now) {
  game.marks = game.marks.filter((m) => now - m.at < 1000);
  game.particles = game.particles.filter((p) => now - p.at < 750);
  if (game.phase !== 'playing' || !game.started) return;
  game.timeLeft -= dtSeconds;
  if (game.timeLeft <= 0) {
    game.timeLeft = 0;
    game.phase = 'timeup';
  }
  if (game.hintLevel > 0 && now > game.hintUntil && game.hintLevel === 2) {
    // Exact rings fade; the chain resets so the next hint starts fresh.
    game.hintTarget = null;
    game.hintLevel = 0;
  }
}
