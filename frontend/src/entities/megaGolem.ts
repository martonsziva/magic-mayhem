import * as ex from "excalibur";
import { Enemy } from "./enemy";
import { path } from "../utility/pathManager";
import { Resources } from "../utility/resources";

export class MegaGolem extends Enemy {
  constructor(scaling: number, pos: ex.Vector = path[0].clone(),
    wayPointIndex: number = 0,
    distanceTraveled: number = 0) {
    super(scaling, pos, wayPointIndex, distanceTraveled, {
      speed: 42,
      maxHealth: 1100, 
      reward: 40,
      damage: 10,
      width: 100,
      height: 100,
      color: ex.Color.Transparent,
    });

    const sprite = Resources.MegaGolem.toSprite();
    sprite.width = this.width;
    sprite.height = this.height;
    this.graphics.use(sprite);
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