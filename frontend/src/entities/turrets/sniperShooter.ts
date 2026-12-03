import * as ex from 'excalibur';
import { Turret } from './turret';
import { GameScene } from '../../scenes/gameScene';
import { Resources } from '../../utility/resources';
import { Enemy } from '../enemies/enemy';
import { Explosion } from '../animations/explosion';
import { GameState } from '../../config/gameState';

export class SniperShooter extends Turret {
    public static BASE_BUILDING_COST: number = 360;
    public static RADIUS: number = 2000;

    public static get BUILDING_COST(): number {
            return Math.ceil(this.BASE_BUILDING_COST * GameState.costMultiplier);
    }

    constructor(spawnPos: ex.Vector, gameScene: GameScene) {
        super(spawnPos, gameScene);

        this.levels = [
            {
                firerate: 1800,
                damage: 200,
                radius: 2000,
                cost: 360,
                sprite: Resources.SniperShooter.toSprite()
            },
            {
                firerate: 1800,
                damage: 640,
                radius: 2000,
                cost: 720,
                sprite: Resources.SniperShooterUpgraded.toSprite()
            },
            {
                firerate: 1800,
                damage: 3500,
                radius: 2000,
                cost: 3200,
                sprite: Resources.SniperShooterUpgradedMax.toSprite()
            }
        ]; 
    }


    override onPreUpdate() {
        this.toggleBoost();

        const target = this.findStrongestEnemyOnScreen();
        if (target) {
            const dir = target.pos.sub(this.pos).normalize();
            this.rotation = Math.atan2(dir.y, dir.x);

            const now = this.gameScene.clock.now;
            if (now - this.lastShotTime >= this.firerate) {
                this.shoot(target, dir);
                this.lastShotTime = now;
            }
        }
    }

    protected shoot(target: Enemy, dir: ex.Vector): void {
        if (!target || target.isKilled()) return;

        const mouthOffset = dir.scale(this.width / 2);
        const spawnPos = this.pos.add(mouthOffset);
      
        target.takeDamage(this.damage);
        const explosion = new Explosion(spawnPos, 0.2, 128, 128, 45);
        this.scene?.add(explosion);
    }
}