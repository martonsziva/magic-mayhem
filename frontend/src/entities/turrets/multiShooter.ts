import * as ex from 'excalibur';

import { GameScene } from '../../scenes/gameScene';
import { Resources } from '../../utility/resources';
import { Bullet } from '../bullet';
import { Turret } from './turret';
import { GameState } from '../../config/gameState';

export class MultiShooter extends Turret {
    public static BASE_BUILDING_COST: number = 110;
    public static RADIUS: number = 100;

    public static get BUILDING_COST(): number {
            return Math.ceil(this.BASE_BUILDING_COST * GameState.costMultiplier);
        }
    
    constructor(spawnPos: ex.Vector, gameScene: GameScene) {
        super(spawnPos, gameScene); 

        this.levels = [
            {
                firerate: 500,
                damage: 9,
                radius: 100,
                cost: 110,
                sprite: Resources.MultiShooter.toSprite()
            },
            {
                firerate: 500,
                damage: 12,
                radius: 100,
                cost: 310,
                sprite: Resources.MultiShooterUpgraded.toSprite()
            },
            {
                firerate: 130,
                damage: 17,
                radius: 100,
                cost: 1050,
                sprite: Resources.MultiShooterUpgradedMax.toSprite()
            }
        ]; 
    } 

    protected shoot(target: ex.Actor, dir: ex.Vector): void {
        const directions = [
            ex.Vector.Right,
            ex.Vector.Left,
            ex.Vector.Up,
            ex.Vector.Down,
            new ex.Vector(1, 1).normalize(),
            new ex.Vector(-1, 1).normalize(),
            new ex.Vector(1, -1).normalize(),
            new ex.Vector(-1, -1).normalize(),
        ];

        if(this.currentLevel >= 2) {
            directions.push(new ex.Vector(0.5, 1).normalize());
            directions.push(new ex.Vector(-0.5, 1).normalize());
            directions.push(new ex.Vector(0.5, -1).normalize());
            directions.push(new ex.Vector(-0.5, -1).normalize());
            directions.push(new ex.Vector(1, 0.5).normalize());
            directions.push(new ex.Vector(-1, 0.5).normalize());
            directions.push(new ex.Vector(1, -0.5).normalize());
            directions.push(new ex.Vector(-1, -0.5).normalize());
        }

        for (const d of directions) {
            const bullet = new Bullet(
                this.pos.x,
                this.pos.y,
                this.pos.x + d.x * (this.radius + 50),
                this.pos.y + d.y * (this.radius + 50),
                this.radius + 20,
                this.damage
            );
            this.engine?.add(bullet);
        }
    }
}