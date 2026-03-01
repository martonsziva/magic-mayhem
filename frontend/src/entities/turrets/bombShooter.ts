import * as ex from 'excalibur';
import { Turret } from './turret';
import { GameScene } from '../../scenes/gameScene';
import { Bomb } from '../bomb';
import { Resources } from '../../utility/resources';
import { GameState } from '../../config/gameState';

export class BombShooter extends Turret {
    public static BASE_BUILDING_COST: number = 160;
    public static RADIUS: number = 225;
    private explosionRadius: number = 175;
    private bombSpeed: number = 450;
    private readonly explosionRadiusPerLevel: number = 25;
    private readonly bombSpeedPerLevel: number = 315;

    public static get BUILDING_COST(): number {
            return Math.ceil(this.BASE_BUILDING_COST * GameState.costMultiplier);
        }

    constructor(spawnPos: ex.Vector, gameScene: GameScene) {
        super(spawnPos, gameScene);

        this.levels = [
            {
                firerate: 1400,
                damage: 31,
                radius: 225,
                cost: 160,
                sprite: Resources.BombShooter.toSprite()
            },
            {
                firerate: 700,
                damage: 52,
                radius: 225,
                cost: 470,
                sprite: Resources.BombShooterUpgraded.toSprite()
            },
            {
                firerate: 550,
                damage: 255,
                radius: 225,
                cost: 1800,
                sprite: Resources.BombShooterUpgradedMax.toSprite()
            }
        ]; 

        const sprite = Resources.BombShooter.toSprite(); 
        sprite.width = this.width;
        sprite.height = this.height;
        this.graphics.use(sprite);
    }

    protected shoot(target: ex.Actor, dir: ex.Vector): void {
        const mouthOffset = dir.scale(this.width / 2);
        const spawnPos = this.pos.add(mouthOffset);

        const bomb = new Bomb(
            spawnPos.x,
            spawnPos.y,
            target.pos.x,
            target.pos.y,
            this.radius + 100,
            this.damage,
            this.gameScene,
            this.explosionRadius + (this.currentLevel - 1) * this.explosionRadiusPerLevel,
            this.bombSpeed + (this.currentLevel - 1) * this.bombSpeedPerLevel
        );

        this.engine?.add(bomb);
    }
}