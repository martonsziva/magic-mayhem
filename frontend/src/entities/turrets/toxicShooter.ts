import * as ex from 'excalibur';
import { Turret } from './turret';
import { Enemy } from '../enemies/enemy';
import { Resources } from '../../utility/resources';
import { GameScene } from '../../scenes/gameScene';
import { GameState } from '../../config/gameState';
import { Blob } from '../blob';

export class ToxicShooter extends Turret {
    public static BASE_BUILDING_COST: number = 90;
    private slowAmount: number = 0.8;
    private slowDuration: number = 5000;
    public static RADIUS: number = 300;

    public static get BUILDING_COST(): number {
        return Math.ceil(this.BASE_BUILDING_COST * GameState.costMultiplier);
    }

    constructor(spawnPos: ex.Vector, gameScene: GameScene) {
        super(spawnPos, gameScene);

        //! Damage is dealt over time 10 damage = 10 damage per second for 3 seconds
        this.levels = [
            {
                firerate: 2000,
                damage: 6,
                radius: 300,
                cost: 90,
                sprite: Resources.ToxicShooter.toSprite()
            },
            {
                firerate: 900,
                damage: 17,
                radius: 300,
                cost: 240,
                sprite: Resources.ToxicShooterUpgraded.toSprite()
            },
            {
                firerate: 200,
                damage: 93,
                radius: 300,
                cost: 725,
                sprite: Resources.ToxicShooterUpgradedMax.toSprite()
            }
        ];
    }

    override onPreUpdate() {
        this.toggleBoost();

        const target = this.findFirstEnemyWithoutEffect();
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

    public upgrade(): void {
        super.upgrade();

        if(this.currentLevel == 2) {
            this.slowAmount = 0.8;
            this.slowDuration = 7000;
        } else if(this.currentLevel == 3) {
            this.slowAmount = 0.8;
            this.slowDuration = 10000;
        }
    }

    protected shoot(target: Enemy, dir: ex.Vector): void {
        const mouthOffset = dir.scale(this.width / 2);
        const spawnPos = this.pos.add(mouthOffset);

        const blob = new Blob(
            spawnPos.x,
            spawnPos.y,
            target.pos.x,
            target.pos.y,
            this.radius + 50,
            this.damage,
            this.slowDuration,
            this.slowAmount
        );
        this.engine?.add(blob);
    }
}