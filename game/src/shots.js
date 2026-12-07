// shots.js — the four screenshot states. Each one is a real moment of the
// game (same code, same scene), staged through the ?shot= query so the
// cover and the three smaller shots show the story at its clearest.

import { LINES } from './dialogue.js';

export function shotFromQuery(search) {
  const params = new URLSearchParams(search);
  return params.get('shot');
}

// Stages state, inventory, walker and dialogue for one screenshot moment.
// Returns the hover hotspot id to glow, or null.
export function stageShot(shot, state, inventory, walker) {
  if (shot === 'cover') {
    walker.x = 640;
    return { line: LINES.opening, hoverId: 'bimo' };
  }
  if (shot === 'hotspot') {
    state.talkedToBimo = true;
    walker.x = 800;
    walker.facing = 1;
    return { line: LINES.bimoFirst, hoverId: 'kettle' };
  }
  if (shot === 'drawer') {
    state.talkedToBimo = true;
    state.bimoWarmed = true;
    state.readMenu = true;
    state.codePadOpen = true;
    state.codeEntered = '20';
    walker.x = 620;
    return { line: LINES.drawerHint, hoverId: 'drawer' };
  }
  if (shot === 'dawn') {
    state.talkedToBimo = true;
    state.bimoWarmed = true;
    state.drawerOpen = true;
    state.hasKey = false;
    state.ending = true;
    state.catAwake = true;
    walker.x = 760;
    walker.facing = 1;
    return { line: LINES.ending, hoverId: null };
  }
  return { line: LINES.opening, hoverId: null };
}
