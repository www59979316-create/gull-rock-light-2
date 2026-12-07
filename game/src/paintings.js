// paintings.js — Gull Rock's three rooms, painted on canvas from the game state:
// a key taken leaves a bare hook, a cabinet opened shows the flask, and a lamp lit
// throws its beam across the room and moves the Petrel past the rocks.

import { PALETTE as P, STAGE_W as W, STAGE_H as H } from './config.js';
import { verticalGradient, halo, poolOfLight, boardFill, paintStarField, paintSea } from './art.js';
import { drawTomas, drawGull } from './character.js';

// ---------------------------------------------------------------- the cottage

export function paintCottage(ctx, state, t) {
  // Board walls above, board floor below.
  boardFill(ctx, 0, 0, W, 432, P.wallBlue, P.wallShadow, 54);
  boardFill(ctx, 0, 432, W, H - 432, P.timberDark, '#2a1d14', 64, false);
  ctx.fillStyle = 'rgba(0,0,0,0.25)';
  ctx.fillRect(0, 428, W, 5);

  // The window, top left: moon, and the sea far below the rock.
  ctx.fillStyle = '#0a1626';
  ctx.fillRect(60, 80, 150, 170);
  paintSea(ctx, 66, 188, 138, 56, t, P.sea, P.seaSparkle);
  ctx.strokeStyle = P.timberDark;
  ctx.lineWidth = 8;
  ctx.strokeRect(60, 80, 150, 170);
  ctx.beginPath(); ctx.moveTo(135, 80); ctx.lineTo(135, 250); ctx.stroke();
  halo(ctx, 102, 118, 26, '#dfe9f7', 0.5);
  ctx.fillStyle = '#e9effa';
  ctx.beginPath(); ctx.arc(102, 118, 15, 0, Math.PI * 2); ctx.fill();

  // The desk, and on it the harbour letter until Wren takes it up.
  ctx.fillStyle = P.timber;
  ctx.fillRect(52, 330, 250, 16);
  ctx.fillRect(62, 346, 14, 92); ctx.fillRect(278, 346, 14, 92);
  ctx.fillStyle = '#31435f';
  ctx.fillRect(94, 300, 46, 30); // a bound logbook, standing on end
  ctx.fillStyle = P.lampAmber;
  ctx.fillRect(94, 312, 46, 4);
  if (!state.flags.letterRead) {
    ctx.save();
    ctx.translate(214, 318); ctx.rotate(-0.06);
    ctx.fillStyle = P.paper;
    ctx.fillRect(-34, -13, 68, 26);
    ctx.strokeStyle = '#8a7a55'; ctx.lineWidth = 1.5; ctx.strokeRect(-34, -13, 68, 26);
    ctx.beginPath(); ctx.moveTo(-34, -13); ctx.lineTo(0, 4); ctx.lineTo(34, -13); ctx.stroke();
    ctx.fillStyle = '#b3402e';
    ctx.beginPath(); ctx.arc(24, 6, 5, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  } else {
    // What was underneath it: the ink pot and a pen.
    ctx.fillStyle = '#10151f';
    ctx.beginPath(); ctx.arc(214, 322, 9, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#3d4b61';
    ctx.fillRect(227, 300, 3, 22);
  }
  // The desk lamp, burning: the warm heart of the room.
  ctx.strokeStyle = '#22252c'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(272, 330); ctx.lineTo(272, 288); ctx.stroke();
  halo(ctx, 272, 278, 66, P.flame, 0.5 + 0.06 * Math.sin(t * 7));
  ctx.fillStyle = P.lampPale;
  ctx.beginPath(); ctx.ellipse(272, 278, 10, 14, 0, 0, Math.PI * 2); ctx.fill();

  // A portrait of the keeper as a young man, centre wall.
  ctx.fillStyle = '#1b2a3f';
  ctx.fillRect(380, 70, 108, 132);
  ctx.strokeStyle = '#8a6a34'; ctx.lineWidth = 6; ctx.strokeRect(380, 70, 108, 132);
  ctx.fillStyle = '#0e1a2a';
  ctx.beginPath(); ctx.arc(434, 124, 22, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.moveTo(402, 202); ctx.quadraticCurveTo(434, 150, 466, 202); ctx.closePath(); ctx.fill();
  ctx.fillStyle = P.lampAmber;
  ctx.fillRect(428, 84, 12, 6); // the little lamp painted in its corner

  // The yard door, centre, and the key hook on the wall beside it.
  ctx.fillStyle = P.timberDark;
  ctx.fillRect(516, 182, 94, 252);
  ctx.strokeStyle = '#241811'; ctx.lineWidth = 4; ctx.strokeRect(516, 182, 94, 252);
  ctx.beginPath();
  ctx.moveTo(516, 262); ctx.lineTo(610, 262);
  ctx.moveTo(516, 348); ctx.lineTo(610, 348);
  ctx.stroke();
  ctx.fillStyle = '#c8cfda';
  ctx.beginPath(); ctx.arc(596, 310, 5, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#c8cfda'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(626, 212); ctx.quadraticCurveTo(638, 204, 638, 218); ctx.stroke();
  if (!state.flags.keyTaken) {
    ctx.strokeStyle = '#d9a84e'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(638, 232, 9, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(644, 239); ctx.lineTo(660, 255);
    ctx.moveTo(654, 249); ctx.lineTo(660, 243);
    ctx.stroke();
    halo(ctx, 642, 238, 20, P.lampAmber, 0.35);
  }

  // The stove with its low fire, and Tomas asleep sitting up beside it.
  ctx.fillStyle = '#22252c';
  ctx.fillRect(652, 326, 64, 102);
  ctx.fillRect(674, 238, 20, 90);
  ctx.fillStyle = '#0c0e12';
  ctx.fillRect(662, 352, 44, 44);
  halo(ctx, 684, 376, 40, P.flame, 0.55 + 0.1 * Math.sin(t * 9 + 1));
  ctx.fillStyle = P.flame;
  ctx.beginPath(); ctx.ellipse(684, 380, 12, 16 + 3 * Math.sin(t * 9), 0, 0, Math.PI * 2); ctx.fill();
  poolOfLight(ctx, 706, 450, 120, 18, 0.16);
  drawTomas(ctx, 748, 452, t);

  // The cabinet, right: shut on its keyhole, or open on the oil flask.
  ctx.fillStyle = P.timber;
  ctx.fillRect(800, 192, 130, 240);
  ctx.strokeStyle = P.timberDark; ctx.lineWidth = 5; ctx.strokeRect(800, 192, 130, 240);
  if (state.flags.cabinetUnlocked) {
    ctx.fillStyle = '#17100b';
    ctx.fillRect(810, 202, 110, 220);
    ctx.fillStyle = P.timberDark;
    ctx.fillRect(810, 296, 110, 6); // the shelf
    if (!state.flags.flaskTaken) {
      ctx.fillStyle = '#7fa6c9';
      ctx.beginPath();
      ctx.moveTo(850, 296); ctx.lineTo(850, 260);
      ctx.quadraticCurveTo(850, 248, 858, 244);
      ctx.lineTo(858, 234); ctx.lineTo(870, 234); ctx.lineTo(870, 244);
      ctx.quadraticCurveTo(878, 248, 878, 260);
      ctx.lineTo(878, 296); ctx.closePath(); ctx.fill();
      ctx.fillStyle = P.lampAmber;
      ctx.fillRect(850, 272, 28, 24);
      halo(ctx, 864, 268, 26, P.lampAmber, 0.3);
    }
    ctx.fillStyle = '#31435f';
    ctx.fillRect(828, 386, 72, 26); // folded charts on the lower shelf
  } else {
    ctx.beginPath(); ctx.moveTo(865, 192); ctx.lineTo(865, 432); ctx.stroke();
    ctx.fillStyle = '#d9a84e';
    ctx.beginPath(); ctx.arc(853, 314, 5, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(877, 314, 5, 0, Math.PI * 2); ctx.fill();
    // The keyhole, shaped for exactly one key.
    ctx.fillStyle = '#14100c';
    ctx.beginPath(); ctx.arc(865, 296, 4, 0, Math.PI * 2); ctx.fill();
    ctx.fillRect(863, 296, 4, 9);
  }
}

// ---------------------------------------------------------------- the yard

export function paintYard(ctx, state, t) {
  verticalGradient(ctx, W, H, [[0, P.skyTop], [0.55, P.skyMid], [1, P.skyLow]]);
  paintStarField(ctx);
  ctx.fillStyle = '#e9effa';
  ctx.beginPath(); ctx.arc(848, 74, 24, 0, Math.PI * 2); ctx.fill();
  halo(ctx, 848, 74, 70, '#dfe9f7', 0.35);

  // Sea below the cliff on the left, and the far headland in it.
  paintSea(ctx, 0, 330, 620, 210, t, P.sea, P.seaSparkle);
  ctx.fillStyle = '#0d2236';
  ctx.beginPath();
  ctx.moveTo(0, 330); ctx.lineTo(180, 306); ctx.lineTo(330, 330); ctx.closePath(); ctx.fill();

  // The cliff top Wren walks.
  ctx.fillStyle = P.cliff;
  ctx.beginPath();
  ctx.moveTo(300, 540); ctx.lineTo(340, 420); ctx.lineTo(960, 400); ctx.lineTo(960, 540);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = P.cliffEdge;
  ctx.beginPath();
  ctx.moveTo(340, 420); ctx.lineTo(960, 400); ctx.lineTo(960, 424); ctx.lineTo(360, 444);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#39445a';
  for (const [x, y, r] of [[420, 486, 20], [520, 478, 16], [640, 470, 19], [740, 462, 15]]) {
    ctx.beginPath(); ctx.ellipse(x, y, r, r * 0.36, 0, 0, Math.PI * 2); ctx.fill();
  }

  // The cottage, left: one warm window, and the door back in.
  ctx.fillStyle = '#1d2f47';
  ctx.fillRect(0, 246, 222, 196);
  ctx.fillStyle = '#131f31';
  ctx.beginPath(); ctx.moveTo(-8, 248); ctx.lineTo(112, 172); ctx.lineTo(232, 248); ctx.closePath(); ctx.fill();
  ctx.fillStyle = P.timberDark;
  ctx.fillRect(30, 318, 64, 124);
  ctx.strokeStyle = '#241811'; ctx.lineWidth = 3; ctx.strokeRect(30, 318, 64, 124);
  ctx.fillStyle = P.lampPale;
  ctx.fillRect(138, 296, 48, 56);
  halo(ctx, 162, 324, 52, P.flame, 0.5);
  ctx.strokeStyle = P.timberDark; ctx.lineWidth = 4; ctx.strokeRect(138, 296, 48, 56);
  ctx.beginPath(); ctx.moveTo(162, 296); ctx.lineTo(162, 352); ctx.stroke();

  // The well, centre: stone ring, posts and gable, rope and bucket.
  ctx.fillStyle = '#57617a';
  ctx.fillRect(402, 392, 120, 64);
  ctx.fillStyle = '#454f66';
  ctx.fillRect(402, 392, 120, 12);
  ctx.fillStyle = '#0a1220';
  ctx.beginPath(); ctx.ellipse(462, 398, 52, 10, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = P.timberDark;
  ctx.fillRect(408, 296, 12, 100); ctx.fillRect(502, 296, 12, 100);
  ctx.beginPath(); ctx.moveTo(400, 298); ctx.lineTo(461, 258); ctx.lineTo(522, 298); ctx.closePath();
  ctx.fillStyle = '#31435f'; ctx.fill();
  ctx.strokeStyle = '#7d6a4a'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(461, 302); ctx.lineTo(461, 370); ctx.stroke();
  ctx.fillStyle = '#6b7889';
  ctx.fillRect(448, 370, 26, 20);
  if (!state.flags.crankTaken) {
    // The crank on the well's flank: orange with rust until the oil, bright after.
    ctx.strokeStyle = state.flags.crankLoose ? '#9aa7ba' : '#8a5a33';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(522, 412); ctx.lineTo(550, 412); ctx.lineTo(550, 390); ctx.lineTo(568, 390);
    ctx.stroke();
    ctx.fillStyle = P.timber;
    ctx.beginPath(); ctx.arc(570, 390, 6, 0, Math.PI * 2); ctx.fill();
    if (!state.flags.crankLoose) {
      ctx.fillStyle = '#a86a35';
      ctx.fillRect(518, 406, 10, 4); ctx.fillRect(544, 396, 8, 4);
    }
  }

  // The gull's post, and the gull.
  ctx.fillStyle = P.timberDark;
  ctx.fillRect(600, 352, 12, 112);
  drawGull(ctx, 606, 352, t, state.flags.gullMet);

  // The lighthouse, right: banded stone, and the lamp chamber at its top.
  ctx.fillStyle = '#8d99ad';
  ctx.beginPath();
  ctx.moveTo(716, 470); ctx.lineTo(736, 118); ctx.lineTo(884, 118); ctx.lineTo(904, 470);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#b3402e';
  ctx.fillRect(734, 208, 152, 44); ctx.fillRect(726, 328, 160, 44);
  ctx.fillStyle = '#0e1a2a';
  ctx.fillRect(792, 148, 36, 44);
  ctx.fillStyle = '#141c29';
  ctx.fillRect(748, 56, 124, 62);
  ctx.strokeStyle = '#22252c'; ctx.lineWidth = 6; ctx.strokeRect(748, 56, 124, 62);
  ctx.beginPath(); ctx.moveTo(738, 56); ctx.lineTo(810, 24); ctx.lineTo(882, 56); ctx.closePath();
  ctx.fillStyle = '#22252c'; ctx.fill();
  if (state.flags.lampLit) {
    halo(ctx, 810, 88, 120, P.lampAmber, 0.8);
    ctx.fillStyle = P.lampPale;
    ctx.beginPath(); ctx.arc(810, 88, 16, 0, Math.PI * 2); ctx.fill();
  } else {
    ctx.fillStyle = '#263650';
    ctx.beginPath(); ctx.arc(810, 88, 12, 0, Math.PI * 2); ctx.fill();
  }

  // The tower door, and the bar across it until the winch draws it back.
  ctx.fillStyle = state.flags.doorOpen ? '#0a0f18' : P.timberDark;
  ctx.fillRect(782, 352, 68, 118);
  ctx.strokeStyle = '#241811'; ctx.lineWidth = 4; ctx.strokeRect(782, 352, 68, 118);
  if (!state.flags.doorOpen) {
    ctx.fillStyle = '#57617a';
    ctx.fillRect(776, 400, 80, 12);
  }
  // The winch housing beside the door; an empty socket, or the crank seated in it.
  ctx.fillStyle = '#39445a';
  ctx.fillRect(866, 400, 28, 28);
  ctx.fillStyle = '#0a0f18';
  ctx.fillRect(874, 408, 12, 12);
  if (state.flags.doorOpen) {
    ctx.strokeStyle = '#9aa7ba'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(880, 414); ctx.lineTo(880, 384); ctx.lineTo(902, 384); ctx.stroke();
    ctx.fillStyle = P.timber;
    ctx.beginPath(); ctx.arc(904, 384, 5, 0, Math.PI * 2); ctx.fill();
  }
}

// ---------------------------------------------------------------- the lamp room

export function paintLampRoom(ctx, state, t) {
  // Iron walls and a riveted floor.
  verticalGradient(ctx, W, H, [[0, '#101c2e'], [0.7, '#1a2c44'], [1, '#0c1420']]);
  ctx.fillStyle = '#141f31';
  ctx.fillRect(0, 428, W, H - 428);
  ctx.strokeStyle = '#0a101c'; ctx.lineWidth = 2;
  for (let x = 60; x < W; x += 90) {
    ctx.beginPath(); ctx.moveTo(x, 428); ctx.lineTo(x - 18, 540); ctx.stroke();
  }
  ctx.fillStyle = '#263650';
  for (const [x, y] of [[120, 470], [330, 500], [560, 462], [800, 505], [905, 466]]) {
    ctx.beginPath(); ctx.arc(x, y, 4, 0, Math.PI * 2); ctx.fill();
  }

  // The great window: sea, black rocks, and the Petrel feeling her way in —
  // close on the rocks while the lamp is dark, past them once it burns.
  ctx.fillStyle = '#0a1626';
  ctx.fillRect(48, 70, 304, 272);
  paintSea(ctx, 54, 246, 292, 90, t, P.sea, P.seaSparkle);
  ctx.fillStyle = '#05080e';
  ctx.beginPath();
  ctx.moveTo(48, 342); ctx.lineTo(118, 266); ctx.lineTo(166, 342); ctx.closePath(); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(148, 342); ctx.lineTo(194, 290); ctx.lineTo(230, 342); ctx.closePath(); ctx.fill();
  const shipX = state.flags.lampLit ? 268 : 96;
  const shipY = state.flags.lampLit ? 250 : 256;
  ctx.fillStyle = '#0b1220';
  ctx.fillRect(shipX, shipY, 52, 12);
  ctx.fillRect(shipX + 24, shipY - 26, 4, 26);
  ctx.beginPath();
  ctx.moveTo(shipX + 26, shipY - 26); ctx.lineTo(shipX + 26, shipY - 4); ctx.lineTo(shipX + 48, shipY - 4);
  ctx.closePath();
  ctx.fillStyle = '#cfd9e8'; ctx.fill();
  ctx.fillStyle = P.lampPale;
  ctx.beginPath(); ctx.arc(shipX + 8, shipY + 4, 3, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#3d5875'; ctx.lineWidth = 10; ctx.strokeRect(48, 70, 304, 272);
  ctx.beginPath(); ctx.moveTo(200, 70); ctx.lineTo(200, 342); ctx.stroke();

  // The great lamp on its pedestal: brasswork, and the lens at its heart.
  ctx.fillStyle = '#39445a';
  ctx.fillRect(452, 326, 96, 112);
  ctx.fillStyle = '#57617a';
  ctx.fillRect(440, 318, 120, 14);
  ctx.fillStyle = '#8a6a34';
  ctx.fillRect(470, 236, 60, 84);
  ctx.strokeStyle = '#5e471f'; ctx.lineWidth = 3; ctx.strokeRect(470, 236, 60, 84);
  if (state.flags.lampLit) {
    const sweep = Math.sin(t * 0.7) * 0.5;
    ctx.save();
    ctx.globalAlpha = 0.28;
    ctx.fillStyle = P.lampPale;
    ctx.beginPath();
    ctx.moveTo(500, 198);
    ctx.lineTo(56, 148 + sweep * 90); ctx.lineTo(56, 298 + sweep * 90);
    ctx.closePath(); ctx.fill();
    ctx.beginPath();
    ctx.moveTo(500, 198);
    ctx.lineTo(944, 118 - sweep * 70); ctx.lineTo(944, 258 - sweep * 70);
    ctx.closePath(); ctx.fill();
    ctx.restore();
    halo(ctx, 500, 198, 150, P.lampAmber, 0.9);
    ctx.fillStyle = '#fff6dd';
    ctx.beginPath(); ctx.ellipse(500, 198, 30, 42, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = P.flame;
    ctx.beginPath(); ctx.ellipse(500, 206, 13, 22, 0, 0, Math.PI * 2); ctx.fill();
  } else {
    ctx.fillStyle = '#1b2f47';
    ctx.beginPath(); ctx.ellipse(500, 198, 30, 42, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#31435f'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.ellipse(500, 198, 30, 42, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(470, 198); ctx.lineTo(530, 198); ctx.stroke();
  }
  ctx.fillStyle = '#22252c';
  ctx.fillRect(462, 144, 76, 12); // cap and vent
  ctx.fillRect(492, 124, 16, 20);

  // The keeper's logbook, open on its stand.
  ctx.fillStyle = P.timberDark;
  ctx.fillRect(724, 344, 12, 96);
  ctx.fillRect(700, 436, 60, 10);
  ctx.save();
  ctx.translate(730, 334); ctx.rotate(-0.16);
  ctx.fillStyle = P.paper;
  ctx.fillRect(-42, -12, 84, 26);
  ctx.strokeStyle = '#8a7a55'; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.moveTo(0, -12); ctx.lineTo(0, 14); ctx.stroke();
  ctx.strokeStyle = '#9a8a68';
  for (const yy of [-5, 2, 9]) {
    ctx.beginPath();
    ctx.moveTo(-36, yy); ctx.lineTo(-6, yy);
    ctx.moveTo(6, yy); ctx.lineTo(36, yy);
    ctx.stroke();
  }
  ctx.restore();

  // The stair hatch, bottom right: the way back down.
  ctx.fillStyle = '#0a0f18';
  ctx.fillRect(836, 400, 94, 68);
  ctx.strokeStyle = '#39445a'; ctx.lineWidth = 4; ctx.strokeRect(836, 400, 94, 68);
  ctx.strokeStyle = '#57617a'; ctx.lineWidth = 3;
  for (const yy of [418, 434, 450]) {
    ctx.beginPath(); ctx.moveTo(844, yy); ctx.lineTo(922, yy); ctx.stroke();
  }

  if (state.flags.lampLit) poolOfLight(ctx, 500, 450, 210, 22, 0.14);
}
