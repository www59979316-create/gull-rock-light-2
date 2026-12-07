// state.js — everything the night remembers, in one plain object, plus the three
// questions the rest of the game asks of it. No DOM, no canvas: pure bookkeeping.

import { STARTING_ITEMS } from './items.js';

// A fresh night on Gull Rock.
export function newGameState() {
  return {
    scene: 'cottage', // 'cottage' | 'yard' | 'lamp'
    satchel: [...STARTING_ITEMS], // item ids Wren is carrying
    held: null, // the item id she has ready in hand, or null
    flags: {
      letterRead: false,
      keyTaken: false,
      cabinetUnlocked: false,
      flaskTaken: false,
      tomasMet: false, // Tomas has been spoken to
      strikerGiven: false, // Tomas has handed over the flint striker
      crankLoose: false, // the well crank turns again
      crankTaken: false,
      doorOpen: false, // the winch has drawn the lighthouse door's bar
      lampLit: false,
      gullMet: false,
      windowLooked: false, // the Petrel has been sighted from the lamp room
    },
    wren: { x: 300, facing: 1, walking: false, goalX: null, onArrive: null, stridePhase: 0 },
    pendingEnd: false, // the lamp is lit; the ending waits on the last line
    finished: false,
    clicks: 0,
    beganAt: Date.now(),
  };
}

export function carrying(state, id) {
  return state.satchel.includes(id);
}

export function pocket(state, id) {
  if (!state.satchel.includes(id)) state.satchel.push(id);
}

export function drop(state, id) {
  state.satchel = state.satchel.filter((held) => held !== id);
  if (state.held === id) state.held = null;
}
