// hotspots.js — the usable places in the scene. Each hotspot has a hover
// label, a walk-to point for Sari, and a soft glow so it reads as usable
// in a screenshot at a glance.

export const HOTSPOTS = [
  { id: 'menu', label: 'Menu board', x: 108, y: 138, w: 204, h: 206, walkX: 230 },
  { id: 'radio', label: 'Radio', x: 370, y: 324, w: 130, h: 112, walkX: 430 },
  { id: 'drawer', label: 'Cash drawer', x: 544, y: 420, w: 152, h: 96, walkX: 620 },
  { id: 'kettle', label: 'Kettle — still hot', x: 798, y: 296, w: 96, h: 140, walkX: 820 },
  { id: 'cat', label: 'Mochi the cat', x: 196, y: 410, w: 110, h: 76, walkX: 280 },
  { id: 'bimo', label: 'Bimo the courier', x: 952, y: 300, w: 150, h: 230, walkX: 900 },
];

export function hotspotAtPoint(px, py) {
  for (const spot of HOTSPOTS) {
    if (px >= spot.x && px <= spot.x + spot.w && py >= spot.y && py <= spot.y + spot.h) return spot;
  }
  return null;
}

export function drawHotspotGlow(ctx, spot, timeMs) {
  if (!spot) return;
  const pulse = 0.55 + Math.sin(timeMs / 260) * 0.2;
  ctx.save();
  ctx.strokeStyle = `rgba(255, 217, 138, ${pulse})`;
  ctx.lineWidth = 2.5;
  ctx.setLineDash([7, 5]);
  ctx.beginPath();
  ctx.roundRect(spot.x - 5, spot.y - 5, spot.w + 10, spot.h + 10, 10);
  ctx.stroke();
  ctx.restore();
}

export function drawCursorLabel(ctx, spot, px, py) {
  if (!spot) return;
  ctx.font = 'bold 16px Georgia, serif';
  const label = spot.label;
  const w = ctx.measureText(label).width + 22;
  const x = Math.min(Math.max(px - w / 2, 8), 1280 - w - 8);
  const y = Math.max(py - 46, 8);
  ctx.fillStyle = 'rgba(20, 16, 10, 0.88)';
  ctx.beginPath();
  ctx.roundRect(x, y, w, 30, 8);
  ctx.fill();
  ctx.strokeStyle = '#ffd98a';
  ctx.lineWidth = 1.4;
  ctx.stroke();
  ctx.fillStyle = '#ffeec4';
  ctx.textAlign = 'center';
  ctx.fillText(label, x + w / 2, y + 20);
}
