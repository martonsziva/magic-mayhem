import * as ex from 'excalibur';
import { Turret } from './turret';
import { Enemy } from '../enemies/enemy';
import { Resources } from '../../utility/resources';
import { GameScene } from '../../scenes/gameScene';
import { GameState } from '../../config/gameState';
import { Blob } from '../blob';

export class ToxicShooter extends Turret {
    public static BASE_BUILDING_COST: number = 130;
    public static RADIUS: number = 200;
    private poisonDuration: number = 7000;

    public static get BUILDING_COST(): number {
        return Math.ceil(this.BASE_BUILDING_COST * GameState.costMultiplier);
    }

    constructor(spawnPos: ex.Vector, gameScene: GameScene) {
        super(spawnPos, gameScene);

        //! Damage is dealt over time 10 damage = 10 damage per second for 3 seconds
        this.levels = [
            {
                firerate: 1200,
                damage: 10,
                radius: 200,
                cost: 130,
                sprite: Resources.ToxicShooter.toSprite()
            },
            {
                firerate: 700,
                damage: 34,
                radius: 200,
                cost: 380,
                sprite: Resources.ToxicShooterUpgraded.toSprite()
            },
            {
                firerate: 300,
                damage: 118,
                radius: 200,
                cost: 925,
                sprite: Resources.ToxicShooterUpgradedMax.toSprite()
            }
        ];
    }

    override onPreUpdate() {
        this.toggleBoost();

        const target = this.findFirstEnemyWithoutPoisonEffect();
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

    public upgrade(): void {
        super.upgrade();

        if(this.currentLevel == 2) {
            this.poisonDuration = 9000;
        } else if(this.currentLevel == 3) {
            this.poisonDuration = 12000;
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
            this.poisonDuration
        );
        this.engine?.add(blob);
    }
}