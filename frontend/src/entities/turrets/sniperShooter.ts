import * as ex from 'excalibur';
import { Turret } from './turret';
import { GameScene } from '../../scenes/gameScene';
import { Resources } from '../../utility/resources';
import { Enemy } from '../enemies/enemy';
import { Explosion } from '../explosion';

export class SniperShooter extends Turret {
    public static BUILDING_COST: number = 360;
    public static RADIUS: number = 2000;

    constructor(spawnPos: ex.Vector, gameScene: GameScene) {
        super(spawnPos, gameScene, {
            radius: SniperShooter.RADIUS,
            firerate: 1800, 
            damage: 200, 
            upgradeCost: 720 
        });

        const sprite = Resources.SniperShooter.toSprite(); 
        sprite.width = this.width;
        sprite.height = this.height;
        this.graphics.use(sprite);
    }


    override onPreUpdate() {
        this.toggleBoost();

        const target = this.findStrongestEnemyOnScreen();
        if (target) {
            const dir = target.pos.sub(this.pos).normalize();
            this.rotation = Math.atan2(dir.y, dir.x);

            const now = Date.now();
            if (now - this.lastShotTime >= this.firerate) {
                this.shoot(target, dir);
                this.lastShotTime = now;
            }
        }
    }

    protected shoot(target: Enemy, dir: ex.Vector): void {
        const mouthOffset = dir.scale(this.width / 2);
        const spawnPos = this.pos.add(mouthOffset);
      
        target.takeDamage(this.damage);
        const explosion = new Explosion(spawnPos, 0.2, 128, 128, 45);
        this.scene?.add(explosion);
    }

    public upgrade(): void {
        if(this.isUpgraded) return;

        this.isUpgraded = true;
        this.damage = 640;
        this.isBoosted = false;

        const sprite = Resources.SniperShooterUpgraded.toSprite();
        sprite.width = this.width;
        sprite.height = this.height;
        this.graphics.use(sprite);
    }
}