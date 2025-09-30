import * as ex from "excalibur";
import { Enemy } from "./enemy";
import { path } from "../utility/pathManager";

export class Imp extends Enemy {
  constructor(scaling: number, pos: ex.Vector = path[0].clone(),
    wayPointIndex: number = 0,
    distanceTraveled: number = 0) {
    super(scaling, pos, wayPointIndex, distanceTraveled, {
      speed: 130,
      maxHealth: 100,
      reward: 8,
      damage: 1,
      width: 30,
      height: 30,
      color: ex.Color.Orange,
    });
  }
}