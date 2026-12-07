// character.js — the cast, drawn as silhouettes that read across the room: Wren in
// her mustard oilskin and sou'wester, Tomas in his chair under a blanket, and the
// gull on its post, who has seen all this before.

import { PALETTE as P } from './config.js';

// Wren, feet at (x, floorY), a little over a hundred pixels tall. bob drives her
// stride while walking; dir is 1 facing right, -1 facing left.
export function drawWren(ctx, x, floorY, dir, bob, walking) {
  const bounce = walking ? Math.abs(Math.sin(bob)) * 4 : 0;
  ctx.save();
  ctx.translate(x, floorY - bounce);
  ctx.scale(dir, 1);

  // Ground shadow.
  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  ctx.beginPath(); ctx.ellipse(0, 2 + bounce, 20, 5, 0, 0, Math.PI * 2); ctx.fill();

  // Legs mid-stride, boots below.
  const stride = walking ? Math.sin(bob) * 9 : 0;
  ctx.strokeStyle = '#2c3242';
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(-3, -34); ctx.lineTo(-3 + stride, -2);
  ctx.moveTo(4, -34); ctx.lineTo(4 - stride, -2);
  ctx.stroke();
  ctx.fillStyle = '#171a21';
  ctx.fillRect(-9 + stride, -6, 13, 6);
  ctx.fillRect(-1 - stride, -6, 13, 6);

  // The oilskin: a mustard flare with a darker band at the hem.
  ctx.fillStyle = P.oilskin;
  ctx.beginPath();
  ctx.moveTo(-13, -78); ctx.lineTo(13, -78); ctx.lineTo(18, -30); ctx.lineTo(-18, -30);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = P.oilskinDark;
  ctx.fillRect(-18, -38, 36, 8);

  // One arm, and the satchel riding her hip.
  ctx.strokeStyle = P.oilskinDark;
  ctx.lineWidth = 6;
  const swing = walking ? Math.sin(bob) * 5 : 0;
  ctx.beginPath(); ctx.moveTo(10, -72); ctx.lineTo(16, -48 + swing); ctx.stroke();
  ctx.fillStyle = '#6e4f2a';
  ctx.fillRect(10, -46, 15, 12);
  ctx.strokeStyle = '#54391b'; ctx.lineWidth = 2; ctx.strokeRect(10, -46, 15, 12);

  // Face, a fall of hair behind, and the sou'wester on top.
  ctx.fillStyle = P.skin;
  ctx.beginPath(); ctx.arc(0, -90, 11, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = P.hairBrown;
  ctx.beginPath(); ctx.arc(-2, -88, 11, Math.PI, Math.PI * 1.75); ctx.fill();
  ctx.fillRect(-13, -90, 5, 16);
  ctx.fillStyle = P.oilskin;
  ctx.beginPath(); ctx.ellipse(0, -99, 17, 5, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(0, -100, 9, Math.PI, 0); ctx.fill();
  ctx.restore();
}

// Tomas, keeper of Gull Rock these forty years: stool, blanket, beard, cap.
// His chest rises and falls with a feverish patience.
export function drawTomas(ctx, x, floorY, t) {
  const breath = Math.sin(t * 1.4) * 1.5;
  ctx.save();
  ctx.translate(x, floorY);

  ctx.fillStyle = '#3c2a1f';
  ctx.fillRect(-24, -34, 48, 8); // the stool's seat
  ctx.fillRect(-20, -26, 6, 26); ctx.fillRect(14, -26, 6, 26);

  // Blanket over the knees, boots poking out from under it.
  ctx.fillStyle = '#5e3a2e';
  ctx.beginPath();
  ctx.moveTo(-16, -62); ctx.lineTo(18, -62); ctx.lineTo(26, -28); ctx.lineTo(-22, -28);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#171a21';
  ctx.fillRect(-24, -8, 14, 7); ctx.fillRect(12, -8, 14, 7);

  // A torso that leans as it breathes.
  ctx.fillStyle = '#31435f';
  ctx.beginPath();
  ctx.moveTo(-15, -104 + breath); ctx.lineTo(15, -104 + breath);
  ctx.lineTo(17, -60); ctx.lineTo(-17, -60);
  ctx.closePath(); ctx.fill();

  // Beard first, then the cap above it.
  ctx.fillStyle = P.skin;
  ctx.beginPath(); ctx.arc(0, -118 + breath, 13, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#cfd4da';
  ctx.beginPath();
  ctx.moveTo(-10, -110 + breath);
  ctx.quadraticCurveTo(0, -88 + breath, 10, -110 + breath);
  ctx.quadraticCurveTo(0, -102 + breath, -10, -110 + breath);
  ctx.fill();
  ctx.fillStyle = '#22314a';
  ctx.beginPath(); ctx.arc(0, -126 + breath, 13, Math.PI, 0); ctx.fill();
  ctx.fillRect(-16, -128 + breath, 32, 5);
  ctx.restore();
}

// The yard gull, perched at (x, topY). Unmet, it watches Wren; greeted, it turns
// back to the sea — it has made its point.
export function drawGull(ctx, x, topY, t, met) {
  const nod = Math.sin(t * 2.2) * 1.5;
  ctx.save();
  ctx.translate(x, topY + nod);
  ctx.fillStyle = '#e8ecf2';
  ctx.beginPath(); ctx.ellipse(0, -12, 17, 10, -0.15, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(met ? -13 : 12, -22, 7.5, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#c8cfda';
  ctx.beginPath(); ctx.ellipse(3, -14, 12, 6, -0.3, 0, Math.PI * 2); ctx.fill();
  const beakX = met ? -20 : 19;
  ctx.fillStyle = '#e8a33a';
  ctx.beginPath();
  ctx.moveTo(beakX, -22);
  ctx.lineTo(beakX + (met ? -7 : 7), -19);
  ctx.lineTo(beakX, -16);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#14100c';
  ctx.beginPath(); ctx.arc(met ? -15 : 14, -23, 1.6, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#e8a33a'; ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-4, -3); ctx.lineTo(-4, 2);
  ctx.moveTo(5, -3); ctx.lineTo(5, 2);
  ctx.stroke();
  ctx.restore();
}
