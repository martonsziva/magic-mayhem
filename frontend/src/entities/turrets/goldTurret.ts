import * as ex from 'excalibur';
import { Turret } from './turret';
import { Resources } from '../../utility/resources';
import { GameScene } from '../../scenes/gameScene';
import { Bullet } from '../bullet';
import { Gem } from '../gem';
import { GameState } from '../../config/gameState';

export class GoldTurret extends Turret {
    public static BASE_BUILDING_COST: number = 120;
    public static RADIUS: number = 250;
    private gemValue: number = 8; // value back in 150 seconds

    //spawning config
    private gemSpawnInterval: number = 10000; // spawn gem every 10 seconds
    private lastGemSpawnTime: number = 0;

    public static get BUILDING_COST(): number {
            return Math.ceil(this.BASE_BUILDING_COST * GameState.costMultiplier);
        }

    constructor(spawnPos: ex.Vector, gameScene: GameScene) {
        super(spawnPos, gameScene);

        this.levels = [
            {
                firerate: 700,
                damage: 6,
                radius: 250,
                cost: 100,
                sprite: Resources.GemTurret.toSprite()
            },
            {
                firerate: 700,
                damage: 10,
                radius: 250,
                cost: 380,
                sprite: Resources.GemTurretUpgraded.toSprite()
            },
            {
                firerate: 700,
                damage: 18,
                radius: 250,
                cost: 1700,
                sprite: Resources.GemTurretUpgradedMax.toSprite()
            }
        ]; 

        const now = this.gameScene.clock.now;
        this.lastGemSpawnTime = now;
    }

    protected shoot(target: ex.Actor, dir: ex.Vector): void {
        const mouthOffset = dir.scale(this.width / 2);
        const spawnPos = this.pos.add(mouthOffset);

        const bullet = new Bullet(
            spawnPos.x,
            spawnPos.y,
            target.pos.x,
            target.pos.y,
            this.radius + 50,
            this.damage
        );
        this.engine?.add(bullet);
    }

    public upgrade(): void {
        super.upgrade();

        if(this.currentLevel == 2) {
            this.gemValue = 70; // value back in 108 seconds
            this.gemSpawnInterval = 20000;
        } else if(this.currentLevel == 3) {
            this.gemValue = 400; // value back in 85 seconds
            this.gemSpawnInterval = 20000;
        }
    }

    private spawnGem(): void {
        const spawnRadius = 60; 
        const angle = Math.random() * Math.PI * 2;
        const gemX = this.pos.x + Math.cos(angle) * spawnRadius;
        const gemY = this.pos.y + Math.sin(angle) * spawnRadius;

        const gemActor = new Gem(gemX, gemY, this.gemValue);
        this.engine?.add(gemActor);
    }

    public onPreUpdate(): void {
        super.onPreUpdate();
        
        const now = this.gameScene.clock.now;
        if (now - this.lastGemSpawnTime >= this.gemSpawnInterval) {
            this.spawnGem();
            this.lastGemSpawnTime = now;
        }
    }
}