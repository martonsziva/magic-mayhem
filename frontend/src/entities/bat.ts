import * as ex from "excalibur";
import { Enemy } from "./enemy";
import { path } from "../utility/pathManager";

export class Bat extends Enemy {
  constructor(scaling: number, pos: ex.Vector = path[0].clone(),
    wayPointIndex: number = 0,
    distanceTraveled: number = 0) {
    super(scaling, pos, wayPointIndex, distanceTraveled, {
      speed: 200,
      maxHealth: 100,
      reward: 12,
      damage: 2,
      width: 25,
      height: 25,
      color: ex.Color.Black,
    });
  }
}