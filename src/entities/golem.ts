import * as ex from "excalibur";
import { Enemy } from "./enemy";

export class Golem extends Enemy {
  constructor() {
    super({
      speed: 90,
      maxHealth: 600,
      reward: 40,
      damage: 10,
      width: 60,
      height: 60,
      color: ex.Color.Black,
    });
  }
}