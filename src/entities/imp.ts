import * as ex from "excalibur";
import { Enemy } from "./enemy";

export class Imp extends Enemy {
  constructor() {
    super({
      speed: 150,
      maxHealth: 60,
      reward: 10,
      damage: 1,
      width: 30,
      height: 30,
      color: ex.Color.Brown,
    });
  }
}