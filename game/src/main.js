// Double Take: boot, the frame loop, and wiring between the parts.
import { SCENES } from './scenes.js';
import {
  newGame, freshScene, markSpot, requestHint, tickClock, remaining, togglePause,
  startBlitz, startDaily, todayKey,
} from './state.js';
import { createRenderer } from './render.js';
import { bindBoards, bindKeys } from './input.js';
import {
  soundFound, soundWrong, soundHint, soundClear, soundFanfare, soundTimeUp,
  soundTick, setMuted, isMuted,
} from './audio.js';

const els = {
  left: document.getElementById('board-left'),
  right: document.getElementById('board-right'),
  sceneName: document.getElementById('scene-name'),
  goalMain: document.getElementById('goal-main'),
  goalSide: document.getElementById('goal-side'),
  remaining: document.getElementById('hud-remaining'),
  found: document.getElementById('hud-found'),
  combo: document.getElementById('hud-combo'),
  statCombo: document.getElementById('stat-combo'),
  time: document.getElementById('hud-time'),
  statTime: document.getElementById('stat-time'),
  score: document.getElementById('hud-score'),
  timerBar: document.getElementById('timerbar'),
  timerFill: document.getElementById('timer-fill'),
  pips: document.getElementById('pips'),
  hintButton: document.getElementById('btn-hint'),
  blitzButton: document.getElementById('btn-blitz'),
  dailyButton: document.getElementById('btn-daily'),
  lensButton: document.getElementById('btn-lens'),
  scenesButton: document.getElementById('btn-scenes'),
  pauseButton: document.getElementById('btn-pause'),
  muteButton: document.getElementById('btn-mute'),
  restartButton: document.getElementById('btn-restart'),
  dots: document.getElementById('level-dots'),
  message: document.getElementById('message'),
  journal: document.getElementById('journal'),
  overlay: document.getElementById('overlay'),
  overlayStars: document.getElementById('overlay-stars'),
  overlayTitle: document.getElementById('overlay-title'),
  overlayText: document.getElementById('overlay-text'),
  overlayScore: document.getElementById('overlay-score'),
  overlayButton: document.getElementById('overlay-button'),
  overlayScenes: document.getElementById('overlay-scenes'),
  menu: document.getElementById('menu'),
  menuClose: document.getElementById('menu-close'),
  sceneGrid: document.getElementById('scene-grid'),
};

const renderer = createRenderer(els);
const game = newGame();
let lensOn = true;
let menuPausedGame = false;

// Best stars per scene survive between visits (guarded: storage may be
// unavailable, and the game must still run).
const BEST_KEY = 'double-take-best-v2';
function loadBest() {
  try { return JSON.parse(localStorage.getItem(BEST_KEY)) || {}; }
  catch { return {}; }
}
function saveBest() {
  try {
    const best = loadBest();
    for (const [index, stars] of Object.entries(game.stars)) {
      const id = SCENES[Number(index)].id;
      best[id] = Math.max(best[id] || 0, stars);
    }
    localStorage.setItem(BEST_KEY, JSON.stringify(best));
  } catch { /* private mode: play on without saving */ }
}

// Scene dots double as a jump-to-scene control.
SCENES.forEach((scene, i) => {
  const dot = document.createElement('button');
  dot.type = 'button';
  dot.className = 'dot';
  dot.title = `${scene.name} — ${scene.differences.length} differences`;
  dot.textContent = String(i + 1);
  dot.addEventListener('click', () => startScene(i));
  els.dots.appendChild(dot);
});

// Picking a scene from the dots or the menu starts a classic hunt.
// The one exception is a blitz clear: the next scene inherits the
// blitz clock, already running, so the run never pauses for a card.
function startScene(index, { blitzClock = null, keepDaily = false } = {}) {
  const keep = {
    score: game.score, cleared: game.cleared, stars: game.stars,
    totalFound: game.totalFound, totalMistakes: game.totalMistakes,
    totalHints: game.totalHints,
    dailyQueue: keepDaily ? game.dailyQueue : null,
    dailyStep: keepDaily ? game.dailyStep : 0,
    dailyDate: keepDaily ? game.dailyDate : null,
  };
  Object.assign(game, freshScene(index), keep);
  game.sceneIndex = index;
  game.mode = blitzClock !== null ? 'blitz' : keepDaily ? 'daily' : 'classic';
  if (blitzClock !== null) {
    game.timeLeft = blitzClock;
    game.started = true;
  }
  renderer.hideOverlay();
  closeMenu();
  if (blitzClock !== null) {
    renderer.setMessage(`<b>Blitz:</b> ${game.scene.name} — same clock, keep finding.`);
  } else if (keepDaily) {
    renderer.setMessage(
      `<b>Daily Hunt ${game.dailyDate}:</b> scene ${game.dailyStep + 1} of ` +
      `${game.dailyQueue.length} — ${game.scene.name}.`);
  } else {
    renderer.setMessage(game.scene.intro);
  }
}

