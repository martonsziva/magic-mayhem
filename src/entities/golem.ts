import * as ex from "excalibur";
import { Enemy } from "./enemy";

export class Golem extends Enemy {
  constructor(scaling: number) {
    super(scaling, {
      speed: 80,
      maxHealth: 600,
      reward: 36,
      damage: 10,
      width: 60,
      height: 60,
      color: ex.Color.Brown,
    });
  }
}