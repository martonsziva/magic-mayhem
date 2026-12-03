import * as ex from 'excalibur';

// everything that makes one map different from another
export interface MapDefinition {
    id: string;                // stable id, e.g. for per-map high scores or saved progress
    name: string;              // shown to the player
    path: ex.Vector[];         // waypoints the enemies walk: first = spawn, last = exit
    backgroundColor?: ex.Color;
    pathColor?: ex.Color;
}
