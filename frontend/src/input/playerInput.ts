import * as ex from 'excalibur';
import { keyBindings } from '../config/keyBindingsConfig';

// what a player wants to do this frame, independent of where the input comes from
export interface PlayerInputState {
    move: ex.Vector;             // normalized direction, or zero when standing still
    use: boolean;                // build selected turret / upgrade wand (held)
    upgrade: boolean;            // upgrade the nearby turret (held)
    selectedSlot: number | null; // hotbar slot being pressed (0 = wand, 1+ = turrets), or null
}

// a source of player input: the keyboard for now, later e.g. a network peer or a gamepad
export interface PlayerInput {
    read(engine: ex.Engine): PlayerInputState;
}

const SLOT_ACTIONS = [
    'InventorySlot1',
    'InventorySlot2',
    'InventorySlot3',
    'InventorySlot4',
    'InventorySlot5',
    'InventorySlot6',
    'InventorySlot7',
    'InventorySlot8'
];

// reads the local keyboard using the player's key bindings
export class KeyboardInput implements PlayerInput {
    public read(engine: ex.Engine): PlayerInputState {
        const keys = engine.input.keyboard.getKeys();
        const isHeld = (action: string) => keys.includes(keyBindings[action]);

        let move = ex.Vector.Zero.clone();
        if (isHeld('Up')) move = move.add(ex.Vector.Up);
        if (isHeld('Down')) move = move.add(ex.Vector.Down);
        if (isHeld('Left')) move = move.add(ex.Vector.Left);
        if (isHeld('Right')) move = move.add(ex.Vector.Right);
        if (move.magnitude > 0) {
            move = move.normalize();
        }

        // if several slot keys are held, the highest one wins (same as before)
        let selectedSlot: number | null = null;
        SLOT_ACTIONS.forEach((action, index) => {
            if (isHeld(action)) selectedSlot = index;
        });

        return {
            move,
            use: isHeld('Use'),
            upgrade: isHeld('Upgrade'),
            selectedSlot
        };
    }
}
