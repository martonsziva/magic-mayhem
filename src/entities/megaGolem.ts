import * as ex from "excalibur";
import { Enemy } from "./enemy";
import { path } from "../utility/pathManager";

export class MegaGolem extends Enemy {
  constructor(scaling: number, pos: ex.Vector = path[0].clone(),
    wayPointIndex: number = 0,
    distanceTraveled: number = 0) {
    super(scaling, pos, wayPointIndex, distanceTraveled, {
      speed: 70,
      maxHealth: 1000, 
      reward: 70,
      damage: 10,
      width: 80,
      height: 80,
      color: ex.Color.ExcaliburBlue,
    });
  }

    protected override killByPlayer(): void {
        if (!this.isAlive) return;
        this.isAlive = false;
        this.kill();
        console.log("Overidden method called");
        this.eventEmitter.emit('killed', { reward: this.reward });
        this.eventEmitter.emit('spawnOnDeath', { pos: this.pos.clone(), wayPointIndex: this.wayPointIndex, distanceTraveled: this.distanceTraveled });
    }
}