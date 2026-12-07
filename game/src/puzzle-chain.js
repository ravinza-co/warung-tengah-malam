// puzzle-chain.js — the story logic. Each step follows from the last:
// tea warms Bimo, warmth returns his memory, memory points at the menu
// board year, the year opens the drawer, the drawer holds the key.

import { LINES } from './dialogue.js';

export const DRAWER_CODE = '2019';

export function newGameState() {
  return {
    talkedToBimo: false,
    hasTea: false,
    bimoWarmed: false,
    readMenu: false,
    drawerOpen: false,
    codePadOpen: false,
    codeEntered: '',
    hasKey: false,
    ending: false,
    radioPlays: 0,
    catAwake: false,
  };
}

// Returns the dialogue line the click produces, or null for a silent action.
// Mutates state and inventory the way the story says, never by combining
// everything with everything.
export function useHotspot(state, inventory, hotspotId, heldItem) {
  if (state.ending) return LINES.endingSari;
  switch (hotspotId) {
    case 'bimo': return talkToBimo(state, inventory, heldItem);
    case 'kettle': return useKettle(state, inventory, heldItem);
    case 'drawer': return useDrawer(state);
    case 'menu':
      state.readMenu = true;
      return LINES.menuRead;
    case 'radio':
      state.radioPlays += 1;
      return state.radioPlays % 2 === 1 ? LINES.radioRain : LINES.radioSong;
    case 'cat':
      return LINES.catSleep;
    default:
      return null;
  }
}

function talkToBimo(state, inventory, heldItem) {
  if (state.hasKey) {
    state.ending = true;
    state.catAwake = true;
    removeItem(inventory, 'brassKey');
    return LINES.ending;
  }
  if (heldItem === 'tea' || (state.hasTea && !state.bimoWarmed)) {
    state.bimoWarmed = true;
    state.hasTea = false;
    replaceItem(inventory, 'tea', 'mug');
    return heldItem === 'chiliJar' ? LINES.chiliTea : LINES.bimoTea;
  }
  if (heldItem === 'chiliJar' && state.hasTea) {
    state.bimoWarmed = true;
    state.hasTea = false;
    replaceItem(inventory, 'tea', 'mug');
    return LINES.chiliTea;
  }
  if (!state.talkedToBimo) {
    state.talkedToBimo = true;
    return LINES.bimoFirst;
  }
  if (state.bimoWarmed) return LINES.bimoRemembers;
  return LINES.bimoShiver;
}

function useKettle(state, inventory, heldItem) {
  if (state.hasTea) return LINES.teaMade;
  if (heldItem === 'mug' || inventory.includes('mug')) {
    state.hasTea = true;
    replaceItem(inventory, 'mug', 'tea');
    return LINES.teaMade;
  }
  return LINES.kettleEmpty;
}

function useDrawer(state) {
  if (state.drawerOpen && !state.hasKey) return LINES.drawerOpen;
  if (state.hasKey) return LINES.keyTaken;
  if (!state.bimoWarmed) return LINES.drawerLocked;
  state.codePadOpen = true;
  state.codeEntered = '';
  return state.readMenu ? LINES.drawerHint : LINES.bimoRemembers;
}

export function pressCodeDigit(state, inventory, digit) {
  if (!state.codePadOpen) return null;
  if (digit === 'C') {
    state.codeEntered = '';
    return null;
  }
  state.codeEntered = (state.codeEntered + digit).slice(0, 4);
  if (state.codeEntered.length < 4) return null;
  if (state.codeEntered === DRAWER_CODE) {
    state.codePadOpen = false;
    state.drawerOpen = true;
    state.hasKey = true;
    inventory.push('brassKey');
    return LINES.drawerOpen;
  }
  state.codeEntered = '';
  return LINES.codeWrong;
}

function removeItem(inventory, itemId) {
  const at = inventory.indexOf(itemId);
  if (at >= 0) inventory.splice(at, 1);
}

function replaceItem(inventory, fromId, toId) {
  const at = inventory.indexOf(fromId);
  if (at >= 0) inventory[at] = toId;
}
