import * as ex from "excalibur";
import { Enemy } from "./enemy";
import { GamePath } from "../../utility/pathManager";
import { Resources } from "../../utility/resources";
import { Bat } from "./bat";
import { Golem } from "./golem";

export class MegaGolem extends Enemy {
    constructor(scaling: number, path: GamePath, pos: ex.Vector = path.start.clone(),
        wayPointIndex: number = 0,
        distanceTraveled: number = 0) {
        super(scaling, path, pos, wayPointIndex, distanceTraveled, Resources.MegaGolem, {
          speed: 42,
          maxHealth: 1200, 
          reward: 40,
          damage: 15,
          width: 100,
          height: 100,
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
            { enemy: Golem, count: 3, delay: 150 }
        ];
    }
}