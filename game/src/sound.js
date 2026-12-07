// sound.js — the game's small noises, synthesized on the spot with WebAudio: no
// audio files, nothing to load. The context wakes on the first user gesture and
// stays politely silent wherever the browser refuses it one.

let shared = null;

function context() {
  if (shared) return shared;
  try {
    shared = new (window.AudioContext || window.webkitAudioContext)();
  } catch {
    shared = null;
  }
  return shared;
}

function blip(freq, delay, length, wave = 'sine', volume = 0.06) {
  const ac = context();
  if (!ac) return;
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  const start = ac.currentTime + delay;
  osc.type = wave;
  osc.frequency.value = freq;
  amp.gain.setValueAtTime(volume, start);
  amp.gain.exponentialRampToValueAtTime(0.0001, start + length);
  osc.connect(amp);
  amp.connect(ac.destination);
  osc.start(start);
  osc.stop(start + length);
}

export const sound = {
  footstep() { blip(140 + Math.random() * 30, 0, 0.05, 'triangle', 0.015); },
  taken() { blip(520, 0, 0.09); blip(780, 0.07, 0.12); },
  unlatched() { blip(220, 0, 0.06, 'square', 0.04); blip(440, 0.06, 0.1, 'square', 0.04); },
  refused() { blip(160, 0, 0.14, 'sawtooth', 0.03); },
  gullCry() { blip(880, 0, 0.08, 'sawtooth', 0.04); blip(660, 0.09, 0.12, 'sawtooth', 0.04); },
  struck() { blip(1200, 0, 0.05, 'square', 0.05); blip(300, 0.03, 0.2, 'sawtooth', 0.04); },
  litChime() { blip(392, 0, 0.3); blip(523, 0.12, 0.3); blip(659, 0.24, 0.5); },
};
