// cursor.js — how Sari answers a click at once: she walks to the place
// you picked, the code pad appears over the drawer, and the ending card
// closes the night. Walking is quick; nobody waits on this warung.

export function makeWalker(startX) {
  return { x: startX, targetX: startX, walkPhase: 0, facing: 1, pending: null };
}

export function walkTo(walker, targetX, pendingAction) {
  walker.targetX = Math.min(Math.max(targetX, 150), 1130);
  walker.pending = pendingAction;
  walker.facing = walker.targetX >= walker.x ? 1 : -1;
}

// Advances the walk; returns the pending action once Sari arrives.
export function stepWalker(walker, dtMs) {
  const distance = walker.targetX - walker.x;
  if (Math.abs(distance) < 4) {
    walker.x = walker.targetX;
    walker.walkPhase = 0;
    const action = walker.pending;
    walker.pending = null;
    return action;
  }
  const speed = 0.42 * dtMs;
  walker.x += Math.sign(distance) * Math.min(speed, Math.abs(distance));
  walker.walkPhase += dtMs / 90;
  return null;
}

export const CODE_PAD = { x: 470, y: 120, w: 340, h: 300 };

export function codePadDigitAt(px, py) {
  const digits = ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'C', '0', 'OK'];
  for (let i = 0; i < digits.length; i++) {
    const col = i % 3;
    const row = Math.floor(i / 3);
    const x = CODE_PAD.x + 34 + col * 96;
    const y = CODE_PAD.y + 108 + row * 44;
    if (px >= x && px <= x + 80 && py >= y && py <= y + 36) return digits[i];
  }
  return null;
}

export function drawCodePad(ctx, entered) {
  ctx.fillStyle = 'rgba(12, 9, 6, 0.45)';
  ctx.fillRect(0, 0, 1280, 560);
  ctx.fillStyle = '#2e2418';
  ctx.beginPath(); ctx.roundRect(CODE_PAD.x, CODE_PAD.y, CODE_PAD.w, CODE_PAD.h, 14); ctx.fill();
  ctx.strokeStyle = '#ffd98a';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = '#ffeec4';
  ctx.font = 'bold 20px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('Cash drawer code', CODE_PAD.x + CODE_PAD.w / 2, CODE_PAD.y + 38);
  ctx.font = 'italic 15px Georgia, serif';
  ctx.fillStyle = '#cbb98f';
  ctx.fillText('the year Warung Nara opened', CODE_PAD.x + CODE_PAD.w / 2, CODE_PAD.y + 62);
  ctx.fillStyle = '#14100b';
  ctx.beginPath(); ctx.roundRect(CODE_PAD.x + 90, CODE_PAD.y + 72, 160, 28, 6); ctx.fill();
  ctx.fillStyle = '#ffd98a';
  ctx.font = 'bold 20px Georgia, serif';
  const shown = (entered + '____').slice(0, 4).split('').join(' ');
  ctx.fillText(shown, CODE_PAD.x + CODE_PAD.w / 2, CODE_PAD.y + 93);
  const digits = ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'C', '0', 'OK'];
  digits.forEach((digit, i) => {
    const col = i % 3;
    const row = Math.floor(i / 3);
    const x = CODE_PAD.x + 34 + col * 96;
    const y = CODE_PAD.y + 108 + row * 44;
    ctx.fillStyle = digit === 'OK' ? '#7a4a26' : '#46301c';
    ctx.beginPath(); ctx.roundRect(x, y, 80, 36, 7); ctx.fill();
    ctx.fillStyle = '#ffeec4';
    ctx.font = 'bold 17px Georgia, serif';
    ctx.fillText(digit, x + 40, y + 24);
  });
}

export function drawEndingCard(ctx) {
  ctx.fillStyle = 'rgba(20, 14, 8, 0.55)';
  ctx.fillRect(0, 0, 1280, 560);
  ctx.fillStyle = '#f7ecd2';
  ctx.font = 'bold 44px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('The rain stopped.', 640, 272);
  ctx.font = 'italic 22px Georgia, serif';
  ctx.fillText('Bimo rides into the dawn. Sari pours one last tea — for herself.', 640, 312);
  ctx.font = 'bold 19px Georgia, serif';
  ctx.fillStyle = '#ffd98a';
  ctx.fillText('Thank you for playing Warung Tengah Malam', 640, 356);
  ctx.fillStyle = '#7a4a26';
  ctx.beginPath(); ctx.roundRect(560, 378, 160, 44, 10); ctx.fill();
  ctx.fillStyle = '#ffeec4';
  ctx.font = 'bold 19px Georgia, serif';
  ctx.fillText('Play again', 640, 407);
}

export function endingRestartAt(px, py) {
  return px >= 560 && px <= 720 && py >= 378 && py <= 422;
}
