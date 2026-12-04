// Every tuning number and colour for Word Cascade, in one place.
// The playfield is a fixed 1280x720 logical area; the renderer scales it to
// the window, so no rule below depends on the screen size.
export const FIELD = { width: 1280, height: 720 };

// The board: 7 columns of falling letter tiles on the left, a side panel
// with the score, the word tray and the rules on the right.
export const COLS = 7;
export const TILE = 88;
export const TILE_GAP = 4;
export const COL_WIDTH = 108;
export const BOARD_X = 48;
export const GROUND_Y = 648;
export const DANGER_Y = 118;

// The simulation's fixed step, in seconds: 60 updates a second whatever
// the display's rate.
export const STEP = 1 / 60;

// A run lasts 90 seconds, or ends early when a column pile touches the
// danger line.
export const RUN_SECONDS = 90;
export const MIN_WORD = 3;
export const MAX_WORD = 8;
export const BLAST_MIN = 5;
export const WORDS_PER_LEVEL = 5;
export const MAX_LEVEL = 12;

export const SPAWN = {
  startInterval: 0.85,
  intervalPerLevel: 0.93,
  minInterval: 0.32,
  startSpeed: 58,
  speedPerLevel: 1.09,
};

export const SCORE = {
  // A word of length L pays L*L*10, times the combo multiplier.
  perLetterSquared: 10,
  maxMultiplier: 5,
};

// A bag of letters weighted by English frequency: drawing from it keeps
// common letters common and rare letters rare.
export const LETTER_BAG =
  'EEEEEEEEEEEEAAAAAAAAAIIIIIIIIIOOOOOOOONNNNNNRRRRRRTTTTTTLLLLSSSSUUUUDDDDGGGBBCCMMPPFFHHVVWWYYKJXQZ';

export const PALETTE = {
  backdrop: '#0d1526',
  board: '#111c33',
  boardEdge: '#22345c',
  panel: '#16233d',
  panelEdge: '#2a3d66',
  text: '#f2f5fb',
  muted: '#93a3c4',
  dim: '#5d6f92',
  tileFalling: '#2ec4b6',
  tileFallingEdge: '#1a8a80',
  tileLanded: '#3d6fd1',
  tileLandedEdge: '#2a4d94',
  tilePicked: '#ffb703',
  tilePickedEdge: '#c78d00',
  danger: '#ef476f',
  dangerSoft: '#ef476f33',
  good: '#06d6a0',
  gold: '#ffd166',
  wordTray: '#0a1120',
  button: '#06d6a0',
  buttonText: '#06231b',
};

export const FONT = 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';

/** Where the best score is kept between visits (this browser only). */
export const BEST_KEY = 'word-cascade.best';
