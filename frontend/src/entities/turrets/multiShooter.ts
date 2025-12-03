import * as ex from 'excalibur';

import { GameScene } from '../../scenes/gameScene';
import { Resources } from '../../utility/resources';
import { Bullet } from '../bullet';
import { Turret } from './turret';

export class MultiShooter extends Turret {
    public static BUILDING_COST: number = 110;
    public static RADIUS: number = 100;
    
    constructor(spawnPos: ex.Vector, gameScene: GameScene) {
        super(spawnPos, gameScene, {
            radius: MultiShooter.RADIUS,
            firerate: 500,
            damage: 9,
            upgradeCost: 310
        }); 


        const sprite = Resources.MultiShooter.toSprite();
        sprite.width = this.width;
        sprite.height = this.height;
        this.graphics.use(sprite);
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

        if(this.isUpgraded) {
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

    public upgrade(): void {
        if(this.isUpgraded) return;

        this.isUpgraded = true;
        this.baseFirerate = 400;
        this.damage = 11;
        this.isBoosted = false;

        const sprite = Resources.MultiShooterUpgraded.toSprite();
        sprite.width = this.width;
        sprite.height = this.height;
        this.graphics.use(sprite);
        //MAX_DPS: 480 SINGLE DPS: 37.5
    }
}