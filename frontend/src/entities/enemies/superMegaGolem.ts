import * as ex from "excalibur";
import { Enemy } from "./enemy";
import { GamePath } from "../../utility/pathManager";
import { Resources } from "../../utility/resources";
import { SuperBat } from "./superBat";
import { MegaGolem } from "./megaGolem";

export class SuperMegaGolem extends Enemy {
    constructor(scaling: number, path: GamePath, pos: ex.Vector = path.start.clone(),
        wayPointIndex: number = 0,
        distanceTraveled: number = 0) {
        super(scaling, path, pos, wayPointIndex, distanceTraveled, Resources.SuperMegaGolem, {
          speed: 20,
          maxHealth: 27500, 
          reward: 60,
          damage: 100,
          width: 120,
          height: 120,
          color: ex.Color.Transparent,
        });
    }

    protected override killByPlayer(): void {
        if (!this.isAlive) return;
        this.isAlive = false;
        this.removeHealthBar();
        this.eventEmitter.emit('killed', { reward: this.reward, pointReward: this.pointReward });
        this.eventEmitter.emit('spawnOnDeath', { pos: this.pos.clone(), wayPointIndex: this.wayPointIndex, distanceTraveled: this.distanceTraveled, statusEffects: this.cloneActiveEffects() });
        this.kill();
    }

    public override getSpawnOnDeath() {
        return [
            { enemy: SuperBat, count: 3, delay: 100 },
            { enemy: MegaGolem, count: 2, delay: 150 }
        ];
    }
}