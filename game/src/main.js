// Word Cascade boot: the canvas, the loop, keyboard and mouse, and the
// ?shot= scenes the screenshots are taken from. The game itself lives in
// cascade.js; this file only runs it and draws it.
import { BEST_KEY, FIELD, STEP } from './tune.js';
import {
  clearTray,
  createCascade,
  pickLetter,
  pickTileAt,
  resetRun,
  stepGame,
  submitWord,
  takeBackLetter,
  trayIsFull,
} from './cascade.js';
import { drawGame, SUBMIT_RECT } from './draw.js';
import { sfx, toggleMute, unlockAudio } from './audio.js';
import { stageShot } from './shots.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const statusLine = document.getElementById('status');

const params = new URLSearchParams(window.location.search);
const seed = Number.parseInt(params.get('seed') || '1', 10) || 1;
const shot = params.get('shot');
const SHOT_MODE = shot !== null;

const game = createCascade(seed);
let best = 0;
try {
  best = Number.parseInt(window.localStorage.getItem(BEST_KEY) || '0', 10) || 0;
} catch {
  best = 0;
}
let overAt = 0;
let lastStatusText = '';

function saveBest() {
  if (game.score <= best) return;
  best = game.score;
  try {
    window.localStorage.setItem(BEST_KEY, String(best));
  } catch {
    // Best score is a nicety: a browser that blocks storage still plays.
  }
}

function fitCanvas() {
  const scale = Math.min(window.innerWidth / FIELD.width, window.innerHeight / FIELD.height);
  canvas.style.width = `${Math.floor(FIELD.width * scale)}px`;
  canvas.style.height = `${Math.floor(FIELD.height * scale)}px`;
}
window.addEventListener('resize', fitCanvas);
fitCanvas();

function pointInRect(x, y, rect) {
  return x >= rect.x && x <= rect.x + rect.w && y >= rect.y && y <= rect.y + rect.h;
}

function toLogical(event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * FIELD.width,
    y: ((event.clientY - rect.top) / rect.height) * FIELD.height,
  };
}

function startFresh() {
  resetRun(game, seed);
  announce();
}

function announce() {
  const text =
    game.status === 'title'
      ? 'Word Cascade. Press Enter to play.'
      : game.status === 'over'
        ? `Game over. Score ${game.score}. Press R to play again.`
        : game.status === 'paused'
          ? 'Paused.'
          : `Score ${game.score}. ${Math.ceil(game.timeLeft)} seconds left.`;
  if (text !== lastStatusText) {
    lastStatusText = text;
    statusLine.textContent = text;
  }
}

function onWordResult(result) {
  if (!result) return;
  if (result.ok) {
    if (result.levelled) sfx.level();
    else sfx.good();
  } else {
    sfx.bad();
  }
  announce();
}

function handleKey(event) {
  unlockAudio();
  if (event.metaKey || event.ctrlKey || event.altKey) return;
  const key = event.key;
  if (key === 'm' || key === 'M') {
    toggleMute();
    return;
  }
  if (game.status === 'title') {
    if (key === 'Enter' || key === ' ') {
      event.preventDefault();
      startFresh();
      sfx.pick();
    }
    return;
  }
  if (game.status === 'over') {
    if ((key === 'r' || key === 'R' || key === 'Enter') && performance.now() - overAt > 600) {
      startFresh();
      sfx.pick();
    }
    return;
  }
  if (key === 'p' || key === 'P' || key === 'Escape') {
    game.status = game.status === 'paused' ? 'play' : 'paused';
    announce();
    return;
  }
  if (game.status !== 'play') return;
  if (/^[a-zA-Z]$/.test(key)) {
    if (!trayIsFull(game) && pickLetter(game, key)) sfx.pick();
  } else if (key === 'Backspace') {
    event.preventDefault();
    if (takeBackLetter(game)) sfx.back();
  } else if (key === 'Enter') {
    onWordResult(submitWord(game));
  }
}
window.addEventListener('keydown', handleKey);

canvas.addEventListener('pointerdown', (event) => {
  unlockAudio();
  const point = toLogical(event);
  if (game.status === 'title') {
    startFresh();
    sfx.pick();
    return;
  }
  if (game.status === 'over') {
    if (performance.now() - overAt > 600) {
      startFresh();
      sfx.pick();
    }
    return;
  }
  if (game.status !== 'play') return;
  if (pointInRect(point.x, point.y, SUBMIT_RECT)) {
    onWordResult(submitWord(game));
    return;
  }
  if (pickTileAt(game, point.x, point.y)) sfx.pick();
});

// A screenshot scene (?shot=start|play|end) stages the game once, then
// freezes it: the frame a screenshot takes is the staged frame.
if (SHOT_MODE) {
  stageShot(shot, game, seed);
  if (game.status === 'over') saveBest();
  drawGame(ctx, game, best);
  window.__cascadeReady = true;
} else {
  let last = performance.now();
  let accumulator = 0;
  let wasOver = false;
  const frame = (now) => {
    const dt = Math.min(0.1, (now - last) / 1000);
    last = now;
    if (game.status === 'play') {
      accumulator += dt;
      while (accumulator >= STEP) {
        stepGame(game, STEP);
        accumulator -= STEP;
        if (game.status === 'over') break;
      }
    } else {
      game.elapsed += dt;
    }
    if (game.status === 'over' && !wasOver) {
      overAt = performance.now();
      saveBest();
      sfx.over();
      wasOver = true;
    }
    if (game.status !== 'over') wasOver = false;
    drawGame(ctx, game, best);
    announce();
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
  window.__cascadeReady = true;
}
