import * as ex from 'excalibur';

export type KeyAction =
  | 'moveUp'
  | 'moveDown'
  | 'moveLeft'
  | 'moveRight'
  | 'buyResource'
  | 'upgradeTurret'
  | 'selectPlayerUpgrade'
  | 'selectTurret1'
  | 'selectTurret2'
  | 'selectTurret3'
  | 'selectTurret4';

export interface KeyBindings {
  [action: string]: ex.Keys;
}

export const defaultKeyBindings: KeyBindings = {
  moveUp: ex.Keys.W,
  moveDown: ex.Keys.S,
  moveLeft: ex.Keys.A,
  moveRight: ex.Keys.D,
  buyResource: ex.Keys.Space,
  upgradeTurret: ex.Keys.U,
  selectPlayerUpgrade: ex.Keys.Digit1,
  selectTurret1: ex.Keys.Digit2,
  selectTurret2: ex.Keys.Digit3,
  selectTurret3: ex.Keys.Digit4,
  selectTurret4: ex.Keys.Digit5,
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
