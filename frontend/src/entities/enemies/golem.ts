import * as ex from "excalibur";
import { Enemy } from "./enemy";
import { GamePath } from "../../utility/pathManager";
import { Resources } from "../../utility/resources";

export class Golem extends Enemy {
    constructor(scaling: number, path: GamePath, pos: ex.Vector = path.start.clone(),
        wayPointIndex: number = 0,
        distanceTraveled: number = 0) {
        super(scaling, path, pos, wayPointIndex, distanceTraveled, Resources.Golem,  {
          speed: 80,
          maxHealth: 600,
          reward: 30,
          damage: 4,
          width: 75,
          height: 75,
          color: ex.Color.Transparent,
        });
    }
}