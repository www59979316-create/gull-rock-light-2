// engine.js — the machinery under the story: the frame loop, Wren's
// walk-there-first movement, pointer and keyboard input, the label chip that
// names whatever the pointer rests on, the satchel strip, scene changes, and
// the ending card.

import { STAGE_W, STAGE_H, FLOOR_Y, WALK_SPEED } from './config.js';
import { SCENES, mismatchLine } from './scenes.js';
import { ITEMS } from './items.js';
import { drawWren } from './character.js';
import { pocket, drop } from './state.js';
import { sound } from './sound.js';

export class Engine {
  constructor(dom, state, dialogue) {
    this.canvas = dom.canvas;
    this.ctx = dom.canvas.getContext('2d');
    this.chipEl = dom.chip;
    this.satchelEl = dom.inventory;
    this.endCard = dom.endCard;
    this.endText = dom.endText;
    this.state = state;
    this.dialogue = dialogue;
    this.hovered = null; // the hotspot under the pointer
    this.frozenChip = null; // { text, x, y } held in place for a screenshot pose
    this.fade = 0; // scene-change fade, 1 down to 0
    this.lastStepAt = 0;
    this.over = false;
    this.api = {
      state,
      say: (lines) => this.dialogue.say(lines),
      give: (id) => { pocket(state, id); this.drawSatchel(); },
      take: (id) => { drop(state, id); this.drawSatchel(); },
      goto: (scene, x) => this.enterScene(scene, x),
    };
    this.listen(dom);
    this.drawSatchel();
  }

  // ------------------------------------------------------------- input

  listen(dom) {
    const locate = (ev) => {
      const box = this.canvas.getBoundingClientRect();
      return {
        x: (ev.clientX - box.left) * (STAGE_W / box.width),
        y: (ev.clientY - box.top) * (STAGE_H / box.height),
        px: ev.clientX - box.left,
        py: ev.clientY - box.top,
      };
    };
    this.canvas.addEventListener('mousemove', (ev) => {
      const at = locate(ev);
      this.hovered = this.hotspotAt(at.x, at.y);
      this.placeChip(at);
    });
    this.canvas.addEventListener('mouseleave', () => {
      this.hovered = null;
      this.placeChip(null);
    });
    this.canvas.addEventListener('click', (ev) => {
      const at = locate(ev);
      this.press(at.x, at.y);
    });
    dom.dialogueBar.addEventListener('click', () => this.dialogue.advance());
    window.addEventListener('keydown', (ev) => {
      if (ev.code === 'Space' || ev.code === 'Enter') {
        if (this.dialogue.advance()) ev.preventDefault();
      } else if (ev.code === 'Escape') {
        this.state.held = null;
        this.drawSatchel();
      } else if (!this.dialogue.busy && (ev.code === 'ArrowLeft' || ev.code === 'ArrowRight')) {
        const step = ev.code === 'ArrowLeft' ? -140 : 140;
        this.sendTo(this.state.wren.x + step, null);
      }
    });
  }

  hotspotAt(x, y) {
    for (const spot of SCENES[this.state.scene].hotspots) {
      if (spot.visible && !spot.visible(this.state)) continue;
      const [hx, hy, hw, hh] = spot.rect;
      if (x >= hx && x <= hx + hw && y >= hy && y <= hy + hh) return spot;
    }
    return null;
  }

  placeChip(at) {
    if (this.frozenChip) {
      this.chipEl.style.display = 'block';
      this.chipEl.textContent = this.frozenChip.text;
      this.chipEl.style.left = `${this.frozenChip.x}px`;
      this.chipEl.style.top = `${this.frozenChip.y}px`;
      return;
    }
    if (!at || !this.hovered || this.dialogue.busy) {
      this.chipEl.style.display = 'none';
      this.canvas.style.cursor = 'default';
      return;
    }
    const spot = this.hovered;
    const held = this.state.held;
    this.chipEl.textContent = held
      ? `Use ${ITEMS[held].name} on ${spot.label(this.state)}`
      : `${spot.verb(this.state)} ${spot.label(this.state)}`;
    this.chipEl.style.display = 'block';
    this.chipEl.style.left = `${at.px + 14}px`;
    this.chipEl.style.top = `${at.py + 16}px`;
    this.canvas.style.cursor = 'pointer';
  }

  // ------------------------------------------------------------- acting

  press(x, y) {
    if (this.over) return;
    if (this.dialogue.busy) { this.dialogue.advance(); return; }
    this.state.clicks++;
    const spot = this.hotspotAt(x, y);
    if (spot) this.sendTo(spot.standX, () => this.actOn(spot));
    else this.sendTo(x, null);
  }

