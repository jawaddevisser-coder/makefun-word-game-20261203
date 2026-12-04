// Everything the player sees: the board, the falling tiles, the side panel
// with score, combo, clock and the word tray, and the title and game-over
// screens. One canvas, no images, no fonts to load.
import {
  BOARD_X,
  COLS,
  COL_WIDTH,
  DANGER_Y,
  FIELD,
  FONT,
  GROUND_Y,
  MIN_WORD,
  PALETTE,
  RUN_SECONDS,
  TILE,
} from './tune.js';
import { comboMultiplier, tileX, trayWord } from './cascade.js';

export const PANEL_X = 836;
export const PANEL_W = FIELD.width - PANEL_X - 24;
export const SUBMIT_RECT = { x: PANEL_X + 16, y: 308, w: PANEL_W - 32, h: 48 };

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function text(ctx, str, x, y, size, color, weight = 600, align = 'left') {
  ctx.fillStyle = color;
  ctx.font = `${weight} ${size}px ${FONT}`;
  ctx.textAlign = align;
  ctx.textBaseline = 'alphabetic';
  ctx.fillText(str, x, y);
}

function clockText(seconds) {
  const total = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, '0')}`;
}

function drawTile(ctx, x, y, letter, fill, edge, glow = false) {
  if (glow) {
    ctx.shadowColor = fill;
    ctx.shadowBlur = 18;
  }
  ctx.fillStyle = edge;
  roundRect(ctx, x + 2, y + 4, TILE, TILE, 12);
  ctx.fill();
  ctx.fillStyle = fill;
  roundRect(ctx, x, y, TILE, TILE, 12);
  ctx.fill();
  ctx.shadowBlur = 0;
  text(ctx, letter, x + TILE / 2, y + TILE / 2 + 17, 44, '#ffffff', 800, 'center');
}

function drawBoard(ctx, game) {
  ctx.fillStyle = PALETTE.board;
  roundRect(ctx, BOARD_X - 16, 36, COLS * COL_WIDTH + 32, GROUND_Y - 36 + 16, 16);
  ctx.fill();
  ctx.strokeStyle = PALETTE.boardEdge;
  ctx.lineWidth = 2;
  ctx.stroke();

  for (let col = 0; col < COLS; col += 1) {
    const x = BOARD_X + col * COL_WIDTH;
    ctx.strokeStyle = '#ffffff10';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x + COL_WIDTH / 2, 44);
    ctx.lineTo(x + COL_WIDTH / 2, GROUND_Y - 6);
    ctx.stroke();
  }

  // The danger line: a pile touching it ends the run.
  const pulse = 0.45 + 0.35 * Math.sin(game.elapsed * 4);
  ctx.strokeStyle = PALETTE.danger;
  ctx.globalAlpha = pulse;
  ctx.setLineDash([12, 8]);
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(BOARD_X - 12, DANGER_Y);
  ctx.lineTo(BOARD_X + COLS * COL_WIDTH + 12, DANGER_Y);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.globalAlpha = 1;
  text(ctx, 'DANGER', BOARD_X + COLS * COL_WIDTH - 6, DANGER_Y - 10, 13, PALETTE.danger, 800, 'right');

  ctx.fillStyle = PALETTE.boardEdge;
  ctx.fillRect(BOARD_X - 16, GROUND_Y, COLS * COL_WIDTH + 32, 6);

  for (const tile of game.tiles) {
    if (tile.state === 'picked' || tile.state === 'gone') continue;
    const x = tileX(tile.col);
    if (tile.state === 'falling') {
      drawTile(ctx, x, tile.y, tile.letter, PALETTE.tileFalling, PALETTE.tileFallingEdge);
    } else {
      drawTile(ctx, x, tile.y, tile.letter, PALETTE.tileLanded, PALETTE.tileLandedEdge);
    }
  }

  for (const particle of game.particles) {
    ctx.globalAlpha = Math.max(0, 1 - particle.age / particle.life);
    ctx.fillStyle = particle.color;
    ctx.fillRect(particle.x - particle.size / 2, particle.y - particle.size / 2, particle.size, particle.size);
  }
  ctx.globalAlpha = 1;
  for (const floater of game.floaters) {
    ctx.globalAlpha = Math.max(0, 1 - floater.age / floater.life);
    text(ctx, floater.text, floater.x, floater.y, 30, PALETTE.gold, 800, 'center');
  }
  ctx.globalAlpha = 1;
}

function drawPanel(ctx, game, best) {
  const x = PANEL_X;
  const w = PANEL_W;
  ctx.fillStyle = PALETTE.panel;
  roundRect(ctx, x, 36, w, GROUND_Y - 36 + 16, 16);
  ctx.fill();
  ctx.strokeStyle = PALETTE.panelEdge;
  ctx.lineWidth = 2;
  ctx.stroke();

  const inner = x + 20;
  text(ctx, 'SCORE', inner, 78, 13, PALETTE.muted, 700);
  text(ctx, String(game.score), inner, 116, 44, PALETTE.text, 800);
  text(ctx, `BEST ${Math.max(best, game.score)}`, inner, 142, 14, PALETTE.muted, 600);

  text(ctx, 'TIME', inner + 190, 78, 13, PALETTE.muted, 700);
  const lowTime = game.timeLeft <= 15;
  text(ctx, clockText(game.timeLeft), inner + 190, 116, 44, lowTime ? PALETTE.danger : PALETTE.text, 800);
  const barW = w - 40;
  ctx.fillStyle = '#0a1120';
  roundRect(ctx, inner, 152, barW, 10, 5);
  ctx.fill();
  ctx.fillStyle = lowTime ? PALETTE.danger : PALETTE.good;
  roundRect(ctx, inner, 152, Math.max(0, (barW * game.timeLeft) / RUN_SECONDS), 10, 5);
  ctx.fill();

  text(ctx, `LEVEL ${game.level}`, inner, 186, 16, PALETTE.text, 700);
  text(ctx, `WORDS ${game.wordsFound}`, inner + barW, 186, 16, PALETTE.muted, 700, 'right');
  text(ctx, `COMBO x${comboMultiplier(game)}  ·  STREAK ${game.streak}`, inner, 210, 16, PALETTE.gold, 700);

  // The word tray: the letters caught so far, waiting for Enter.
  text(ctx, 'YOUR WORD', inner, 244, 13, PALETTE.muted, 700);
  const word = trayWord(game);
  const shake = game.elapsed < game.trayShakeUntil ? Math.sin(game.elapsed * 55) * 6 : 0;
  ctx.fillStyle = PALETTE.wordTray;
  roundRect(ctx, inner + shake, 252, w - 40, 44, 8);
  ctx.fill();
  ctx.strokeStyle = word.length >= MIN_WORD ? PALETTE.good : PALETTE.panelEdge;
  ctx.lineWidth = 2;
  ctx.stroke();
  text(
    ctx,
    word === '' ? 'type letters…' : word,
    inner + 12 + shake,
    283,
    28,
    word === '' ? PALETTE.dim : PALETTE.text,
    800,
  );

  // Submit button (mouse players).
  ctx.fillStyle = word.length >= MIN_WORD ? PALETTE.button : '#2a3d66';
  roundRect(ctx, SUBMIT_RECT.x, SUBMIT_RECT.y, SUBMIT_RECT.w, SUBMIT_RECT.h, 10);
  ctx.fill();
  text(ctx, 'SPELL IT  ⏎', SUBMIT_RECT.x + SUBMIT_RECT.w / 2, SUBMIT_RECT.y + 32, 20,
    word.length >= MIN_WORD ? PALETTE.buttonText : PALETTE.muted, 800, 'center');

  text(ctx, 'LAST WORDS', inner, 384, 13, PALETTE.muted, 700);
  game.foundWords.slice(0, 4).forEach((found, i) => {
    text(ctx, found.toUpperCase(), inner, 410 + i * 24, 18, i === 0 ? PALETTE.gold : PALETTE.text, 700);
  });

  text(ctx, 'HOW TO PLAY', inner, 516, 13, PALETTE.muted, 700);
  const rules = [
    'Letters rain down. Type a letter',
    'or click a tile to catch it.',
    'Spell a real word (3+ letters),',
    'then press Enter to burst it.',
    'Long words (5+) blast tiles',
    'above and below them too.',
    'Streaks raise the combo.',
    'Pile past DANGER, or time out — over.',
  ];
  rules.forEach((line, i) => {
    text(ctx, line, inner, 538 + i * 17, 14, PALETTE.muted, 500);
  });
}

function drawMessage(ctx, game) {
  if (game.elapsed > game.message.until) return;
  const color = game.message.tone === 'good' ? PALETTE.good : game.message.tone === 'bad' ? PALETTE.danger : PALETTE.muted;
  text(ctx, game.message.text, FIELD.width / 2, FIELD.height - 14, 17, color, 700, 'center');
}

function dim(ctx) {
  ctx.fillStyle = '#070d18cc';
  ctx.fillRect(0, 0, FIELD.width, FIELD.height);
}

function drawTitle(ctx, game, best) {
  dim(ctx);
  text(ctx, 'WORD CASCADE', FIELD.width / 2, 190, 84, PALETTE.text, 900, 'center');
  text(ctx, 'HUJAN KATA — catch the falling letters, spell words before the pile hits the top', FIELD.width / 2, 232, 20, PALETTE.gold, 600, 'center');
  const lines = [
    'Letters rain down seven columns. Type a letter — or click a tile — to catch it.',
    'Spell any real English word of 3 letters or more, then press ENTER to burst it.',
    'Words of 5+ letters blast the tiles above and below them. Streaks raise the combo.',
    'The pile must never touch the DANGER line. You have 90 seconds. How many words can you catch?',
  ];
  lines.forEach((line, i) => {
    text(ctx, line, FIELD.width / 2, 300 + i * 30, 19, PALETTE.muted, 500, 'center');
  });
  const pulse = 0.6 + 0.4 * Math.sin(game.elapsed * 3);
  ctx.globalAlpha = pulse;
  text(ctx, 'PRESS ENTER OR CLICK TO PLAY', FIELD.width / 2, 470, 24, PALETTE.good, 800, 'center');
  ctx.globalAlpha = 1;
  if (best > 0) text(ctx, `BEST SCORE ${best}`, FIELD.width / 2, 512, 18, PALETTE.muted, 700, 'center');
  text(ctx, 'Keyboard + mouse  ·  Backspace hands a letter back  ·  P pauses  ·  M mutes', FIELD.width / 2, 560, 15, PALETTE.dim, 500, 'center');
}

function drawOver(ctx, game, best) {
  dim(ctx);
  const headline = game.overReason === 'time' ? "TIME'S UP!" : 'THE PILE HIT THE TOP!';
  text(ctx, headline, FIELD.width / 2, 200, 64, PALETTE.danger, 900, 'center');
  text(ctx, `SCORE  ${game.score}`, FIELD.width / 2, 280, 40, PALETTE.text, 800, 'center');
  text(ctx, `WORDS SPELLED  ${game.wordsFound}      LONGEST WORD  ${game.longestWord ? game.longestWord.toUpperCase() : '—'}`, FIELD.width / 2, 330, 20, PALETTE.muted, 600, 'center');
  text(ctx, `BEST  ${best}`, FIELD.width / 2, 368, 20, PALETTE.gold, 700, 'center');
  if (game.foundWords.length > 0) {
    text(ctx, game.foundWords.slice(0, 6).map((w) => w.toUpperCase()).join('  ·  '), FIELD.width / 2, 410, 18, PALETTE.text, 600, 'center');
  }
  const pulse = 0.6 + 0.4 * Math.sin(game.elapsed * 3);
  ctx.globalAlpha = pulse;
  text(ctx, 'PRESS R OR CLICK TO PLAY AGAIN', FIELD.width / 2, 480, 24, PALETTE.good, 800, 'center');
  ctx.globalAlpha = 1;
}

function drawPaused(ctx) {
  dim(ctx);
  text(ctx, 'PAUSED', FIELD.width / 2, 340, 64, PALETTE.text, 900, 'center');
  text(ctx, 'Press P to keep playing', FIELD.width / 2, 392, 20, PALETTE.muted, 600, 'center');
}

/** Draw the whole game: board, panel, feedback, and any screen overlay. */
export function drawGame(ctx, game, best) {
  ctx.fillStyle = PALETTE.backdrop;
  ctx.fillRect(0, 0, FIELD.width, FIELD.height);
  drawBoard(ctx, game);
  drawPanel(ctx, game, best);
  drawMessage(ctx, game);
  if (game.status === 'title') drawTitle(ctx, game, best);
  else if (game.status === 'over') drawOver(ctx, game, best);
  else if (game.status === 'paused') drawPaused(ctx);
}
