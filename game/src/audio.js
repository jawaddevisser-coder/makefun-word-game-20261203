// Tiny synthesised sound effects: no audio files, just an oscillator.
// The context is created on the player's first key or click, so browsers
// never play anything uninvited.
let context = null;
let muted = false;

export function unlockAudio() {
  try {
    if (!context) context = new (window.AudioContext || window.webkitAudioContext)();
    if (context.state === 'suspended') void context.resume();
  } catch {
    context = null;
  }
}

export function toggleMute() {
  muted = !muted;
  return muted;
}

function tone(freq, seconds, type = 'sine', volume = 0.08, when = 0) {
  if (!context || muted) return;
  try {
    const start = context.currentTime + when;
    const osc = context.createOscillator();
    const gain = context.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(volume, start);
    gain.gain.exponentialRampToValueAtTime(0.001, start + seconds);
    osc.connect(gain);
    gain.connect(context.destination);
    osc.start(start);
    osc.stop(start + seconds + 0.02);
  } catch {
    // Sound is garnish: a failure here must never break the game.
  }
}

export const sfx = {
  pick() {
    tone(660, 0.07, 'triangle', 0.05);
  },
  back() {
    tone(420, 0.06, 'triangle', 0.04);
  },
  good() {
    tone(523, 0.09, 'sine', 0.09);
    tone(659, 0.09, 'sine', 0.09, 0.07);
    tone(784, 0.14, 'sine', 0.1, 0.14);
  },
  bad() {
    tone(196, 0.16, 'sawtooth', 0.05);
    tone(147, 0.2, 'sawtooth', 0.05, 0.08);
  },
  level() {
    tone(392, 0.1, 'square', 0.05);
    tone(523, 0.1, 'square', 0.05, 0.09);
    tone(659, 0.16, 'square', 0.06, 0.18);
  },
  over() {
    tone(330, 0.22, 'sine', 0.09);
    tone(262, 0.22, 'sine', 0.09, 0.18);
    tone(196, 0.36, 'sine', 0.1, 0.36);
  },
};
