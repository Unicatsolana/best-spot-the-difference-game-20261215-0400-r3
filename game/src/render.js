// Drawing the two boards and keeping the HUD honest.
// Boards are 1120x840 backing pixels for a 560x420 scene. Each scene is
// painted to an offscreen canvas first, so the magnifier lens can crop
// a clean enlarged copy of the art under the cursor.
import { SCENE_W, SCENE_H } from './kit.js';
import { SCENES } from './scenes.js';
import {
  remaining, starsFor, totalStars, accuracy, HINT_STAGES,
  BLITZ_FIND_SECONDS, BLITZ_MAX_SECONDS,
} from './state.js';

const SCALE = 2;
// Lens radius in scene pixels. At 68 the glass still covered the
// cabin door in the cover shot; 56 at 2.4x shows more, hides less.
const LENS_R = 56;
const LENS_ZOOM = 2.4;

function makeOffscreen() {
  const canvas = document.createElement('canvas');
  canvas.width = SCENE_W * SCALE;
  canvas.height = SCENE_H * SCALE;
  return canvas;
}

function foundRing(ctx, diff, pop) {
  const r = diff.r * 0.82 * pop;
  ctx.beginPath(); ctx.arc(diff.x, diff.y, r, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(18,40,34,0.55)'; ctx.lineWidth = 5.5; ctx.stroke();
  ctx.beginPath(); ctx.arc(diff.x, diff.y, r, 0, Math.PI * 2);
  ctx.strokeStyle = '#2fe8b0'; ctx.lineWidth = 3.2; ctx.stroke();
  const bx = diff.x + r * 0.72, by = diff.y - r * 0.72;
  ctx.beginPath(); ctx.arc(bx, by, 8.5, 0, Math.PI * 2);
  ctx.fillStyle = '#2fe8b0'; ctx.fill();
  ctx.strokeStyle = '#12352c'; ctx.lineWidth = 3; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(bx - 4.5, by); ctx.lineTo(bx - 1, by + 4); ctx.lineTo(bx + 5, by - 4.5);
  ctx.stroke();
}

function missedRing(ctx, diff, now) {
  const pulse = 1 + Math.sin(now / 280) * 0.05;
  ctx.save();
  ctx.setLineDash([8, 6]);
  ctx.beginPath(); ctx.arc(diff.x, diff.y, diff.r * 0.85 * pulse, 0, Math.PI * 2);
  ctx.strokeStyle = '#ff6b6b'; ctx.lineWidth = 4; ctx.stroke();
  ctx.restore();
  ctx.beginPath(); ctx.arc(diff.x, diff.y - diff.r * 0.85, 10, 0, Math.PI * 2);
  ctx.fillStyle = '#ff6b6b'; ctx.fill();
  ctx.fillStyle = '#3a1010';
  ctx.font = '800 14px "Avenir Next", "Segoe UI", system-ui, sans-serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('?', diff.x, diff.y - diff.r * 0.85 + 0.5);
}

function hintExact(ctx, diff, now) {
  const phase = (now % 800) / 800;
  for (const offset of [0, 0.5]) {
    const p = (phase + offset) % 1;
    ctx.beginPath(); ctx.arc(diff.x, diff.y, 14 + p * 48, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(255,184,77,${0.9 * (1 - p)})`;
    ctx.lineWidth = 5 - p * 3; ctx.stroke();
  }
  ctx.beginPath(); ctx.arc(diff.x, diff.y, 12, 0, Math.PI * 2);
  ctx.strokeStyle = '#ffb84d'; ctx.lineWidth = 3.5; ctx.stroke();
}

function hintQuadrant(ctx, diff, now) {
  const qx = diff.x < SCENE_W / 2 ? 8 : SCENE_W / 2 + 4;
  const qy = diff.y < SCENE_H / 2 ? 8 : SCENE_H / 2 + 4;
  const qw = SCENE_W / 2 - 12, qh = SCENE_H / 2 - 12;
  const pulse = 0.10 + 0.06 * (0.5 + 0.5 * Math.sin(now / 240));
  ctx.save();
  ctx.beginPath(); ctx.roundRect(qx, qy, qw, qh, 14);
  ctx.fillStyle = `rgba(255,184,77,${pulse})`; ctx.fill();
  ctx.setLineDash([12, 9]);
  ctx.strokeStyle = 'rgba(255,184,77,0.95)'; ctx.lineWidth = 3.5; ctx.stroke();
  ctx.restore();
}

// Wrong-click feedback on the board itself, where the eye already is:
// a cross plus what it cost. Amber when the click landed near a hiding
// difference, red when it was nowhere near one.
function wrongCross(ctx, mark, now) {
  const age = Math.min(1, Math.max(0, (now - mark.at) / 900));
  const s = 13;
  const rgb = mark.close ? '255,184,77' : '255,80,80';
  ctx.strokeStyle = `rgba(${rgb},${1 - age})`;
  ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(mark.x - s, mark.y - s); ctx.lineTo(mark.x + s, mark.y + s);
  ctx.moveTo(mark.x + s, mark.y - s); ctx.lineTo(mark.x - s, mark.y + s);
  ctx.stroke();
  const label = mark.free
    ? (mark.close ? 'close · free miss' : 'free miss')
    : (mark.close ? 'close · −5s' : '−5s');
  ctx.font = '800 17px "Avenir Next", "Segoe UI", system-ui, sans-serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillStyle = `rgba(${rgb},${1 - age * age})`;
  ctx.strokeStyle = `rgba(20,10,10,${0.75 * (1 - age)})`;
  ctx.lineWidth = 4;
  const y = mark.y + 30 + age * 14;
  ctx.strokeText(label, mark.x, y);
  ctx.fillText(label, mark.x, y);
}

function scorePop(ctx, mark, now) {
  const age = Math.min(1, Math.max(0, (now - mark.at) / 950));
  ctx.font = '800 21px "Avenir Next", "Segoe UI", system-ui, sans-serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillStyle = `rgba(47,232,176,${1 - age * age})`;
  ctx.strokeStyle = `rgba(10,30,24,${0.7 * (1 - age)})`;
  ctx.lineWidth = 4;
  const text = mark.bonus ? `+${mark.gained} · +${mark.bonus}s` : `+${mark.gained}`;
  const y = mark.y - 32 - age * 36;
  ctx.strokeText(text, mark.x, y);
  ctx.fillText(text, mark.x, y);
}

function drawParticles(ctx, game, now) {
  for (const p of game.particles) {
    const age = (now - p.at) / 1000;
    if (age < 0 || age > 0.75) continue;
    const x = p.x + p.vx * age;
    const y = p.y + p.vy * age + 130 * age * age;
    ctx.globalAlpha = 1 - age / 0.75;
    ctx.fillStyle = p.color;
    ctx.beginPath(); ctx.arc(x, y, 3.4 * (1 - age * 0.6), 0, Math.PI * 2); ctx.fill();
  }
  ctx.globalAlpha = 1;
}

function drawLens(ctx, offscreen, hover) {
  const { x, y } = hover;
  const srcSize = (LENS_R * 2 * SCALE) / LENS_ZOOM;
  ctx.save();
  ctx.beginPath(); ctx.arc(x, y, LENS_R, 0, Math.PI * 2); ctx.clip();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.drawImage(
    offscreen,
    x * SCALE - srcSize / 2, y * SCALE - srcSize / 2, srcSize, srcSize,
    (x - LENS_R) * SCALE, (y - LENS_R) * SCALE, LENS_R * 2 * SCALE, LENS_R * 2 * SCALE,
  );
  ctx.restore();
  ctx.setTransform(SCALE, 0, 0, SCALE, 0, 0);
  // Glass shading, rim and handle.
  const g = ctx.createRadialGradient(x - 24, y - 26, 8, x, y, LENS_R);
  g.addColorStop(0, 'rgba(255,255,255,0.20)');
  g.addColorStop(0.5, 'rgba(255,255,255,0)');
  g.addColorStop(1, 'rgba(10,20,40,0.18)');
  ctx.beginPath(); ctx.arc(x, y, LENS_R, 0, Math.PI * 2);
  ctx.fillStyle = g; ctx.fill();
  ctx.strokeStyle = '#2b213f'; ctx.lineWidth = 9; ctx.stroke();
  ctx.beginPath(); ctx.arc(x, y, LENS_R - 5, 0, Math.PI * 2);
  ctx.strokeStyle = '#ffb84d'; ctx.lineWidth = 3; ctx.stroke();
  ctx.strokeStyle = '#2b213f'; ctx.lineWidth = 15; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x + LENS_R * 0.68, y + LENS_R * 0.68);
  ctx.lineTo(x + LENS_R * 0.68 + 34, y + LENS_R * 0.68 + 34);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(255,184,77,0.85)'; ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.moveTo(x - 14, y); ctx.lineTo(x - 5, y);
  ctx.moveTo(x + 5, y); ctx.lineTo(x + 14, y);
  ctx.moveTo(x, y - 14); ctx.lineTo(x, y - 5);
  ctx.moveTo(x, y + 5); ctx.lineTo(x, y + 14);
  ctx.stroke();
}

function formatTime(seconds) {
  const total = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, '0')}`;
}

export function createRenderer(els) {
  const offLeft = makeOffscreen();
  const offRight = makeOffscreen();
  let journalKey = '';
  let pipsScene = -1;
  let goalKey = '';

  function drawBoard(canvas, offscreen, game, changed, now, isTwin, lensOn) {
    const octx = offscreen.getContext('2d');
    octx.setTransform(SCALE, 0, 0, SCALE, 0, 0);
    octx.clearRect(0, 0, SCENE_W, SCENE_H);
    game.scene.paint(octx, changed, now / 1000);

    const ctx = canvas.getContext('2d');
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(offscreen, 0, 0);
    ctx.setTransform(SCALE, 0, 0, SCALE, 0, 0);

    for (const diff of game.scene.differences) {
      if (game.found.has(diff.id)) {
        const mark = game.marks.find((m) => m.kind === 'found' && m.x === diff.x && m.y === diff.y);
        let pop = 1;
        if (mark) {
          // Clamp both ends: a frame timestamp can precede the click's
          // performance.now(), and a negative age would shrink the ring
          // radius below zero and throw.
          const age = Math.min(1, Math.max(0, (now - mark.at) / 260));
          pop = Math.max(0.05,
            0.4 + 0.6 * (1 - Math.pow(1 - age, 3)) + Math.sin(age * Math.PI) * 0.16);
        }
        foundRing(ctx, diff, pop);
      } else if (game.phase === 'timeup') {
        missedRing(ctx, diff, now);
      }
    }

    if (game.hintTarget && now < game.hintUntil) {
      const diff = game.scene.differences.find((d) => d.id === game.hintTarget);
      if (diff && !game.found.has(diff.id)) {
        if (game.hintLevel === 1) hintQuadrant(ctx, diff, now);
        else if (game.hintLevel === 2) hintExact(ctx, diff, now);
      }
    }

    drawParticles(ctx, game, now);
    for (const mark of game.marks) {
      if (mark.kind === 'wrong') wrongCross(ctx, mark, now);
      // Points pop on both panels: the ring appears on both, so the
      // score should too, whichever picture was clicked.
      if (mark.kind === 'found') scorePop(ctx, mark, now);
    }

    if (game.reticle && !isTwin) {
      const { x, y } = game.reticle;
      ctx.strokeStyle = '#ffb84d'; ctx.lineWidth = 3.5;
      ctx.beginPath(); ctx.arc(x, y, 22, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(x - 30, y); ctx.lineTo(x - 12, y);
      ctx.moveTo(x + 12, y); ctx.lineTo(x + 30, y);
      ctx.moveTo(x, y - 30); ctx.lineTo(x, y - 12);
      ctx.moveTo(x, y + 12); ctx.lineTo(x, y + 30);
      ctx.stroke();
    }

    // Magnifier on the hovered panel, mirrored marker on the other.
    if (game.hover && game.phase === 'playing') {
      if (game.hover.twin === isTwin) {
        if (lensOn) drawLens(ctx, offscreen, game.hover);
        else {
          ctx.beginPath(); ctx.arc(game.hover.x, game.hover.y, 20, 0, Math.PI * 2);
          ctx.strokeStyle = 'rgba(255,184,77,0.8)'; ctx.lineWidth = 2.6; ctx.stroke();
        }
      } else {
        ctx.beginPath(); ctx.arc(game.hover.x, game.hover.y, 18, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(255,184,77,0.75)'; ctx.lineWidth = 2.6; ctx.stroke();
        ctx.beginPath(); ctx.arc(game.hover.x, game.hover.y, 2.6, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255,184,77,0.9)'; ctx.fill();
      }
    }
  }

  function drawJournal(game) {
    const key = `${game.sceneIndex}|${game.found.size}|${game.phase}`;
    if (key === journalKey) return;
    journalKey = key;
    els.journal.innerHTML = '';
    const foundDiffs = game.scene.differences.filter((d) => game.found.has(d.id));
    if (foundDiffs.length === 0 && game.phase !== 'timeup') {
      const span = document.createElement('span');
      span.className = 'empty';
      span.textContent = 'Found differences will be listed here as you catch the twin lying.';
      els.journal.appendChild(span);
      return;
    }
    const shown = foundDiffs.slice(-4);
    if (foundDiffs.length > shown.length) {
      const more = document.createElement('span');
      more.className = 'chip';
      more.textContent = `+${foundDiffs.length - shown.length} earlier`;
      els.journal.appendChild(more);
    }
    for (const diff of shown) {
      const chip = document.createElement('span');
      chip.className = 'chip';
      chip.textContent = `✓ ${diff.found}`;
      els.journal.appendChild(chip);
    }
    if (game.phase === 'timeup') {
      for (const diff of game.scene.differences) {
        if (game.found.has(diff.id)) continue;
        const chip = document.createElement('span');
        chip.className = 'chip missed';
        chip.textContent = `? ${diff.found}`;
        els.journal.appendChild(chip);
      }
    }
  }

  // The goal strip above the boards: the one line a first-time player
  // reads. It states the count, then tracks progress in place so the
  // boards never jump when the instructions retire.
  function drawGoal(game) {
    if (!els.goalMain || !els.goalSide) return;
    const total = game.scene.differences.length;
    const left = remaining(game);
    const key = `${game.mode}|${game.sceneIndex}|${game.found.size}|${game.started}|${game.phase}|${game.dailyStep}`;
    if (key === goalKey) return;
    goalKey = key;
    if (game.mode === 'daily' && game.phase === 'playing') {
      els.goalMain.innerHTML =
        `DAILY HUNT · <span class="n">${left} still hiding</span> in ${game.scene.name}`;
      els.goalSide.textContent =
        `Scene ${game.dailyStep + 1} of ${game.dailyQueue.length} · same three hunts ` +
        `for everyone today (${game.dailyDate}) · clear all three for your score line`;
      return;
    }
    if (game.mode === 'blitz' && game.phase === 'playing') {
      els.goalMain.innerHTML =
        `BLITZ · <span class="n">${left} still hiding</span> in ${game.scene.name}`;
      els.goalSide.textContent = !game.started
        ? `One 60-second clock for the whole run · every find buys +${BLITZ_FIND_SECONDS} seconds · the clock starts on your first click`
        : `Every find buys +${BLITZ_FIND_SECONDS} seconds · a wrong click costs 5 · clear the scene and the same clock carries on`;
      return;
    }
    if (game.phase === 'cleared' || game.phase === 'finished') {
      els.goalMain.innerHTML = `All <span class="n">${total} differences</span> found in ${game.scene.name}`;
    } else if (game.phase === 'timeup') {
      els.goalMain.innerHTML = `<span class="n">${left} still hiding</span> in ${game.scene.name} — ringed in red below`;
    } else if (game.found.size === 0) {
      els.goalMain.innerHTML =
        `Find <span class="n">${total} differences</span> between the two pictures`;
    } else {
      els.goalMain.innerHTML =
        `${game.found.size} found · <span class="n">${left} still hiding</span> in ${game.scene.name}`;
    }
    els.goalSide.textContent = !game.started
      ? 'Click either picture · the clock starts on your first click · your first miss is free'
      : 'Click either picture · a wrong click costs 5 seconds · Hint glows a quadrant first';
  }

  function draw(game, now, lensOn = true) {
    const twinChanges = new Set(game.scene.differences.map((d) => d.id));
    drawBoard(els.left, offLeft, game, new Set(), now, false, lensOn);
    drawBoard(els.right, offRight, game, twinChanges, now, true, lensOn);

    els.sceneName.textContent =
      `${game.scene.name} · scene ${game.sceneIndex + 1} of ${SCENES.length} · ${game.scene.difficulty}`;
    if (els.remaining) els.remaining.textContent = String(remaining(game));
    els.found.textContent = `${game.found.size} / ${game.scene.differences.length}`;
    els.time.textContent = formatTime(game.timeLeft);
    els.score.textContent = String(game.score);
    const clockTotal = game.mode === 'blitz' ? BLITZ_MAX_SECONDS : game.scene.seconds;
    const fraction = Math.min(1, Math.max(0, game.timeLeft / clockTotal));
    els.timerFill.style.width = `${fraction * 100}%`;
    const low = game.timeLeft <= 20 && game.phase === 'playing' && game.started;
    els.timerBar.classList.toggle('low', low);
    els.statTime.classList.toggle('low', low);

    const streak = now - game.lastFindAt < 7000 ? game.combo + 1 : 0;
    els.combo.textContent = streak >= 2 ? `×${streak}` : '—';
    els.statCombo.classList.toggle('hot', streak >= 2);

    if (els.pips && pipsScene !== game.sceneIndex) {
      pipsScene = game.sceneIndex;
      els.pips.innerHTML = '';
      game.scene.differences.forEach(() => {
        const pip = document.createElement('div');
        pip.className = 'pip';
        els.pips.appendChild(pip);
      });
    }
    [...(els.pips ? els.pips.children : [])].forEach((pip, i) => {
      pip.classList.toggle('on', i < game.found.size);
    });

    const cooldown = Math.ceil((game.hintReadyAt - now) / 1000);
    if (game.phase !== 'playing') {
      els.hintButton.disabled = true;
      els.hintButton.textContent = 'Hint';
    } else if (cooldown > 0) {
      els.hintButton.disabled = true;
      els.hintButton.textContent = `Hint in ${cooldown}s`;
    } else {
      els.hintButton.disabled = false;
      els.hintButton.textContent = game.hintLevel === 1
        ? `Exact rings (−${HINT_STAGES[1].cost})`
        : `Hint (−${HINT_STAGES[0].cost})`;
    }
    els.pauseButton.textContent = game.phase === 'paused' ? 'Resume' : 'Pause';

    [...els.dots.children].forEach((dot, i) => {
      dot.classList.toggle('now', i === game.sceneIndex);
      dot.classList.toggle('done', game.cleared.has(i) && i !== game.sceneIndex);
      dot.textContent = game.cleared.has(i) ? '✓' : String(i + 1);
    });

    drawGoal(game);
    drawJournal(game);
  }

  function setMessage(html, bad = false) {
    els.message.innerHTML = html;
    els.message.classList.toggle('bad', bad);
  }

  function showOverlay(game) {
    const stars = starsFor(game);
    if (game.phase === 'paused') {
      els.overlayStars.textContent = '❚❚';
      els.overlayTitle.textContent = 'Paused';
      els.overlayText.textContent =
        `${remaining(game)} still hiding in ${game.scene.name}. The clock is stopped.`;
      els.overlayScore.textContent = `Score ${game.score} · ${formatTime(game.timeLeft)} left`;
      els.overlayButton.textContent = 'Resume';
    } else if (game.phase === 'finished' && game.mode === 'daily') {
      els.overlayStars.textContent = '★★★';
      els.overlayTitle.textContent = 'Daily Hunt clear!';
      els.overlayText.textContent =
        `Daily Hunt ${game.dailyDate} — all ${game.dailyQueue.length} scenes, ` +
        `${game.totalFound} differences, ${Math.round(accuracy(game) * 100)}% accuracy, ` +
        `${game.totalMistakes} wrong clicks, ${game.totalHints} hints. ` +
        `Same three hunts for everyone today: beat that.`;
      els.overlayScore.textContent = `Daily score ${game.score}`;
      els.overlayButton.textContent = 'Play daily again';
    } else if (game.phase === 'finished') {
      els.overlayStars.textContent = '★★★';
      els.overlayTitle.textContent = 'Every twin caught!';
      els.overlayText.textContent =
        `All ${SCENES.length} scenes cleared — ${game.totalFound} differences, ` +
        `${Math.round(accuracy(game) * 100)}% accuracy, ${game.totalMistakes} wrong clicks, ` +
        `${game.totalHints} hints.`;
      els.overlayScore.textContent =
        `Final score ${game.score} · ${totalStars(game)} of ${SCENES.length * 3} stars`;
      els.overlayButton.textContent = 'Play again';
    } else if (game.phase === 'cleared') {
      els.overlayStars.textContent = '★'.repeat(stars) + '☆'.repeat(3 - stars);
      els.overlayTitle.textContent = `${game.scene.name} clear!`;
      els.overlayText.textContent =
        `${game.found.size} differences, ${game.mistakes} wrong clicks, ${game.hintsUsed} hints.`;
      els.overlayScore.textContent = `Score ${game.score} · time bonus +${game.timeBonus}`;
      els.overlayButton.textContent = 'Next scene';
    } else if (game.phase === 'timeup' && game.mode === 'daily') {
      els.overlayStars.textContent = '☆☆☆';
      els.overlayTitle.textContent = 'Daily Hunt over';
      els.overlayText.textContent =
        `Out of time on scene ${game.dailyStep + 1} of ${game.dailyQueue.length} ` +
        `(${game.scene.name}) — the ones still hiding are ringed in red. ` +
        `Tomorrow brings three new hunts.`;
      els.overlayScore.textContent =
        `Daily score ${game.score} · ${game.totalFound} differences found`;
      els.overlayButton.textContent = 'Daily again';
    } else if (game.phase === 'timeup' && game.mode === 'blitz') {
      els.overlayStars.textContent = '☆☆☆';
      els.overlayTitle.textContent = 'Blitz over';
      els.overlayText.textContent =
        `${game.totalFound} differences found before the clock ran out in ` +
        `${game.scene.name} — the ones still hiding are ringed in red.`;
      els.overlayScore.textContent =
        `Blitz score ${game.score} · ${Math.round(accuracy(game) * 100)}% accuracy`;
      els.overlayButton.textContent = 'Blitz again';
    } else if (game.phase === 'timeup') {
      els.overlayStars.textContent = '☆☆☆';
      els.overlayTitle.textContent = 'Out of time';
      els.overlayText.textContent =
        `${remaining(game)} difference${remaining(game) === 1 ? '' : 's'} still hiding in ` +
        `${game.scene.name} — ringed in red on both pictures, and listed below.`;
      els.overlayScore.textContent = `Score ${game.score}`;
      els.overlayButton.textContent = 'Try this scene again';
    }
    els.overlay.classList.add('show');
  }

  function hideOverlay() {
    els.overlay.classList.remove('show');
  }

  return { draw, setMessage, showOverlay, hideOverlay };
}
