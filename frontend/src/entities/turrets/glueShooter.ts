import { GameState } from '../../config/gameState';
import { GameScene } from '../../scenes/gameScene';
import { Resources } from '../../utility/resources';
import { Glue } from '../glue';
import { Turret } from './turret';

export class GlueShooter extends Turret {
    public static BASE_BUILDING_COST: number = 80;
    public static RADIUS: number = 325;
    private slowDuration: number = 12000;
    private slowAmount: number = 0.8;
    private explosionRadius: number = 100;
    private speed: number = 600;

    public static get BUILDING_COST(): number {
        return Math.ceil(this.BASE_BUILDING_COST * GameState.costMultiplier);
    }
    
    constructor(spawnPos: ex.Vector, gameScene: GameScene) {
        super(spawnPos, gameScene);
        
        this.levels = [
            {
                firerate: 1600,
                damage: 0,
                radius: 325,
                cost: 80,
                sprite: Resources.GlueShooter.toSprite()
            },
            {
                firerate: 1300,
                damage: 0,
                radius: 325,
                cost: 210,
                sprite: Resources.GlueShooterUpgraded.toSprite()
            },
            {
                firerate: 600,
                damage: 0,
                radius: 325,
                cost: 730,
                sprite: Resources.GlueShooterUpgradedMax.toSprite()
            }
        ]; 
    } 
    
    override onPreUpdate() {
        this.toggleBoost();

        const target = this.findFirstEnemyWithoutGlueEffect();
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
            this.slowAmount = 0.65;
            this.explosionRadius = 150;
            this.speed = 800;
        } else if(this.currentLevel == 3) {
            this.slowAmount = 0.5;
            this.explosionRadius = 200;
            this.speed = 1000;
        }
    }

    protected shoot(target: ex.Actor, dir: ex.Vector): void {
        const mouthOffset = dir.scale(this.width / 2);
        const spawnPos = this.pos.add(mouthOffset);

        const bullet = new Glue(
            spawnPos.x,
            spawnPos.y,
            target.pos.x,
            target.pos.y,
            this.radius + 50,
            this.damage,
            this.gameScene,
            this.explosionRadius,
            this.speed,
            this.slowDuration,
            this.slowAmount
        );
        this.engine?.add(bullet);
    }
}