function restartScene() {
  if (game.mode === 'daily') {
    // A daily run is one attempt: restarting means the whole hunt.
    toggleDaily(true);
  } else if (game.mode === 'blitz') {
    startBlitz(game, game.sceneIndex);
    renderer.hideOverlay();
    closeMenu();
    renderer.setMessage('<b>Blitz:</b> 60 seconds. Every find buys +3 seconds.');
  } else {
    startScene(game.sceneIndex);
  }
}

function toggleBlitz() {
  if (game.mode === 'blitz') {
    startScene(game.sceneIndex);
    renderer.setMessage(game.scene.intro);
  } else {
    startBlitz(game, game.sceneIndex);
    renderer.hideOverlay();
    closeMenu();
    renderer.setMessage(
      '<b>Blitz:</b> one 60-second clock for the whole run. Every find buys +3 seconds.',
    );
  }
}

// Daily Hunt: the same three scenes for everyone today, seeded by
// the date. Clear all three and the overlay gives one score line to
// compare; run out of time and the run ends there.
function toggleDaily(restart = false) {
  if (game.mode === 'daily' && !restart) {
    startScene(game.sceneIndex);
    renderer.setMessage(game.scene.intro);
    return;
  }
  startDaily(game);
  renderer.hideOverlay();
  closeMenu();
  const names = game.dailyQueue.map((i) => SCENES[i].name).join(' · ');
  renderer.setMessage(
    `<b>Daily Hunt ${game.dailyDate}:</b> ${names}. Same three hunts for everyone today.`);
}

function advance() {
  if (game.phase === 'paused') { pause(); return; }
  if (game.phase === 'finished') {
    if (game.mode === 'daily') {
      toggleDaily(true);
    } else if (game.mode === 'blitz') {
      startBlitz(game, 0);
      renderer.hideOverlay();
      renderer.setMessage('<b>Blitz:</b> 60 seconds. Every find buys +3 seconds.');
    } else {
      Object.assign(game, newGame());
      renderer.hideOverlay();
      renderer.setMessage(game.scene.intro);
    }
  } else if (game.phase === 'cleared') {
    if (game.mode === 'blitz') {
      startScene(game.sceneIndex + 1, { blitzClock: game.timeLeft });
    } else if (game.mode === 'daily') {
      game.dailyStep += 1;
      startScene(game.dailyQueue[game.dailyStep], { keepDaily: true });
    } else {
      startScene(game.sceneIndex + 1);
    }
  } else if (game.phase === 'timeup') {
    restartScene();
  }
}

function shakeBoard(canvas) {
  if (!canvas) return;
  canvas.classList.remove('shake');
  void canvas.offsetWidth; // restart the animation
  canvas.classList.add('shake');
}

function mark(x, y, canvas) {
  const now = performance.now();
  const before = new Set(game.found);
  const result = markSpot(game, x, y, now);
  if (result === 'found') {
    const diff = game.scene.differences.find((d) => game.found.has(d.id) && !before.has(d.id));
    soundFound(game.combo);
    const left = remaining(game);
    renderer.setMessage(
      `<b>Found!</b> ${diff ? diff.found : ''} ${left > 0 ? `${left} still hiding.` : ''}`,
    );
    if (game.phase === 'cleared' || game.phase === 'finished') {
      if (game.phase === 'finished') soundFanfare(); else soundClear();
      saveBest();
      if (game.mode === 'blitz' && game.phase === 'cleared') {
        // No card in blitz: a beat to see the last ring, then the
        // next scene with the same clock still running.
        const next = game.sceneIndex + 1;
        const clock = game.timeLeft;
        setTimeout(() => {
          if (game.mode === 'blitz' && game.phase === 'cleared') {
            startScene(next, { blitzClock: clock });
          }
        }, 900);
      } else {
        setTimeout(() => renderer.showOverlay(game), 700);
      }
    }
  } else if (result === 'wrong' || result === 'wrong-free') {
    soundWrong();
    shakeBoard(canvas);
    const close = game.lastWrongClose;
    if (result === 'wrong-free') {
      renderer.setMessage(close
        ? '<b>Close.</b> Something near that spot differs. First miss is free.'
        : '<b>Not there.</b> First miss is free — the next one costs 5 seconds.', true);
    } else {
      renderer.setMessage(close
        ? '<b>Close.</b> Something near that spot differs. Five seconds gone.'
        : '<b>Not there.</b> Five seconds gone.', true);
    }
    if (game.phase === 'timeup') {
      soundTimeUp();
      setTimeout(() => renderer.showOverlay(game), 500);
    }
  } else if (result === 'already') {
    renderer.setMessage('That one is already ringed.');
  }
}

