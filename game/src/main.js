// main.js — boots Warung Tengah Malam: canvas sizing, the render loop,
// mouse and keyboard input, and the small WebAudio touches (clicks, a
// kettle hiss, the drawer click). No network, no library.

import { paintNightSky, paintRain, paintWarungStall, paintMenuBoard, paintCounterProps, paintWetStreet, VIEW } from './scene-paint.js';
import { drawSariKeeper, drawBimoCourier, drawSleepingCat } from './characters.js';
import { HOTSPOTS, hotspotAtPoint, drawHotspotGlow, drawCursorLabel } from './hotspots.js';
import { drawDialogueBar } from './dialogue.js';
import { startingInventory, drawInventoryStrip, inventorySlotAt } from './inventory.js';
import { newGameState, useHotspot, pressCodeDigit } from './puzzle-chain.js';
import { makeWalker, walkTo, stepWalker, drawCodePad, codePadDigitAt, drawEndingCard, endingRestartAt } from './cursor.js';
import { shotFromQuery, stageShot } from './shots.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const status = document.getElementById('status');

let state = newGameState();
let inventory = startingInventory();
let walker = makeWalker(640);
let currentLine = null;
let heldItem = null;
let hoverSpot = null;
let pointer = { x: -100, y: -100 };

const shot = shotFromQuery(location.search);
const frozenTime = shot ? 4200 : null;
if (shot) {
  const staged = stageShot(shot, state, inventory, walker);
  currentLine = staged.line;
  hoverSpot = HOTSPOTS.find((spot) => spot.id === staged.hoverId) ?? null;
  if (hoverSpot) pointer = { x: hoverSpot.x + hoverSpot.w / 2, y: hoverSpot.y + 24 };
} else {
  const staged = stageShot('cover', state, inventory, walker);
  currentLine = staged.line;
}

function fitCanvas() {
  canvas.width = VIEW.width;
  canvas.height = VIEW.height;
}

function toGamePoint(event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * VIEW.width,
    y: ((event.clientY - rect.top) / rect.height) * VIEW.height,
  };
}

let audio = null;
function playTone(freq, seconds, type = 'sine', gain = 0.05) {
  try {
    audio ??= new (window.AudioContext || window.webkitAudioContext)();
    const osc = audio.createOscillator();
    const amp = audio.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    amp.gain.setValueAtTime(gain, audio.currentTime);
    amp.gain.exponentialRampToValueAtTime(0.0001, audio.currentTime + seconds);
    osc.connect(amp).connect(audio.destination);
    osc.start();
    osc.stop(audio.currentTime + seconds);
  } catch {
    // Sound is a garnish; the game plays silently without it.
  }
}

function say(line) {
  if (!line) return;
  currentLine = line;
  status.textContent = `${line.speaker}: ${line.text}`;
}

function restartGame() {
  state = newGameState();
  inventory = startingInventory();
  walker = makeWalker(640);
  heldItem = null;
  say(stageShot('cover', state, inventory, walker).line);
}

function arriveAtHotspot(spot) {
  const line = useHotspot(state, inventory, spot.id, heldItem);
  if (spot.id === 'kettle' && state.hasTea) playTone(880, 0.18, 'sine', 0.04);
  if (spot.id === 'drawer' && state.drawerOpen) playTone(320, 0.12, 'square', 0.03);
  if (state.ending) playTone(523, 0.4, 'sine', 0.04);
  say(line);
  heldItem = null;
}

canvas.addEventListener('pointermove', (event) => {
  pointer = toGamePoint(event);
  hoverSpot = state.codePadOpen || state.ending ? null : hotspotAtPoint(pointer.x, pointer.y);
});

canvas.addEventListener('pointerdown', (event) => {
  const point = toGamePoint(event);
  playTone(660, 0.06, 'sine', 0.03);
  if (state.ending) {
    if (endingRestartAt(point.x, point.y)) restartGame();
    else say({ speaker: 'Sari', text: 'Go safely, Bimo. The warung is always open for people who need a warm minute.' });
    return;
  }
  if (state.codePadOpen) {
    const digit = codePadDigitAt(point.x, point.y);
    if (digit && digit !== 'OK') {
      say(pressCodeDigit(state, inventory, digit));
      if (state.drawerOpen) playTone(320, 0.14, 'square', 0.035);
    } else if (!digit) {
      state.codePadOpen = false;
    }
    return;
  }
  const picked = inventorySlotAt(point.x, point.y, inventory);
  if (picked) {
    heldItem = heldItem === picked ? null : picked;
    return;
  }
  const spot = hotspotAtPoint(point.x, point.y);
  if (spot) walkTo(walker, spot.walkX, spot);
});

window.addEventListener('keydown', (event) => {
  if (state.codePadOpen && /^[0-9]$/.test(event.key)) {
    say(pressCodeDigit(state, inventory, event.key));
    return;
  }
  if (event.key === 'Escape') {
    state.codePadOpen = false;
    heldItem = null;
  }
  if (event.key === 'ArrowLeft') walkTo(walker, walker.x - 90, null);
  if (event.key === 'ArrowRight') walkTo(walker, walker.x + 90, null);
});

function drawScene(timeMs) {
  paintNightSky(ctx, state.ending);
  paintRain(ctx, timeMs, state.ending);
  paintWarungStall(ctx, state.ending);
  paintMenuBoard(ctx);
  paintCounterProps(ctx, timeMs, state);
  paintWetStreet(ctx, state.ending);
  drawSleepingCat(ctx, 250, 462, state.catAwake, timeMs);
  drawBimoCourier(ctx, 1015, 528, state, timeMs);
  drawSariKeeper(ctx, walker.x, 528, walker.walkPhase, walker.facing);
  drawHotspotGlow(ctx, hoverSpot, timeMs);
  if (state.codePadOpen) drawCodePad(ctx, state.codeEntered);
  if (state.ending) drawEndingCard(ctx);
  drawDialogueBar(ctx, currentLine);
  drawInventoryStrip(ctx, inventory, heldItem);
  if (!state.codePadOpen && !state.ending) drawCursorLabel(ctx, hoverSpot, pointer.x, pointer.y);
}

let lastFrame = performance.now();
function frame(now) {
  const dt = Math.min(now - lastFrame, 80);
  lastFrame = now;
  const arrived = stepWalker(walker, dt);
  if (arrived) arriveAtHotspot(arrived);
  drawScene(frozenTime ?? now);
  requestAnimationFrame(frame);
}

fitCanvas();
requestAnimationFrame(frame);