  actOn(spot) {
    const s = this.state;
    if (s.held) {
      const used = spot.useItem ? spot.useItem(s.held, this.api) : false;
      if (used) {
        s.held = null;
        this.drawSatchel();
      } else {
        sound.refused();
        this.dialogue.say([mismatchLine(ITEMS[s.held].name, spot.label(s))]);
      }
    } else {
      spot.use(this.api);
    }
    this.maybeFinish();
  }

  sendTo(x, onArrive) {
    const w = this.state.wren;
    w.goalX = Math.max(36, Math.min(STAGE_W - 36, x));
    w.onArrive = onArrive;
    w.walking = true;
    if (Math.abs(w.goalX - w.x) > 4) w.facing = w.goalX > w.x ? 1 : -1;
  }

  enterScene(scene, x) {
    this.state.scene = scene;
    const w = this.state.wren;
    w.x = x;
    w.goalX = null;
    w.walking = false;
    this.state.held = null;
    this.fade = 1;
    this.drawSatchel();
  }

  maybeFinish() {
    if (!this.state.pendingEnd) return;
    const waitForQuiet = () => {
      if (this.dialogue.busy) { setTimeout(waitForQuiet, 300); return; }
      this.state.pendingEnd = false;
      this.state.finished = true;
      this.over = true;
      const seconds = Math.round((Date.now() - this.state.beganAt) / 1000);
      const clock = `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
      this.endText.textContent =
        `The Petrel is past the rocks and making for the harbour. ` +
        `You lit the light in ${clock}, in ${this.state.clicks} clicks. Tomas is already asleep.`;
      this.endCard.style.display = 'flex';
    };
    setTimeout(waitForQuiet, 600);
  }

  // ------------------------------------------------------------- the satchel

  drawSatchel() {
    const s = this.state;
    this.satchelEl.querySelectorAll('.slot').forEach((el) => el.remove());
    for (const id of s.satchel) {
      const item = ITEMS[id];
      const slot = document.createElement('div');
      slot.className = 'slot' + (s.held === id ? ' selected' : '');
      slot.innerHTML = `${item.icon}<span class="tip">${item.name}</span>`;
      slot.title = item.name;
      slot.addEventListener('click', () => this.pressItem(id));
      this.satchelEl.appendChild(slot);
    }
  }

  pressItem(id) {
    const s = this.state;
    if (this.dialogue.busy) { this.dialogue.advance(); return; }
    if (s.held === id) {
      // Pressing the held item again: put it down and look at it properly.
      s.held = null;
      this.dialogue.say([ITEMS[id].examine]);
    } else {
      s.held = id;
      sound.footstep();
    }
    this.drawSatchel();
  }

  // ------------------------------------------------------------- the loop

  run() {
    let previous = performance.now();
    const frame = (now) => {
      const dt = Math.min(0.05, (now - previous) / 1000);
      previous = now;
      this.update(dt, now);
      this.render(now / 1000);
      this.dialogue.tick(now);
      requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  }

  update(dt, now) {
    const w = this.state.wren;
    if (w.walking && w.goalX !== null) {
      const remaining = w.goalX - w.x;
      const step = WALK_SPEED * dt;
      if (Math.abs(remaining) <= step) {
        w.x = w.goalX;
        w.walking = false;
        w.goalX = null;
        const arrive = w.onArrive;
        w.onArrive = null;
        if (arrive) arrive();
      } else {
        w.x += Math.sign(remaining) * step;
        w.stridePhase += dt * 11;
        if (now - this.lastStepAt > 300) { this.lastStepAt = now; sound.footstep(); }
      }
    }
    if (this.fade > 0) this.fade = Math.max(0, this.fade - dt * 2.2);
  }

  render(t) {
    const { ctx, state } = this;
    const scene = SCENES[state.scene];
    scene.paint(ctx, state, t);
    drawWren(ctx, state.wren.x, scene.floorY ?? FLOOR_Y, state.wren.facing,
      state.wren.stridePhase, state.wren.walking);
    if (this.fade > 0) {
      ctx.fillStyle = `rgba(3,5,10,${this.fade})`;
      ctx.fillRect(0, 0, STAGE_W, STAGE_H);
    }
  }

  // Arrange one still, screenshot-ready moment (see shots.js).
  pose(moment) {
    moment.arrange(this.state, this.api);
    this.drawSatchel();
    if (moment.line) this.dialogue.freeze(moment.line);
    if (moment.chip) this.frozenChip = moment.chip;
    this.placeChip(null);
  }
}