function hint() {
  const result = requestHint(game, performance.now());
  if (!result) return;
  soundHint(result.level);
  renderer.setMessage(result.level === 1
    ? '<b>Hint:</b> one difference hides in the glowing quadrant. Press again for exact rings.'
    : '<b>Hint:</b> watch the amber rings — that is the one.');
}

function pause() {
  if (!togglePause(game)) return;
  if (game.phase === 'paused') renderer.showOverlay(game);
  else renderer.hideOverlay();
}

function toggleLens() {
  lensOn = !lensOn;
  els.lensButton.textContent = lensOn ? 'Lens on' : 'Lens off';
  els.lensButton.classList.toggle('on', lensOn);
}

function toggleMute() {
  setMuted(!isMuted());
  els.muteButton.textContent = isMuted() ? 'Sound off' : 'Sound on';
  els.muteButton.classList.toggle('on', !isMuted());
}
els.muteButton.classList.add('on');

// Scene menu: a card per scene with a live-painted thumbnail.
function buildMenu() {
  const best = loadBest();
  els.sceneGrid.innerHTML = '';
  SCENES.forEach((scene, i) => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'scene-card' + (i === game.sceneIndex ? ' now' : '');
    const thumb = document.createElement('canvas');
    thumb.width = 560; thumb.height = 420;
    scene.paint(thumb.getContext('2d'), new Set(), 1.4);
    const name = document.createElement('div');
    name.className = 'name';
    name.textContent = `${i + 1}. ${scene.name}`;
    const meta = document.createElement('div');
    meta.className = 'meta';
    const bestStars = Math.max(best[scene.id] || 0, game.stars[i] || 0);
    const starText = bestStars ? `<span class="st">${'★'.repeat(bestStars)}${'☆'.repeat(3 - bestStars)}</span> · ` : '';
    meta.innerHTML =
      `${starText}${scene.difficulty} · ${scene.differences.length} differences · ` +
      `${Math.floor(scene.seconds / 60)}:${String(scene.seconds % 60).padStart(2, '0')}<br>${scene.intro}`;
    card.append(thumb, name, meta);
    card.addEventListener('click', () => startScene(i));
    els.sceneGrid.appendChild(card);
  });
}

function openMenu() {
  buildMenu();
  if (game.phase === 'playing') { game.phase = 'paused'; menuPausedGame = true; }
  renderer.hideOverlay();
  els.menu.classList.add('show');
}

function closeMenu() {
  if (!els.menu.classList.contains('show')) return;
  els.menu.classList.remove('show');
  if (menuPausedGame && game.phase === 'paused') game.phase = 'playing';
  menuPausedGame = false;
}

bindBoards([els.left, els.right], {
  onMark: mark,
  onHover: (hover) => { game.hover = hover; },
});
bindKeys(game, {
  mark, hint, restart: restartScene, advance, pause, toggleLens, toggleBlitz,
  toggleDaily: () => toggleDaily(),
});
els.hintButton.addEventListener('click', hint);
els.blitzButton.addEventListener('click', toggleBlitz);
els.dailyButton.addEventListener('click', () => toggleDaily());
els.lensButton.addEventListener('click', toggleLens);
els.scenesButton.addEventListener('click', openMenu);
els.pauseButton.addEventListener('click', pause);
els.muteButton.addEventListener('click', toggleMute);
els.restartButton.addEventListener('click', restartScene);
els.overlayButton.addEventListener('click', advance);
els.overlayScenes.addEventListener('click', openMenu);
els.menuClose.addEventListener('click', closeMenu);

