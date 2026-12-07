// shots.js — the three moments the entry's screenshots are taken from. Each one
// arranges the state a real player would be standing in, holds one line of talk
// open, and pins the pointer's label over a hotspot, so a screenshot is the game
// itself, caught mid-play:
//   cover — the cottage, early: Wren, Tomas, a spoken line, two things carried.
//   yard  — the well, midway: the oil flask held ready over the rusted crank.
//   lamp  — the lamp room, after: the beam sweeping, the ship safe past the rocks.

export const SHOT_MOMENTS = {
  cover: {
    arrange(state) {
      state.scene = 'cottage';
      state.flags.tomasMet = true;
      state.flags.letterRead = true;
      state.flags.keyTaken = true;
      state.satchel = ['letter', 'brassKey'];
      state.wren.x = 468;
      state.wren.facing = 1;
    },
    line: { who: 'Tomas', text: 'The Petrel rounds the point at first light, Wren. That lamp has to burn.' },
    chip: { text: 'Open Cabinet', x: 700, y: 268 },
  },
  yard: {
    arrange(state) {
      state.scene = 'yard';
      state.flags.tomasMet = true;
      state.flags.letterRead = true;
      state.flags.keyTaken = true;
      state.flags.cabinetUnlocked = true;
      state.flags.flaskTaken = true;
      state.flags.strikerGiven = true;
      state.satchel = ['letter', 'brassKey', 'oilFlask'];
      state.held = 'oilFlask';
      state.wren.x = 452;
      state.wren.facing = 1;
    },
    line: 'The crank has not turned in years — rusted stiff. Oil first, muscle second.',
    chip: { text: 'Use Oil Flask on Well Crank', x: 430, y: 348 },
  },
  lamp: {
    arrange(state) {
      state.scene = 'lamp';
      state.flags.tomasMet = true;
      state.flags.letterRead = true;
      state.flags.keyTaken = true;
      state.flags.cabinetUnlocked = true;
      state.flags.flaskTaken = true;
      state.flags.strikerGiven = true;
      state.flags.crankLoose = true;
      state.flags.crankTaken = true;
      state.flags.doorOpen = true;
      state.flags.lampLit = true;
      state.flags.windowLooked = true;
      state.satchel = ['letter', 'brassKey', 'striker'];
      state.wren.x = 372;
      state.wren.facing = 1;
    },
    line: { who: 'Wren', text: 'She is past the rocks. She is safe.' },
    chip: { text: 'Look through Window', x: 216, y: 168 },
  },
};
