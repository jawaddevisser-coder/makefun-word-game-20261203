// Word Cascade: the falling-letter game itself. Letters rain down seven
// columns and pile up; the player grabs letters to spell words, and every
// valid word bursts its tiles off the board. The pile touching the danger
// line, or the 90-second clock running out, ends the run.
import {
  BLAST_MIN,
  BOARD_X,
  COLS,
  COL_WIDTH,
  DANGER_Y,
  GROUND_Y,
  LETTER_BAG,
  MAX_LEVEL,
  MAX_WORD,
  MIN_WORD,
  RUN_SECONDS,
  SCORE,
  SPAWN,
  TILE,
  TILE_GAP,
  WORDS_PER_LEVEL,
} from './tune.js';
import { createSeededRandom, pickOne } from './rng.js';
import { isWord } from './words.js';

const STACK_STEP = TILE + TILE_GAP;

/** The x of a tile's left edge in column `col`. */
export function tileX(col) {
  return BOARD_X + col * COL_WIDTH + (COL_WIDTH - TILE) / 2;
}

/** A fresh run: tiles, tray, score, clock and feedback, all empty. */
export function createCascade(seed = 1) {
  const game = {
    seed,
    random: createSeededRandom(seed),
    status: 'title',
    overReason: null,
    tiles: [],
    tray: [],
    particles: [],
    floaters: [],
    score: 0,
    streak: 0,
    level: 1,
    wordsFound: 0,
    longestWord: '',
    foundWords: [],
    timeLeft: RUN_SECONDS,
    elapsed: 0,
    spawnTimer: 0.6,
    nextTileId: 1,
    message: { text: 'Type letters to catch them — Enter spells the word', tone: 'info', until: 0 },
    trayShakeUntil: 0,
  };
  return game;
}

/** Start a fresh run from the title screen (or restart after game over). */
export function resetRun(game, seed = game.seed) {
  game.seed = seed;
  game.random = createSeededRandom(seed);
  game.status = 'play';
  game.overReason = null;
  game.tiles = [];
  game.tray = [];
  game.particles = [];
  game.floaters = [];
  game.score = 0;
  game.streak = 0;
  game.level = 1;
  game.wordsFound = 0;
  game.longestWord = '';
  game.foundWords = [];
  game.timeLeft = RUN_SECONDS;
  game.elapsed = 0;
  game.spawnTimer = 0.6;
  game.nextTileId = 1;
  setMessage(game, 'Catch falling letters — spell a word of 3 or more', 'info');
}

/** The word the player is spelling right now. */
export function trayWord(game) {
  return game.tray.map((tile) => tile.letter).join('');
}

/** The score multiplier from the current streak of valid words. */
export function comboMultiplier(game) {
  return 1 + Math.min(game.streak, SCORE.maxMultiplier - 1);
}

function setMessage(game, text, tone) {
  game.message = { text, tone, until: game.elapsed + 2.4 };
}

function landedInColumn(game, col) {
  return game.tiles.filter((tile) => tile.col === col && tile.state === 'landed');
}

/** Where a falling tile in `col` comes to rest, given the pile so far. */
function restY(game, col) {
  return GROUND_Y - TILE - landedInColumn(game, col).length * STACK_STEP;
}

function spawnLetter(game) {
  const col = Math.floor(game.random() * COLS);
  const letter = pickOne(game.random, LETTER_BAG);
  game.tiles.push({
    id: game.nextTileId,
    letter,
    col,
    y: DANGER_Y - TILE - 24,
    state: 'falling',
  });
  game.nextTileId += 1;
}

function fallSpeed(game) {
  return SPAWN.startSpeed * Math.pow(SPAWN.speedPerLevel, game.level - 1);
}

function spawnInterval(game) {
  return Math.max(
    SPAWN.minInterval,
    SPAWN.startInterval * Math.pow(SPAWN.intervalPerLevel, game.level - 1),
  );
}

function burstAt(game, x, y, color, count) {
  for (let i = 0; i < count; i += 1) {
    const angle = game.random() * Math.PI * 2;
    const speed = 60 + game.random() * 240;
    game.particles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 60,
      life: 0.55 + game.random() * 0.35,
      age: 0,
      size: 5 + game.random() * 9,
      color,
    });
  }
}

function burstTile(game, tile, color) {
  burstAt(game, tileX(tile.col) + TILE / 2, tile.y + TILE / 2, color, 14);
}

function endRun(game, reason) {
  game.status = 'over';
  game.overReason = reason;
  game.tray = [];
}

/** Advance the run by `dt` seconds: rain, landings, clock, particles. */
export function stepGame(game, dt) {
  if (game.status !== 'play') return;
  game.elapsed += dt;
  game.timeLeft -= dt;
  if (game.timeLeft <= 0) {
    game.timeLeft = 0;
    endRun(game, 'time');
    return;
  }

  game.spawnTimer -= dt;
  if (game.spawnTimer <= 0) {
    game.spawnTimer = spawnInterval(game);
    spawnLetter(game);
  }

  const speed = fallSpeed(game);
  for (const tile of game.tiles) {
    if (tile.state !== 'falling') continue;
    tile.y += speed * dt;
    const floor = restY(game, tile.col);
    if (tile.y >= floor) {
      tile.y = floor;
      tile.state = 'landed';
      if (tile.y < DANGER_Y) {
        endRun(game, 'pile');
        return;
      }
    }
  }

  for (const particle of game.particles) {
    particle.age += dt;
    particle.x += particle.vx * dt;
    particle.y += particle.vy * dt;
    particle.vy += 420 * dt;
  }
  game.particles = game.particles.filter((particle) => particle.age < particle.life);
  for (const floater of game.floaters) {
    floater.age += dt;
    floater.y -= 42 * dt;
  }
  game.floaters = game.floaters.filter((floater) => floater.age < floater.life);
}

