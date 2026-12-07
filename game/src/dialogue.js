// dialogue.js — every spoken line in the game, plus the dialogue bar.
// Bimo remembers what Sari did: his lines change after the tea, after the
// drawer opens, and when the key comes back.

export const LINES = {
  opening: { speaker: 'Sari', text: 'Midnight, rain on the roof, and one courier who looks half frozen. Bimo, sit down first.' },
  bimoFirst: { speaker: 'Bimo', text: 'Bu Sari, I lost my motorbike key. I paid right here at the drawer, then it was gone.' },
  bimoShiver: { speaker: 'Bimo', text: 'S-sorry, Bu. My hands are shaking too much to think. Something hot would help.' },
  kettleEmpty: { speaker: 'Sari', text: 'The kettle is singing. I will fill my enamel mug with hot tea.' },
  teaMade: { speaker: 'Sari', text: 'Hot tea, a little sugar. Now, give it to Bimo before it cools.' },
  bimoTea: { speaker: 'Bimo', text: 'Ahh, thank you. Now I remember — when I paid, the key slipped through the drawer slot. And Bu, your drawer code... the year on your menu board.' },
  bimoRemembers: { speaker: 'Bimo', text: 'The key is in the drawer, Bu. The code is the year your warung opened — it is written on the menu board.' },
  drawerLocked: { speaker: 'Sari', text: 'Locked. Four digits. Bimo said the year on the menu board, once he can think straight.' },
  drawerHint: { speaker: 'Sari', text: 'Four digits. The menu board says Warung Nara, est. 2019. Let me try that.' },
  codeWrong: { speaker: 'Sari', text: 'No click. That is not the year. The menu board will tell me.' },
  drawerOpen: { speaker: 'Sari', text: 'Click! And there it glints — a brass motorbike key, under the coins.' },
  keyTaken: { speaker: 'Sari', text: 'Got it. One brass key, still smelling of rain. Bimo, this is yours.' },
  menuRead: { speaker: 'Sari', text: 'Nasi kucing five, teh panas four... and at the bottom: Warung Nara, est. 2019. Nara was three that year.' },
  radioRain: { speaker: 'Radio', text: '...rain over the city until dawn, then clear skies for the morning market...' },
  radioSong: { speaker: 'Radio', text: '...and now a keroncong song for everyone still awake, still working, still kind...' },
  catSleep: { speaker: 'Sari', text: 'Mochi guards the stools. Best not to wake the night manager.' },
  chiliTea: { speaker: 'Bimo', text: 'Bu, chili in tea? Ha! It burns, but it works. I can feel my fingers again.' },
  ending: { speaker: 'Bimo', text: 'My key! Bu Sari, you saved my whole night. The rain is stopping — dawn shift, here I come.' },
  endingSari: { speaker: 'Sari', text: 'Go safely, Bimo. The warung is always open for people who need a warm minute.' },
};

export function drawDialogueBar(ctx, line) {
  ctx.fillStyle = 'rgba(16, 13, 9, 0.94)';
  ctx.fillRect(0, 560, 1280, 80);
  ctx.fillStyle = '#ffd98a';
  ctx.fillRect(0, 560, 1280, 3);
  if (!line) {
    ctx.fillStyle = '#cbb98f';
    ctx.font = 'italic 17px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('Click a glowing place to walk there. Hover to see what answers back.', 640, 606);
    return;
  }
  ctx.fillStyle = '#ffd98a';
  ctx.font = 'bold 18px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText(line.speaker, 36, 592);
  ctx.fillStyle = '#f7ecd2';
  ctx.font = '19px Georgia, serif';
  wrapText(ctx, line.text, 36, 620, 1208, 23);
}

function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = text.split(' ');
  let row = '';
  let rowY = y;
  for (const word of words) {
    const trial = row ? `${row} ${word}` : word;
    if (ctx.measureText(trial).width > maxWidth && row) {
      ctx.fillText(row, x, rowY);
      row = word;
      rowY += lineHeight;
    } else {
      row = trial;
    }
  }
  if (row) ctx.fillText(row, x, rowY);
}
