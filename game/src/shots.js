// The screenshot scenes behind ?shot=start|play|end. Each one plays the
// real rules forward from a fresh run for a fixed stretch of time, steered
// by a simple autopilot that spells the longest word the board allows, so
// the frame is what a real game looks like and the same seed always gives
// the same frame.
import { STEP } from './tune.js';
import { grabbableTiles, pickLetter, resetRun, stepGame, submitWord } from './cascade.js';
import { WORDS_BY_LENGTH } from './words.js';

const START_SECONDS = 4;
const PLAY_SECONDS = 34;
const END_SPELL_SECONDS = 12;
const END_LIMIT_SECONDS = 300;
const AUTOPILOT_EVERY = 1.6;

/**
 * The longest dictionary word the tiles on the board can spell right now,
 * as the tiles to grab for it, in spelling order. Null when no word fits.
 */
function spellableWord(game) {
  const tiles = grabbableTiles(game);
  const onBoard = {};
  for (const tile of tiles) onBoard[tile.letter] = (onBoard[tile.letter] || 0) + 1;
  for (const word of WORDS_BY_LENGTH) {
    const upper = word.toUpperCase();
    const needed = {};
    let fits = true;
    for (const letter of upper) {
      needed[letter] = (needed[letter] || 0) + 1;
      if ((onBoard[letter] || 0) < needed[letter]) {
        fits = false;
        break;
      }
    }
    if (!fits) continue;
    const used = new Set();
    const grab = [];
    for (const letter of upper) {
      const tile = tiles.find((candidate) => candidate.letter === letter && !used.has(candidate.id));
      if (!tile) {
        fits = false;
        break;
      }
      used.add(tile.id);
      grab.push(tile);
    }
    if (fits) return grab;
  }
  return null;
}

/** One autopilot move: spell the best word on the board, if there is one. */
function autopilotMove(game) {
  const grab = spellableWord(game);
  if (!grab) return;
  for (const tile of grab) pickLetter(game, tile.letter);
  submitWord(game);
}

/**
 * Set `game` to the named scene (start, play or end; any other name is
 * start) and return nothing: the game is left frozen on that frame.
 */
export function stageShot(name, game, seed = 1) {
  resetRun(game, seed);
  if (name !== 'play' && name !== 'end') {
    for (let t = 0; t < START_SECONDS; t += STEP) stepGame(game, STEP);
    game.status = 'title';
    return;
  }
  if (name === 'end') {
    // A run that starts well — a few words spelled — then the player stops
    // keeping up: the rain is fast, the pile wins, and the end screen has
    // a real score on it.
    let sinceMove = 0;
    for (let t = 0; t < END_SPELL_SECONDS; t += STEP) {
      stepGame(game, STEP);
      if (game.status === 'over') return;
      sinceMove += STEP;
      if (sinceMove >= AUTOPILOT_EVERY) {
        sinceMove = 0;
        autopilotMove(game);
      }
    }
    game.level = 8;
    for (let t = 0; t < END_LIMIT_SECONDS; t += STEP) {
      stepGame(game, STEP);
      if (game.status === 'over') break;
    }
    return;
  }
  let sinceMove = 0;
  for (let t = 0; t < PLAY_SECONDS; t += STEP) {
    stepGame(game, STEP);
    if (game.status === 'over') break;
    sinceMove += STEP;
    if (sinceMove >= AUTOPILOT_EVERY) {
      sinceMove = 0;
      autopilotMove(game);
    }
  }
}
