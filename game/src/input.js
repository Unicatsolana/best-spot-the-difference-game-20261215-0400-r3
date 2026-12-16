// Pointer and keyboard input, translated into scene coordinates.
import { SCENE_W, SCENE_H } from './kit.js';

// Where on the 560x420 scene a pointer event landed, on either board.
export function scenePoint(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * SCENE_W,
    y: ((event.clientY - rect.top) / rect.height) * SCENE_H,
  };
}

export function bindBoards(boards, { onMark, onHover }) {
  boards.forEach((canvas, i) => {
    const twin = i === 1;
    canvas.addEventListener('pointerdown', (event) => {
      const point = scenePoint(canvas, event);
      onHover({ ...point, twin });
      onMark(point.x, point.y, canvas);
    });
    canvas.addEventListener('pointermove', (event) => {
      onHover({ ...scenePoint(canvas, event), twin });
    });
    canvas.addEventListener('pointerleave', () => onHover(null));
  });
}

// Arrows steer a ring on the original, Enter marks it.
// H hint, M lens, P pause, R restart, B blitz, D daily hunt,
// N advance after a clear.
export function bindKeys(game, actions) {
  const STEP = 18;
  window.addEventListener('keydown', (event) => {
    if (event.repeat && !event.key.startsWith('Arrow')) return;
    const key = event.key.toLowerCase();
    if (key === 'h') { actions.hint(); return; }
    if (key === 'm') { actions.toggleLens(); return; }
    if (key === 'p' || key === 'escape') { actions.pause(); return; }
    if (key === 'r') { actions.restart(); return; }
    if (key === 'b') { actions.toggleBlitz(); return; }
    if (key === 'd') { actions.toggleDaily(); return; }
    if (key === 'n' && game.phase !== 'playing' && game.phase !== 'paused') {
      actions.advance(); return;
    }
    const moves = {
      arrowleft: [-STEP, 0], arrowright: [STEP, 0],
      arrowup: [0, -STEP], arrowdown: [0, STEP],
    };
    if (moves[key]) {
      event.preventDefault();
      if (!game.reticle) game.reticle = { x: SCENE_W / 2, y: SCENE_H / 2 };
      const [dx, dy] = moves[key];
      const fine = event.shiftKey ? 0.3 : 1;
      game.reticle.x = Math.min(SCENE_W - 8, Math.max(8, game.reticle.x + dx * fine));
      game.reticle.y = Math.min(SCENE_H - 8, Math.max(8, game.reticle.y + dy * fine));
      return;
    }
    if ((key === 'enter' || key === ' ') && game.reticle) {
      event.preventDefault();
      actions.mark(game.reticle.x, game.reticle.y, null);
    }
  });
}
