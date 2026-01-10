import * as ex from 'excalibur';
import { Enemy } from './enemy';
import { path } from "../../utility/pathManager";
import { Resources } from '../../utility/resources';
import { Bat } from './bat';

export class SuperBat extends Enemy {
     constructor(scaling: number, pos: ex.Vector = path[0].clone(),
            wayPointIndex: number = 0,
            distanceTraveled: number = 0) {
            super(scaling, pos, wayPointIndex, distanceTraveled, {
              speed: 210,
              maxHealth: 260, 
              reward: 16,
              damage: 8,
              width: 63,
              height: 35,
              color: ex.Color.Transparent,
            });
    
            const sprite = Resources.SuperBat.toSprite();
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
                { enemy: Bat, count: 3, delay: 80 }
            ];
        }
}