import * as ex from "excalibur";
import { Enemy } from "./enemy";
import { GamePath } from "../../utility/pathManager";
import { Resources } from "../../utility/resources";

export class Bat extends Enemy {
    constructor(scaling: number, path: GamePath, pos: ex.Vector = path.start.clone(),
        wayPointIndex: number = 0,
        distanceTraveled: number = 0) {
        super(scaling, path, pos, wayPointIndex, distanceTraveled, Resources.Bat, {
            speed: 240,
            maxHealth: 80,
            reward: 10,
            damage: 2,
            width: 45,
            height: 25,
            color: ex.Color.Transparent,
        });

    }
}