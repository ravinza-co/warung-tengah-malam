// characters.js — the people of the warung, drawn to read by silhouette:
// Sari the keeper (apron, hair bun), Bimo the courier (reflective jacket,
// helmet in hand) and Mochi the sleeping cat.

function ellipse(ctx, x, y, rx, ry, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();
}

export function drawSariKeeper(ctx, x, feetY, walkPhase, facing) {
  const bob = walkPhase > 0 ? Math.abs(Math.sin(walkPhase)) * 3 : 0;
  const legSwing = walkPhase > 0 ? Math.sin(walkPhase) * 9 : 0;
  const top = feetY - 118 - bob;
  // legs and shoes
  ctx.strokeStyle = '#33415e';
  ctx.lineWidth = 9;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - 3, feetY - 38); ctx.lineTo(x - 6 + legSwing, feetY - 3);
  ctx.moveTo(x + 5, feetY - 38); ctx.lineTo(x + 8 - legSwing, feetY - 3);
  ctx.stroke();
  // dress and apron — her silhouette
  ctx.fillStyle = '#b5532a';
  ctx.beginPath();
  ctx.moveTo(x - 17, top + 34);
  ctx.lineTo(x + 17, top + 34);
  ctx.lineTo(x + 22, feetY - 34);
  ctx.lineTo(x - 22, feetY - 34);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#f3e3bb';
  ctx.beginPath();
  ctx.moveTo(x - 12, top + 48);
  ctx.lineTo(x + 12, top + 48);
  ctx.lineTo(x + 15, feetY - 38);
  ctx.lineTo(x - 15, feetY - 38);
  ctx.closePath();
  ctx.fill();
  // arms; the near arm swings while walking
  ctx.strokeStyle = '#8a4f2a';
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(x - 15, top + 40); ctx.lineTo(x - 24, top + 66 + legSwing * 0.5);
  ctx.moveTo(x + 15, top + 40); ctx.lineTo(x + 24, top + 66 - legSwing * 0.5);
  ctx.stroke();
  // head, hair bun and a warm face
  ellipse(ctx, x, top + 18, 15, 17, '#e8b08a');
  ctx.fillStyle = '#2c1c10';
  ctx.beginPath(); ctx.arc(x, top + 9, 15, Math.PI * 0.95, Math.PI * 2.05); ctx.fill();
  ellipse(ctx, x + facing * 4, top - 3, 7, 6, '#2c1c10');
  ctx.fillStyle = '#2c1c10';
  ctx.beginPath(); ctx.arc(x + facing * 6, top + 19, 1.8, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#7a3b22';
  ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.arc(x + facing * 5, top + 24, 4, 0.15 * Math.PI, 0.7 * Math.PI); ctx.stroke();
}

export function drawBimoCourier(ctx, x, feetY, state, timeMs) {
  const shiver = state.bimoWarmed || state.ending ? 0 : Math.sin(timeMs / 90) * 1.6;
  const top = feetY - 124;
  // legs in wet trousers
  ctx.strokeStyle = '#26303d';
  ctx.lineWidth = 9;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - 4 + shiver, feetY - 40); ctx.lineTo(x - 7, feetY - 3);
  ctx.moveTo(x + 6 + shiver, feetY - 40); ctx.lineTo(x + 9, feetY - 3);
  ctx.stroke();
  // reflective courier jacket
  ctx.fillStyle = '#2f7d5c';
  ctx.beginPath();
  ctx.moveTo(x - 18 + shiver, top + 36);
  ctx.lineTo(x + 18 + shiver, top + 36);
  ctx.lineTo(x + 20 + shiver, feetY - 36);
  ctx.lineTo(x - 20 + shiver, feetY - 36);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#d9e6dd';
  ctx.fillRect(x - 19 + shiver, top + 58, 38, 6);
  ctx.fillRect(x - 19 + shiver, top + 76, 38, 6);
  // arms; one waves in the ending
  ctx.strokeStyle = '#256b4e';
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(x - 16 + shiver, top + 42); ctx.lineTo(x - 25 + shiver, top + 70);
  if (state.ending) {
    const wave = Math.sin(timeMs / 160) * 7;
    ctx.moveTo(x + 16, top + 42); ctx.lineTo(x + 30 + wave, top + 14);
  } else {
    ctx.moveTo(x + 16 + shiver, top + 42); ctx.lineTo(x + 25 + shiver, top + 70);
  }
  ctx.stroke();
  // helmet held in the left hand
  ellipse(ctx, x - 29 + shiver, top + 76, 13, 11, '#e0a23c');
  ctx.fillStyle = '#2c1c10';
  ctx.fillRect(x - 41 + shiver, top + 74, 24, 4);
  // head with wet hair
  ellipse(ctx, x + shiver, top + 19, 14, 16, '#c98d5f');
  ctx.fillStyle = '#1c1410';
  ctx.beginPath(); ctx.arc(x + shiver, top + 11, 14, Math.PI * 0.9, Math.PI * 2.1); ctx.fill();
  ctx.fillStyle = '#1c1410';
  ctx.beginPath(); ctx.arc(x - 5 + shiver, top + 20, 1.7, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#5e3520';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  if (state.ending) ctx.arc(x - 4, top + 24, 4.5, 0.1 * Math.PI, 0.75 * Math.PI);
  else { ctx.moveTo(x - 8 + shiver, top + 27); ctx.lineTo(x - 1 + shiver, top + 27); }
  ctx.stroke();
}

export function drawSleepingCat(ctx, x, y, awake, timeMs) {
  const breathe = Math.sin(timeMs / 800) * 1.2;
  ellipse(ctx, x, y, 30, 13 + breathe * 0.3, '#d98e4a');
  ellipse(ctx, x + 24, y - 6, 11, 9, '#e39a55');
  ctx.fillStyle = '#d98e4a';
  ctx.beginPath();
  ctx.moveTo(x + 16, y - 13); ctx.lineTo(x + 20, y - 20); ctx.lineTo(x + 24, y - 12);
  ctx.moveTo(x + 26, y - 13); ctx.lineTo(x + 31, y - 19); ctx.lineTo(x + 33, y - 11);
  ctx.fill();
  ctx.strokeStyle = '#b96f33';
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - 28, y + 2);
  ctx.quadraticCurveTo(x - 42, y - 4, x - 36, y - 12 + (awake ? Math.sin(timeMs / 200) * 3 : 0));
  ctx.stroke();
  ctx.strokeStyle = '#5e3520';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  if (awake) { ctx.arc(x + 27, y - 6, 1.6, 0, Math.PI * 2); ctx.fillStyle = '#5e3520'; ctx.fill(); }
  else { ctx.moveTo(x + 24, y - 6); ctx.lineTo(x + 30, y - 6); ctx.stroke(); }
  if (!awake) {
    ctx.fillStyle = 'rgba(233,237,247,0.8)';
    ctx.font = 'bold 13px Georgia, serif';
    ctx.textAlign = 'left';
    ctx.fillText('z', x + 36, y - 16 + Math.sin(timeMs / 600) * 2);
    ctx.font = 'bold 17px Georgia, serif';
    ctx.fillText('z', x + 46, y - 28 + Math.sin(timeMs / 600 + 1) * 2);
  }
}
