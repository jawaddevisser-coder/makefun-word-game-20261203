// A small seeded random number generator: the same seed always gives the
// same stream of numbers, which is what makes the screenshot scenes
// repeatable and every run fair to re-play.
export function createSeededRandom(seed) {
  let state = (seed | 0) >>> 0;
  if (state === 0) state = 0x9e3779b9;
  return function nextRandom() {
    state = (state + 0x6d2b79f5) >>> 0;
    let mixed = state;
    mixed = Math.imul(mixed ^ (mixed >>> 15), mixed | 1);
    mixed ^= mixed + Math.imul(mixed ^ (mixed >>> 7), mixed | 61);
    return ((mixed ^ (mixed >>> 14)) >>> 0) / 4294967296;
  };
}

/** Pick one element of `items` with the seeded stream. */
export function pickOne(random, items) {
  return items[Math.floor(random() * items.length)];
}

/** An integer from `min` to `max`, inclusive, from the seeded stream. */
export function pickInt(random, min, max) {
  return min + Math.floor(random() * (max - min + 1));
}
