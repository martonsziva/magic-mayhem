import * as ex from "excalibur";
import { Enemy } from "./enemy";
import { path } from "../../utility/pathManager";
import { Resources } from "../../utility/resources";

export class Golem extends Enemy {
    constructor(scaling: number, pos: ex.Vector = path[0].clone(),
        wayPointIndex: number = 0,
        distanceTraveled: number = 0) {
        super(scaling, pos, wayPointIndex, distanceTraveled, {
          speed: 80,
          maxHealth: 600,
          reward: 30,
          damage: 4,
          width: 75,
          height: 75,
          color: ex.Color.Transparent,
        });

        const sprite = Resources.Golem.toSprite();
        sprite.width = this.width;
        sprite.height = this.height;
        this.graphics.use(sprite);
    }
}