// audio.js — every sound is synthesised with WebAudio; no audio files.
// A soft marimba-like "pop" rewards a find, a low buzz marks a miss,
// and a little arpeggio celebrates finishing a picture pair.

export class SoundBank {
  constructor() {
    this.context = null;
    this.muted = false;
  }

  ensureContext() {
    if (!this.context) {
      const AudioCtor = window.AudioContext || window.webkitAudioContext;
      if (AudioCtor) this.context = new AudioCtor();
    }
    if (this.context && this.context.state === 'suspended') this.context.resume();
    return this.context;
  }

  tone(frequency, { delay = 0, duration = 0.18, type = 'sine', volume = 0.16, slideTo = null } = {}) {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const start = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(frequency, start);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, start + duration);
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(volume, start + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    osc.connect(gain).connect(ctx.destination);
    osc.start(start);
    osc.stop(start + duration + 0.05);
  }

  /** Satisfying two-note pop; pitch climbs with each find in a level. */
  playFind(foundCount) {
    const base = 523 * Math.pow(2, Math.min(foundCount, 10) / 12);
    this.tone(base, { duration: 0.16, type: 'triangle', volume: 0.22 });
    this.tone(base * 1.5, { delay: 0.07, duration: 0.24, type: 'triangle', volume: 0.2 });
    this.tone(base * 2, { delay: 0.14, duration: 0.3, volume: 0.1 });
  }

  playWrong() {
    this.tone(160, { duration: 0.22, type: 'sawtooth', volume: 0.07, slideTo: 110 });
    this.tone(120, { delay: 0.05, duration: 0.22, type: 'square', volume: 0.04, slideTo: 90 });
  }

  playHint() {
    for (let i = 0; i < 4; i++) {
      this.tone(880 * Math.pow(2, i / 6), { delay: i * 0.09, duration: 0.3, volume: 0.07 });
    }
  }

  playClick() {
    this.tone(660, { duration: 0.07, type: 'triangle', volume: 0.08 });
  }

  playTick() {
    this.tone(1046, { duration: 0.06, volume: 0.06 });
  }

  playComplete() {
    [523, 659, 784, 1046, 1318].forEach((freq, i) => {
      this.tone(freq, { delay: i * 0.11, duration: 0.42, type: 'triangle', volume: 0.18 });
    });
  }

  playTimeUp() {
    [392, 330, 262].forEach((freq, i) => {
      this.tone(freq, { delay: i * 0.16, duration: 0.34, type: 'triangle', volume: 0.14 });
    });
  }
}