// Optional staging for screenshots, e.g.
// ?scene=9&found=8&time=47&score=2400&combo=4&pop=1&blitz=1
// (or menu=1&stars=1)
function applyStaging() {
  const params = new URLSearchParams(location.search);
  if (![...params.keys()].length) return;
  const scene = Math.min(SCENES.length, Math.max(1, Number(params.get('scene')) || 1));
  startScene(scene - 1);
  if (params.get('blitz') === '1') game.mode = 'blitz';
  if (params.get('daily') === '1') {
    // Stage the last leg of today's hunt on the chosen scene.
    const n = SCENES.length;
    const idx = scene - 1;
    game.mode = 'daily';
    game.dailyQueue = [(idx - 2 + n) % n, (idx - 1 + n) % n, idx];
    game.dailyStep = 2;
    game.dailyDate = todayKey();
  }
  // A staged shot is mid-hunt: the clock has started.
  game.started = true;
  const foundCount = Math.min(
    game.scene.differences.length - 1,
    Math.max(0, Number(params.get('found')) || 0),
  );
  for (let i = 0; i < foundCount; i++) game.found.add(game.scene.differences[i].id);
  game.totalFound = foundCount;
  if (params.has('score')) game.score = Number(params.get('score')) || 0;
  if (params.has('time')) {
    game.timeLeft = Math.min(game.scene.seconds, Math.max(1, Number(params.get('time')) || 60));
  }
  if (params.has('combo')) {
    game.combo = Math.max(0, Number(params.get('combo')) || 0);
    game.lastFindAt = performance.now();
  }
  const hintLevel = Number(params.get('hint')) || 0;
  if (hintLevel === 1 || hintLevel === 2) {
    const hiding = game.scene.differences.find((d) => !game.found.has(d.id));
    if (hiding) {
      game.hintTarget = hiding.id;
      game.hintLevel = hintLevel;
      game.hintUntil = performance.now() + 60000;
      game.hintReadyAt = performance.now() + 9000;
    }
  }
  if (params.has('lens')) {
    const [x, y, twin] = params.get('lens').split(',').map(Number);
    game.hover = { x: x || 280, y: y || 210, twin: twin === 1 };
  }
  if (params.has('pop') && foundCount > 0) {
    // Stage the find feedback itself: ring pop, score popup, sparks.
    const diff = game.scene.differences[foundCount - 1];
    const at = performance.now() - 180;
    game.marks.push({
      x: diff.x, y: diff.y, kind: 'found', at, gained: 175,
      bonus: game.mode === 'blitz' ? 3 : 0,
    });
    const colors = ['#2fe8b0', '#ffd34d', '#ff7eb0', '#7ec8f2', '#ffffff'];
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2 + (i % 3) * 0.35;
      const speed = 42 + (i % 4) * 22;
      game.particles.push({
        x: diff.x, y: diff.y, vx: Math.cos(a) * speed,
        vy: Math.sin(a) * speed - 26, at, color: colors[i % colors.length],
      });
    }
  }
  if (params.get('stars') === '1') {
    game.stars = { 0: 3, 1: 3, 2: 2, 3: 3, 4: 2, 5: 1, 6: 2, 7: 1, 8: 2, 9: 1, 10: 1, 11: 2, 12: 1 };
    game.cleared = new Set([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
  }
  if (params.get('menu') === '1') openMenu();
  if (foundCount > 0) {
    renderer.setMessage(`<b>Found!</b> ${remaining(game)} still hiding.`);
  }
}
applyStaging();
if (!location.search) renderer.setMessage(game.scene.intro);

let lastFrame = performance.now();
let lastTickSecond = Infinity;
function frame(now) {
  const dt = Math.min(0.1, (now - lastFrame) / 1000);
  lastFrame = now;
  const wasPlaying = game.phase === 'playing';
  tickClock(game, dt, now);
  if (wasPlaying && game.phase === 'timeup') {
    soundTimeUp();
    renderer.showOverlay(game);
  }
  if (game.phase === 'playing' && game.started && game.timeLeft <= 5.5) {
    const second = Math.ceil(game.timeLeft);
    if (second !== lastTickSecond) { lastTickSecond = second; soundTick(); }
  }
  const dailyLabel = game.mode === 'daily'
    ? `Daily on · ${game.dailyStep + 1}/${game.dailyQueue.length}`
    : `Daily Hunt ${todayKey().slice(5)}`;
  if (els.dailyButton.textContent !== dailyLabel) {
    els.dailyButton.textContent = dailyLabel;
    els.dailyButton.classList.toggle('on', game.mode === 'daily');
  }
  const blitzLabel = game.mode === 'blitz' ? 'Blitz on · +3s/find' : 'Blitz 60s';
  if (els.blitzButton.textContent !== blitzLabel) {
    els.blitzButton.textContent = blitzLabel;
    els.blitzButton.classList.toggle('on', game.mode === 'blitz');
  }
  renderer.draw(game, now, lensOn);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
