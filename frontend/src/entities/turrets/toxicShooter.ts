import * as ex from 'excalibur';
import { Turret } from './turret';
import { Enemy } from '../enemies/enemy';
import { Resources } from '../../utility/resources';
import { GameScene } from '../../scenes/gameScene';
import { GameState } from '../../config/gameState';
import { Blob } from '../blob';

export class ToxicShooter extends Turret {
    //TODO: Add damage over time effect
    // Level 1-3: deal some over time damage
    // Level 2: deal splash damage
    // Level 3: increase slow effect, and dps
    //! COLOR : YELLOW TOXIC
    public static BASE_BUILDING_COST: number = 40;
    private slowAmount: number = 0.75;
    private slowDuration: number = 7000;
    public static RADIUS: number = 300;

    public static get BUILDING_COST(): number {
        return Math.ceil(this.BASE_BUILDING_COST * GameState.costMultiplier);
    }

    constructor(spawnPos: ex.Vector, gameScene: GameScene) {
        super(spawnPos, gameScene);

        //! Damage is dealt over time 10 damage = 10 damage per second for 3 seconds
        this.levels = [
            {
                firerate: 1000,
                damage: 0,
                radius: 300,
                cost: 40,
                sprite: Resources.ToxicShooter.toSprite()
            },
            {
                firerate: 800,
                damage: 10,
                radius: 300,
                cost: 120,
                sprite: Resources.ToxicShooterUpgraded.toSprite()
            },
            {
                firerate: 400,
                damage: 58,
                radius: 300,
                cost: 525,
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
            this.slowAmount = 0.7;
        } else if(this.currentLevel == 3) {
            this.slowAmount = 0.6;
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