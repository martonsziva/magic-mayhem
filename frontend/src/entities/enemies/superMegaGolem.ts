import * as ex from "excalibur";
import { Enemy } from "./enemy";
import { path } from "../../utility/pathManager";
import { Resources } from "../../utility/resources";
import { SuperBat } from "./superBat";
import { MegaGolem } from "./megaGolem";

export class SuperMegaGolem extends Enemy {
    constructor(scaling: number, pos: ex.Vector = path[0].clone(),
        wayPointIndex: number = 0,
        distanceTraveled: number = 0) {
        super(scaling, pos, wayPointIndex, distanceTraveled, {
          speed: 20,
          maxHealth: 27500, 
          reward: 60,
          damage: 50,
          width: 120,
          height: 120,
          color: ex.Color.Transparent,
        });

        const sprite = Resources.SuperMegaGolem.toSprite();
        sprite.width = this.width;
        sprite.height = this.height;
        this.graphics.use(sprite);
    }

    protected override killByPlayer(): void {
        if (!this.isAlive) return;
        this.isAlive = false;
        this.removeHealthBar();
        this.eventEmitter.emit('killed', { reward: this.reward, pointReward: this.pointReward });
        this.eventEmitter.emit('spawnOnDeath', { pos: this.pos.clone(), wayPointIndex: this.wayPointIndex, distanceTraveled: this.distanceTraveled });
        this.kill();
    }

    public override getSpawnOnDeath() {
        return [
            { enemy: SuperBat, count: 3, delay: 100 },
            { enemy: MegaGolem, count: 2, delay: 150 }
        ];
    }
}