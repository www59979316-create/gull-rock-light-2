// dialogue.js — the speech bar: lines wait in a queue and are spoken one at a time,
// letter by letter. A click (or Space) first completes the line being spoken, then
// lets the next one through.

const MS_PER_LETTER = 14;

export class Dialogue {
  constructor(bar, whoEl, textEl, statusEl) {
    this.bar = bar;
    this.whoEl = whoEl;
    this.textEl = textEl;
    this.statusEl = statusEl;
    this.waiting = [];
    this.speaking = null; // the line on the bar right now
    this.revealed = 0; // letters of it shown so far
    this.lastRevealAt = 0;
    this.whenDrained = null; // one-shot callback for an emptied queue
  }

  get busy() {
    return this.speaking !== null;
  }

  // Accept lines as strings (narration) or { who, text } (speech).
  say(lines) {
    const list = Array.isArray(lines) ? lines : [lines];
    for (const line of list) {
      this.waiting.push(typeof line === 'string' ? { who: '', text: line } : line);
    }
    if (!this.speaking) this.step();
  }

  step() {
    this.speaking = this.waiting.shift() ?? null;
    this.revealed = 0;
    this.lastRevealAt = 0;
    if (this.speaking) {
      this.bar.style.display = 'block';
      this.whoEl.textContent = this.speaking.who;
      this.textEl.textContent = '';
      this.statusEl.textContent = `${this.speaking.who}: ${this.speaking.text}`;
    } else {
      this.bar.style.display = 'none';
      const done = this.whenDrained;
      this.whenDrained = null;
      if (done) done();
    }
  }

  // Move the talk along. True when the click belonged to the talk.
  advance() {
    if (!this.speaking) return false;
    if (this.revealed < this.speaking.text.length) {
      this.revealed = this.speaking.text.length;
      this.textEl.textContent = this.speaking.text;
    } else {
      this.step();
    }
    return true;
  }

  // The render loop's share: let out a few more letters.
  tick(now) {
    if (!this.speaking || this.revealed >= this.speaking.text.length) return;
    if (!this.lastRevealAt) this.lastRevealAt = now;
    const fresh = Math.floor((now - this.lastRevealAt) / MS_PER_LETTER);
    if (fresh > 0) {
      this.revealed = Math.min(this.speaking.text.length, this.revealed + fresh);
      this.lastRevealAt = now;
      this.textEl.textContent = this.speaking.text.slice(0, this.revealed);
    }
  }

  // Hold one line open, complete, indefinitely — the screenshot poses use this.
  freeze(line) {
    this.waiting = [];
    this.speaking = typeof line === 'string' ? { who: '', text: line } : line;
    this.revealed = this.speaking.text.length;
    this.bar.style.display = 'block';
    this.whoEl.textContent = this.speaking.who;
    this.textEl.textContent = this.speaking.text;
  }
}
