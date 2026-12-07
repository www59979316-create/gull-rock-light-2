// art.js — small canvas helpers the three scene paintings share, so the cottage, the
// yard and the lamp room all feel painted by the same hand on the same night.

export function verticalGradient(ctx, w, h, stops) {
  const grad = ctx.createLinearGradient(0, 0, 0, h);
  for (const [at, colour] of stops) grad.addColorStop(at, colour);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);
  return grad;
}

// A halo of light: a radial gradient disc, clipped to the caller's alpha.
export function halo(ctx, x, y, radius, colour, alpha) {
  const grad = ctx.createRadialGradient(x, y, 0, x, y, radius);
  grad.addColorStop(0, colour);
  grad.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = grad;
  ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2);
  ctx.restore();
}

// An ellipse of lamplight lying on a floor.
export function poolOfLight(ctx, x, y, rx, ry, alpha) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = '#f0c67c';
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

// Boards: a flat fill ruled with darker seams. Horizontal seams unless told otherwise.
export function boardFill(ctx, x, y, w, h, base, seam, gap, horizontal = true) {
  ctx.fillStyle = base;
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = seam;
  ctx.lineWidth = 2;
  ctx.beginPath();
  if (horizontal) {
    for (let yy = y + gap; yy < y + h; yy += gap) { ctx.moveTo(x, yy); ctx.lineTo(x + w, yy); }
  } else {
    for (let xx = x + gap; xx < x + w; xx += gap) { ctx.moveTo(xx, y); ctx.lineTo(xx, y + h); }
  }
  ctx.stroke();
}

// One five-pointed star.
export function starPoint(ctx, x, y, r, alpha) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = '#dfe9f7';
  ctx.beginPath();
  for (let i = 0; i < 5; i++) {
    const outer = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
    const inner = outer + Math.PI / 5;
    ctx.lineTo(x + Math.cos(outer) * r, y + Math.sin(outer) * r);
    ctx.lineTo(x + Math.cos(inner) * r * 0.45, y + Math.sin(inner) * r * 0.45);
  }
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

// The night sky's fixed stars — placed by hand, so every frame (and every
// screenshot) shows the same sky.
export const STAR_FIELD = [
  [60, 42, 3], [150, 90, 2], [238, 30, 2.4], [330, 70, 3], [415, 38, 2],
  [505, 84, 2.6], [590, 26, 2], [668, 66, 3], [742, 36, 2.2], [828, 78, 2.8],
  [905, 44, 2], [120, 150, 2], [700, 130, 2], [880, 150, 2.4], [40, 190, 2],
];

export function paintStarField(ctx) {
  for (const [x, y, r] of STAR_FIELD) starPoint(ctx, x, y, r, 0.85);
}

// The sea: a dark fill crossed by short strokes that drift with the seconds.
export function paintSea(ctx, x, y, w, h, t, base, sparkle) {
  ctx.fillStyle = base;
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = sparkle;
  ctx.lineWidth = 2;
  for (let row = 0; row < 5; row++) {
    const yy = y + 12 + row * ((h - 16) / 5);
    ctx.globalAlpha = 0.25 + 0.12 * Math.sin(t * 1.3 + row * 1.7);
    ctx.beginPath();
    for (let xx = x + 6; xx < x + w - 12; xx += 46) {
      const drift = Math.sin(t * 1.1 + xx * 0.05 + row) * 3;
      ctx.moveTo(xx, yy + drift);
      ctx.lineTo(xx + 22, yy + drift);
    }
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
}
