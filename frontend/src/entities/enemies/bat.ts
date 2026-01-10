import * as ex from "excalibur";
import { Enemy } from "./enemy";
import { path } from "../../utility/pathManager";
import { Resources } from "../../utility/resources";

export class Bat extends Enemy {
    constructor(scaling: number, pos: ex.Vector = path[0].clone(),
        wayPointIndex: number = 0,
        distanceTraveled: number = 0) {
        super(scaling, pos, wayPointIndex, distanceTraveled, {
            speed: 240,
            maxHealth: 80,
            reward: 10,
            damage: 2,
            width: 45,
            height: 25,
            color: ex.Color.Transparent,
        });

        const sprite = Resources.Bat.toSprite();
        sprite.width = this.width;
        sprite.height = this.height;
        this.graphics.use(sprite);
    }
}