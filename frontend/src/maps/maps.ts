import * as ex from 'excalibur';
import { MapDefinition } from './mapDefinition';

// the original map
export const CLASSIC_MAP: MapDefinition = {
    id: 'wizard_valley',
    name: 'Wizard valley',
    backgroundColor: ex.Color.fromRGB(126, 140, 84),
    pathColor: ex.Color.fromRGB(46, 111, 64),
    path: [
        // Start
        new ex.Vector(50, -20),

        // Down
        new ex.Vector(50, 600),

        // Right
        new ex.Vector(200, 600),

        // Up
        new ex.Vector(200, 100),

        // Right
        new ex.Vector(1000, 100),

        // Down
        new ex.Vector(1000, 250),

        // Left
        new ex.Vector(400, 250),

        // Down
        new ex.Vector(400, 550),

        // Small zig zag turns
        new ex.Vector(550, 550),
        new ex.Vector(550, 400),

        new ex.Vector(700, 400),
        new ex.Vector(700, 550),

        new ex.Vector(850, 550),
        new ex.Vector(850, 400),

        new ex.Vector(1000, 400),
        new ex.Vector(1000, 550),

        // End
        new ex.Vector(1280, 550)
    ]
};

// all playable maps, in the order they should be shown
export const MAPS: MapDefinition[] = [CLASSIC_MAP];

export const DEFAULT_MAP: MapDefinition = CLASSIC_MAP;
