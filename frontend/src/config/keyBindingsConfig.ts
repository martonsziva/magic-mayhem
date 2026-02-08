import * as ex from 'excalibur';

export type KeyAction =
  | 'Up'
  | 'Down'
  | 'Left'
  | 'Right'
  | 'Use'
  | 'Upgrade'
  | 'InventorySlot1'
  | 'InventorySlot2'
  | 'InventorySlot3'
  | 'InventorySlot4'
  | 'InventorySlot5'
  | 'InventorySlot6'
  | 'InventorySlot7'
  | 'InventorySlot8';

export interface KeyBindings {
  [action: string]: ex.Keys;
}

export const defaultKeyBindings: KeyBindings = {
  Up: ex.Keys.W,
  Down: ex.Keys.S,
  Left: ex.Keys.A,
  Right: ex.Keys.D,
  Use: ex.Keys.Space,
  Upgrade: ex.Keys.U,
  InventorySlot1: ex.Keys.Digit1,
  InventorySlot2: ex.Keys.Digit2,
  InventorySlot3: ex.Keys.Digit3,
  InventorySlot4: ex.Keys.Digit4,
  InventorySlot5: ex.Keys.Digit5,
  InventorySlot6: ex.Keys.Digit6,
  InventorySlot7: ex.Keys.Digit7,
  InventorySlot8: ex.Keys.Digit8
};

export let keyBindings: KeyBindings = { ...defaultKeyBindings };

export function updateKeyBinding(action: KeyAction, key: ex.Keys) {
  keyBindings[action] = key;
  saveKeyBindings();
}

export function saveKeyBindings() {
  localStorage.setItem('keyBindings', JSON.stringify(keyBindings));
}

export function loadKeyBindings() {
  const saved = localStorage.getItem('keyBindings');
  if (saved) {
    keyBindings = JSON.parse(saved);
  }
}