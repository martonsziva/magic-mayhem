import * as ex from "excalibur";
import { Enemy } from "./enemy";

export class Imp extends Enemy {
  constructor(scaling: number) {
    super(scaling, {
      speed: 130,
      maxHealth: 80,
      reward: 8,
      damage: 1,
      width: 30,
      height: 30,
      color: ex.Color.Orange,
    });
  }
}