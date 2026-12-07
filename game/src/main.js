// main.js — Gull Rock Light starts here: build the night's state, the speech bar
// and the engine, then either hold a screenshot moment still (?shot=cover|yard|lamp,
// see shots.js) or raise the title card over the waiting cottage.

import { newGameState } from './state.js';
import { Dialogue } from './dialogue.js';
import { Engine } from './engine.js';
import { SHOT_MOMENTS } from './shots.js';

const bar = document.getElementById('dialogue');
const dom = {
  canvas: document.getElementById('scene'),
  chip: document.getElementById('chip'),
  dialogueBar: bar,
  inventory: document.getElementById('inventory'),
  endCard: document.getElementById('endCard'),
  endText: document.getElementById('endText'),
};

const state = newGameState();
const dialogue = new Dialogue(
  bar,
  bar.querySelector('.who'),
  bar.querySelector('.text'),
  document.getElementById('status'),
);
const engine = new Engine(dom, state, dialogue);
engine.run();

const moment = SHOT_MOMENTS[new URLSearchParams(location.search).get('shot')];
if (moment) {
  // A screenshot moment: no title card, the scene held as arranged.
  engine.pose(moment);
  document.title = `Gull Rock Light — ${new URLSearchParams(location.search).get('shot')}`;
} else {
  const titleCard = document.getElementById('titleCard');
  titleCard.style.display = 'flex';
  document.getElementById('beginBtn').addEventListener('click', () => {
    titleCard.style.display = 'none';
    state.beganAt = Date.now();
    dialogue.say([
      'Gull Rock Cottage, an hour before midnight. The great lamp above is dark for the third night running.',
      { who: 'Wren', text: 'Tomas is burning up in his chair, and the Petrel comes at first light. Right. One thing at a time.' },
    ]);
  });
}

document.getElementById('againBtn').addEventListener('click', () => location.reload());
