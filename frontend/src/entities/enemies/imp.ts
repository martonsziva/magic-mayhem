import * as ex from "excalibur";
import { Enemy } from "./enemy";
import { GamePath } from "../../utility/pathManager";
import { Resources } from "../../utility/resources";

export class Imp extends Enemy {
    constructor(scaling: number, path: GamePath, pos: ex.Vector = path.start.clone(),
        wayPointIndex: number = 0,
        distanceTraveled: number = 0) {
        super(scaling, path, pos, wayPointIndex, distanceTraveled, Resources.Imp,  {
          speed: 120,
          maxHealth: 160,
          reward: 8,
          damage: 1,
          width: 45,
          height: 45,
          color: ex.Color.Transparent,
        });
    }
}