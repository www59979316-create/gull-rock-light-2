// config.js — the stage's measurements and the colours every painting mixes from.

export const STAGE_W = 960;
export const STAGE_H = 540;

// Where feet land when a scene does not name its own floor line.
export const FLOOR_Y = 468;

// Pixels a second. Wren has a ship to save; she does not dawdle.
export const WALK_SPEED = 300;

// Night blues for the world, lamp amber for everything that matters in it.
export const PALETTE = {
  skyTop: '#0a1626',
  skyMid: '#12304d',
  skyLow: '#1d4a66',
  sea: '#14344e',
  seaSparkle: '#2b6a8a',
  cliff: '#2c3542',
  cliffEdge: '#46536a',
  timber: '#5a4030',
  timberDark: '#3c2a1f',
  wallBlue: '#274058',
  wallShadow: '#182a3e',
  lampAmber: '#f0c67c',
  lampPale: '#ffe9bb',
  flame: '#ffb347',
  paper: '#efe6d0',
  oilskin: '#c8873a',
  oilskinDark: '#9a6524',
  skin: '#e8b98d',
  hairBrown: '#4a2f1d',
};
