import * as ex from "excalibur";
import { Enemy } from "./enemy";

export class Bat extends Enemy {
  constructor(scaling: number) {
    super(scaling, {
      speed: 200,
      maxHealth: 100,
      reward: 15,
      damage: 2,
      width: 25,
      height: 25,
      color: ex.Color.Black,
    });
  }
}