import * as ex from "excalibur";
import { Enemy } from "./enemy";
import { path } from "../utility/pathManager";

export class Golem extends Enemy {
  constructor(scaling: number, pos: ex.Vector = path[0].clone(),
    wayPointIndex: number = 0,
    distanceTraveled: number = 0) {
    super(scaling, pos, wayPointIndex, distanceTraveled, {
      speed: 80,
      maxHealth: 600,
      reward: 28,
      damage: 10,
      width: 60,
      height: 60,
      color: ex.Color.Brown,
    });
  }
}