/** Tiles the player can still grab: falling or landed, never already picked. */
export function grabbableTiles(game) {
  return game.tiles.filter((tile) => tile.state === 'falling' || tile.state === 'landed');
}

/** Take a tile off the board into the word tray. */
function grabTile(game, tile) {
  if (tile.state === 'landed') {
    // The pile above it drops one step to close the gap.
    for (const other of game.tiles) {
      if (other.col === tile.col && other.state === 'landed' && other.y < tile.y) {
        other.y += STACK_STEP;
      }
    }
  }
  tile.prevState = tile.state;
  tile.state = 'picked';
  game.tray.push(tile);
}

/** The lowest grabbable tile carrying `letter`, landed first, else falling. */
export function pickLetter(game, letter) {
  if (game.status !== 'play') return false;
  const upper = letter.toUpperCase();
  const candidates = grabbableTiles(game).filter((tile) => tile.letter === upper);
  if (candidates.length === 0) return false;
  candidates.sort((a, b) => {
    if (a.state !== b.state) return a.state === 'landed' ? -1 : 1;
    return b.y - a.y;
  });
  grabTile(game, candidates[0]);
  return true;
}

/** Grab the tile at logical point (`x`, `y`), if one is there. */
export function pickTileAt(game, x, y) {
  if (game.status !== 'play') return false;
  const hits = grabbableTiles(game).filter(
    (tile) => x >= tileX(tile.col) && x <= tileX(tile.col) + TILE && y >= tile.y && y <= tile.y + TILE,
  );
  if (hits.length === 0) return false;
  hits.sort((a, b) => b.y - a.y);
  grabTile(game, hits[0]);
  return true;
}

/** Hand the last tray letter back to the board; it drops and lands again. */
export function takeBackLetter(game) {
  if (game.status !== 'play') return false;
  const tile = game.tray.pop();
  if (!tile) return false;
  tile.state = 'falling';
  return true;
}

/** Send every tray letter back to the board. */
export function clearTray(game) {
  while (game.tray.length > 0) takeBackLetter(game);
}

function blastNeighbours(game, spent) {
  const extra = [];
  for (const tile of spent) {
    for (const other of game.tiles) {
      if (
        other.col === tile.col &&
        other.state === 'landed' &&
        Math.abs(other.y - tile.y) === STACK_STEP
      ) {
        extra.push(other);
      }
    }
  }
  for (const tile of extra) {
    tile.state = 'gone';
    burstTile(game, tile, '#ffd166');
    // The pile above a blasted tile drops to close the gap.
    for (const other of game.tiles) {
      if (other.col === tile.col && other.state === 'landed' && other.y < tile.y) {
        other.y += STACK_STEP;
      }
    }
  }
  game.tiles = game.tiles.filter((tile) => tile.state !== 'gone');
  return extra.length;
}

/** Spell the tray word: score it when it is a real word, else hand it back. */
export function submitWord(game) {
  if (game.status !== 'play') return null;
  const word = trayWord(game);
  if (word.length === 0) return null;
  if (word.length < MIN_WORD) {
    setMessage(game, `"${word}" is too short — words need ${MIN_WORD} letters`, 'bad');
    game.trayShakeUntil = game.elapsed + 0.45;
    return { ok: false, word, reason: 'short' };
  }
  if (!isWord(word)) {
    setMessage(game, `"${word}" is not in the word list — try another`, 'bad');
    game.trayShakeUntil = game.elapsed + 0.45;
    game.streak = 0;
    clearTray(game);
    return { ok: false, word, reason: 'invalid' };
  }

  const multiplier = comboMultiplier(game);
  const points = word.length * word.length * SCORE.perLetterSquared * multiplier;
  game.score += points;
  game.streak += 1;
  game.wordsFound += 1;
  if (word.length > game.longestWord.length) game.longestWord = word;
  game.foundWords.unshift(word);
  if (game.foundWords.length > 6) game.foundWords.pop();

  const spent = [...game.tray];
  game.tray = [];
  for (const tile of spent) {
    burstTile(game, tile, tile.state === 'picked' ? '#ffb703' : '#2ec4b6');
  }
  game.tiles = game.tiles.filter((tile) => tile.state !== 'picked');
  let blasted = 0;
  if (word.length >= BLAST_MIN) blasted = blastNeighbours(game, spent);

  const middle = spent[Math.floor(spent.length / 2)];
  game.floaters.push({
    x: tileX(middle.col) + TILE / 2,
    y: middle.y,
    text: `+${points}`,
    age: 0,
    life: 1.1,
  });

  let levelled = false;
  if (game.wordsFound % WORDS_PER_LEVEL === 0 && game.level < MAX_LEVEL) {
    game.level += 1;
    levelled = true;
  }
  const blastNote = blasted > 0 ? ` Blast clears ${blasted} more!` : '';
  setMessage(
    game,
    levelled
      ? `Level ${game.level}! The rain falls faster.${blastNote}`
      : `"${word}" — ${points} points${multiplier > 1 ? ` (combo x${multiplier})` : ''}!${blastNote}`,
    'good',
  );
  return { ok: true, word, points, multiplier, blasted, levelled };
}

/** True when the tray already holds the longest word the rain can spell. */
export function trayIsFull(game) {
  return game.tray.length >= MAX_WORD;
}
