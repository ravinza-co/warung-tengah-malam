// scene-paint.js — paints the warung at midnight: rain, warm lamp light,
// the stall, counter props and wet-street reflections. Everything is drawn
// with canvas shapes and gradients; no image files, no network.

export const VIEW = { width: 1280, height: 720, sceneBottom: 560 };

function verticalGradient(ctx, x, y, w, h, stops) {
  const g = ctx.createLinearGradient(x, y, x, y + h);
  for (const [at, color] of stops) g.addColorStop(at, color);
  ctx.fillStyle = g;
  ctx.fillRect(x, y, w, h);
}

function roundedRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export function paintNightSky(ctx, dawn) {
  if (dawn) {
    verticalGradient(ctx, 0, 0, VIEW.width, VIEW.sceneBottom, [
      [0, '#2c3e63'], [0.45, '#7d6a8f'], [0.75, '#e8a06a'], [1, '#f7c873'],
    ]);
    // rising sun glow behind the rooftops
    const sun = ctx.createRadialGradient(980, 430, 10, 980, 430, 320);
    sun.addColorStop(0, 'rgba(255,214,140,0.85)');
    sun.addColorStop(1, 'rgba(255,214,140,0)');
    ctx.fillStyle = sun;
    ctx.fillRect(0, 0, VIEW.width, VIEW.sceneBottom);
  } else {
    verticalGradient(ctx, 0, 0, VIEW.width, VIEW.sceneBottom, [
      [0, '#0a1024'], [0.55, '#14213f'], [1, '#1d2c4a'],
    ]);
    ctx.fillStyle = '#e9edf7';
    ctx.beginPath();
    ctx.arc(1140, 78, 26, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#14213f';
    ctx.beginPath();
    ctx.arc(1152, 70, 22, 0, Math.PI * 2);
    ctx.fill();
  }
  // distant rooftops silhouette
  ctx.fillStyle = dawn ? '#3a3350' : '#0c1526';
  ctx.beginPath();
  ctx.moveTo(0, 300);
  ctx.lineTo(90, 300); ctx.lineTo(90, 262); ctx.lineTo(190, 262); ctx.lineTo(190, 300);
  ctx.lineTo(1080, 300); ctx.lineTo(1080, 250); ctx.lineTo(1190, 250); ctx.lineTo(1190, 300);
  ctx.lineTo(1280, 300); ctx.lineTo(1280, VIEW.sceneBottom); ctx.lineTo(0, VIEW.sceneBottom);
  ctx.closePath();
  ctx.fill();
}

export function paintRain(ctx, timeMs, dawn) {
  if (dawn) return;
  ctx.strokeStyle = 'rgba(170,200,240,0.35)';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  for (let i = 0; i < 90; i++) {
    const x = ((i * 149 + Math.floor(timeMs / 9)) % 1320) - 20;
    const y = ((i * 83 + Math.floor(timeMs / 4)) % 580) - 10;
    ctx.moveTo(x, y);
    ctx.lineTo(x - 5, y + 16);
  }
  ctx.stroke();
}

export function paintWarungStall(ctx, dawn) {
  // stall posts and roof — the warm focal point of the scene
  ctx.fillStyle = '#4a3220';
  ctx.fillRect(330, 210, 16, 290);
  ctx.fillRect(934, 210, 16, 290);
  ctx.fillStyle = '#6d3b22';
  ctx.beginPath();
  ctx.moveTo(290, 215); ctx.lineTo(640, 120); ctx.lineTo(990, 215);
  ctx.lineTo(950, 238); ctx.lineTo(640, 152); ctx.lineTo(330, 238);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#8a4f2a';
  ctx.beginPath();
  ctx.moveTo(290, 215); ctx.lineTo(640, 120); ctx.lineTo(990, 215); ctx.lineTo(640, 168);
  ctx.closePath();
  ctx.fill();
  // banner with the warung name
  ctx.fillStyle = '#f3e3bb';
  roundedRect(ctx, 500, 168, 280, 44, 8);
  ctx.fill();
  ctx.fillStyle = '#7a2d1d';
  ctx.font = 'bold 25px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('WARUNG NARA', 640, 198);
  // back wall glow from the hanging lamp
  const glow = ctx.createRadialGradient(640, 260, 20, 640, 300, 430);
  glow.addColorStop(0, dawn ? 'rgba(255,220,150,0.35)' : 'rgba(255,196,96,0.5)');
  glow.addColorStop(1, 'rgba(255,196,96,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(300, 120, 680, 400);
  // hanging lamp
  ctx.strokeStyle = '#2c1c10';
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(640, 200); ctx.lineTo(640, 238); ctx.stroke();
  ctx.fillStyle = '#ffd98a';
  ctx.beginPath(); ctx.arc(640, 252, 15, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#b5532a';
  ctx.beginPath();
  ctx.moveTo(618, 246); ctx.lineTo(662, 246); ctx.lineTo(652, 230); ctx.lineTo(628, 230);
  ctx.closePath(); ctx.fill();
  // string lights along the roof edge
  for (let i = 0; i < 11; i++) {
    const x = 350 + i * 58;
    const y = 232 + Math.sin(i * 1.7) * 5;
    ctx.fillStyle = i % 2 ? '#ffc46b' : '#ff9d6b';
    ctx.beginPath(); ctx.arc(x, y, 5, 0, Math.PI * 2); ctx.fill();
  }
  // counter
  ctx.fillStyle = '#5a3a20';
  ctx.fillRect(340, 430, 600, 20);
  ctx.fillStyle = '#46301c';
  ctx.fillRect(350, 450, 580, 70);
  ctx.fillStyle = '#6d4a28';
  for (let i = 0; i < 6; i++) ctx.fillRect(362 + i * 96, 458, 78, 54);
  // Mochi's crate beside the stall, her night-manager throne
  ctx.fillStyle = '#5a3a20';
  roundedRect(ctx, 208, 470, 88, 34, 5); ctx.fill();
  ctx.strokeStyle = '#3a2612'; ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(208, 482); ctx.lineTo(296, 482);
  ctx.moveTo(232, 470); ctx.lineTo(232, 504);
  ctx.moveTo(272, 470); ctx.lineTo(272, 504);
  ctx.stroke();
  // stools in front of the counter
  for (const sx of [430, 640, 850]) {
    ctx.fillStyle = '#7a4a26';
    roundedRect(ctx, sx - 34, 512, 68, 12, 5); ctx.fill();
    ctx.fillRect(sx - 26, 524, 10, 26);
    ctx.fillRect(sx + 16, 524, 10, 26);
  }
}

export function paintMenuBoard(ctx) {
  ctx.fillStyle = '#2e2418';
  roundedRect(ctx, 108, 138, 204, 206, 10); ctx.fill();
  ctx.fillStyle = '#f7ecd2';
  roundedRect(ctx, 118, 148, 184, 186, 7); ctx.fill();
  ctx.fillStyle = '#7a2d1d';
  ctx.font = 'bold 19px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('MENU', 210, 178);
  ctx.fillStyle = '#3c2c1a';
  ctx.font = '15px Georgia, serif';
  const rows = ['Nasi kucing  5', 'Sate usus    3', 'Teh panas    4', 'Kopi tubruk  5', 'Gorengan     2'];
  rows.forEach((row, i) => ctx.fillText(row, 210, 206 + i * 24));
  ctx.fillStyle = '#7a2d1d';
  ctx.font = 'bold 14px Georgia, serif';
  ctx.fillText('Warung Nara — est. 2019', 210, 326);
}

export function paintCounterProps(ctx, timeMs, state) {
  // radio resting on the counter, tilted antenna, soft dial glow
  ctx.fillStyle = '#37424f';
  roundedRect(ctx, 378, 372, 92, 58, 8); ctx.fill();
  ctx.fillStyle = '#222a33';
  ctx.beginPath(); ctx.arc(402, 401, 15, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#ffd98a';
  roundedRect(ctx, 424, 386, 36, 12, 3); ctx.fill();
  ctx.strokeStyle = '#9fb2c4'; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.moveTo(452, 374); ctx.lineTo(492, 330); ctx.stroke();
  // cash drawer built into the counter front; its slot glints while the
  // brass key is still inside, and the drawer slides out once opened
  ctx.fillStyle = '#3a2a16';
  roundedRect(ctx, 552, 452, 136, 48, 6); ctx.fill();
  ctx.strokeStyle = '#c9a35c'; ctx.lineWidth = 2;
  roundedRect(ctx, 552, 452, 136, 48, 6); ctx.stroke();
  ctx.fillStyle = '#c9a35c';
  roundedRect(ctx, 604, 472, 32, 8, 3); ctx.fill();
  ctx.fillStyle = '#241a0e';
  ctx.fillRect(592, 426, 56, 5);
  if (!state.hasKey) {
    ctx.fillStyle = 'rgba(255,230,160,0.95)';
    ctx.beginPath(); ctx.arc(620, 428, 3.4, 0, Math.PI * 2); ctx.fill();
  }
  if (state.drawerOpen) {
    ctx.fillStyle = '#6d5230';
    roundedRect(ctx, 562, 500, 116, 16, 4); ctx.fill();
    ctx.fillStyle = '#e3b34e';
    ctx.beginPath(); ctx.arc(620, 508, 5, 0, Math.PI * 2); ctx.fill();
  }
  // kettle on a small stove, steam curling up
  ctx.fillStyle = '#2b2f36';
  roundedRect(ctx, 806, 386, 76, 42, 6); ctx.fill();
  ctx.fillStyle = '#d97b3f';
  ctx.beginPath(); ctx.arc(844, 372, 26, Math.PI, 0); ctx.fill();
  ctx.fillRect(818, 372, 52, 16);
  ctx.strokeStyle = '#8a4f2a'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(844, 356, 15, Math.PI * 1.05, Math.PI * 1.95); ctx.stroke();
  ctx.strokeStyle = 'rgba(240,246,255,0.75)'; ctx.lineWidth = 2.4;
  for (let s = 0; s < 3; s++) {
    const phase = (timeMs / 700 + s * 0.33) % 1;
    ctx.beginPath();
    ctx.moveTo(838 + s * 7, 344 - phase * 34);
    ctx.bezierCurveTo(830 + s * 7, 330 - phase * 34, 850 + s * 7, 318 - phase * 34, 842 + s * 7, 302 - phase * 34);
    ctx.stroke();
  }
  // stacked plates and a chili jar on the counter
  ctx.fillStyle = '#eef1f4';
  for (let p = 0; p < 3; p++) { ctx.beginPath(); ctx.ellipse(726, 420 - p * 6, 24, 6, 0, 0, Math.PI * 2); ctx.fill(); }
  ctx.fillStyle = '#c63a2e';
  roundedRect(ctx, 492, 396, 24, 32, 5); ctx.fill();
  ctx.fillStyle = '#7a2d1d';
  ctx.fillRect(496, 390, 16, 7);
}

export function paintWetStreet(ctx, dawn) {
  verticalGradient(ctx, 0, 500, VIEW.width, 60, [
    [0, dawn ? '#5a4a52' : '#18263f'], [1, dawn ? '#7d5f56' : '#101b30'],
  ]);
  // lamp reflection streaks on the wet asphalt
  ctx.fillStyle = dawn ? 'rgba(255,210,140,0.25)' : 'rgba(255,196,96,0.22)';
  for (let i = 0; i < 8; i++) {
    const w = 30 + (i % 3) * 22;
    ctx.fillRect(640 - w / 2 + Math.sin(i * 2.3) * 14, 506 + i * 6, w, 3);
  }
  ctx.fillStyle = 'rgba(160,195,240,0.18)';
  for (let i = 0; i < 10; i++) ctx.fillRect(120 + i * 118, 514 + (i % 3) * 12, 34, 3);
}
