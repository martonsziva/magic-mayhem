import * as ex from "excalibur";
import { Enemy } from "./enemy";
import { path } from "../../utility/pathManager";
import { Resources } from "../../utility/resources";

export class Imp extends Enemy {
    constructor(scaling: number, pos: ex.Vector = path[0].clone(),
        wayPointIndex: number = 0,
        distanceTraveled: number = 0) {
        super(scaling, pos, wayPointIndex, distanceTraveled, Resources.Imp,  {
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