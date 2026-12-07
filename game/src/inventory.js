// inventory.js — the strip along the bottom: what Sari carries, drawn as
// little painted icons with names. Click an item to hold it, then click a
// place or a person to use it there.

export const ITEMS = {
  chiliJar: { id: 'chiliJar', name: 'Chili jar' },
  mug: { id: 'mug', name: 'Enamel mug' },
  tea: { id: 'tea', name: 'Hot tea' },
  brassKey: { id: 'brassKey', name: 'Brass key' },
};

export function startingInventory() {
  return ['chiliJar', 'mug'];
}

function drawChiliJarIcon(ctx, x, y) {
  ctx.fillStyle = '#c63a2e';
  ctx.beginPath(); ctx.roundRect(x - 13, y - 8, 26, 30, 5); ctx.fill();
  ctx.fillStyle = '#7a2d1d';
  ctx.fillRect(x - 9, y - 15, 18, 7);
  ctx.fillStyle = '#ff8a6b';
  ctx.beginPath(); ctx.ellipse(x - 3, y + 6, 4, 9, 0.4, 0, Math.PI * 2); ctx.fill();
}

function drawMugIcon(ctx, x, y, filled) {
  ctx.fillStyle = '#3f6d8e';
  ctx.beginPath(); ctx.roundRect(x - 14, y - 10, 26, 28, 4); ctx.fill();
  ctx.strokeStyle = '#3f6d8e';
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(x + 16, y + 2, 8, -Math.PI / 2, Math.PI / 2); ctx.stroke();
  if (filled) {
    ctx.fillStyle = '#b5762e';
    ctx.fillRect(x - 11, y - 7, 20, 5);
    ctx.strokeStyle = 'rgba(240,246,255,0.85)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x - 3, y - 12);
    ctx.bezierCurveTo(x - 7, y - 20, x + 3, y - 24, x, y - 32);
    ctx.stroke();
  }
}

function drawKeyIcon(ctx, x, y) {
  ctx.strokeStyle = '#e3b34e';
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(x - 8, y - 4, 8, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x - 2, y + 2); ctx.lineTo(x + 14, y + 14);
  ctx.moveTo(x + 9, y + 9); ctx.lineTo(x + 15, y + 5);
  ctx.moveTo(x + 13, y + 13); ctx.lineTo(x + 19, y + 10);
  ctx.stroke();
}

const ICONS = {
  chiliJar: (ctx, x, y) => drawChiliJarIcon(ctx, x, y),
  mug: (ctx, x, y) => drawMugIcon(ctx, x, y, false),
  tea: (ctx, x, y) => drawMugIcon(ctx, x, y, true),
  brassKey: (ctx, x, y) => drawKeyIcon(ctx, x, y),
};

export function inventorySlotAt(px, py, inventory) {
  if (py < 648 || py > 712) return null;
  for (let i = 0; i < inventory.length; i++) {
    const x = 210 + i * 150;
    if (px >= x - 62 && px <= x + 62) return inventory[i];
  }
  return null;
}

export function drawInventoryStrip(ctx, inventory, selectedId) {
  ctx.fillStyle = '#14100b';
  ctx.fillRect(0, 640, 1280, 80);
  ctx.fillStyle = '#ffd98a';
  ctx.fillRect(0, 640, 1280, 3);
  ctx.fillStyle = '#cbb98f';
  ctx.font = 'bold 15px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText('SARI CARRIES', 30, 686);
  inventory.forEach((itemId, i) => {
    const x = 210 + i * 150;
    const selected = itemId === selectedId;
    ctx.fillStyle = selected ? '#4a3520' : '#241b11';
    ctx.beginPath(); ctx.roundRect(x - 62, 650, 124, 62, 9); ctx.fill();
    ctx.strokeStyle = selected ? '#ffd98a' : '#5a4630';
    ctx.lineWidth = selected ? 2.5 : 1.4;
    ctx.stroke();
    ICONS[itemId](ctx, x, 676);
    ctx.fillStyle = '#f7ecd2';
    ctx.font = 'bold 14px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText(ITEMS[itemId].name, x, 706);
  });
  ctx.fillStyle = '#8f7d5c';
  ctx.font = 'italic 14px Georgia, serif';
  ctx.textAlign = 'right';
  ctx.fillText(selectedId ? `Holding: ${ITEMS[selectedId].name}` : 'Click an item, then a place', 1248, 686);
}
