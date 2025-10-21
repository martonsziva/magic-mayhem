import { GameScene } from '../../scenes/gameScene';
import { Resources } from '../../utility/resources';
import { Bullet } from '../bullet';
import { Turret } from './turret';

export class SingleShooter extends Turret {
    public static BUILDING_COST: number = 60;
    public static RADIUS: number = 275;
    
    constructor(spawnPos: ex.Vector, gameScene: GameScene) {
        super(spawnPos, gameScene, {
            radius: SingleShooter.RADIUS,
            firerate: 480,
            damage: 9,
            upgradeCost: 210
        }); // DPS: 18.75

        const sprite = Resources.SingleShooter.toSprite();
        sprite.width = this.width;
        sprite.height = this.height;
        this.graphics.use(sprite);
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
        if(this.isUpgraded) return;

        this.isUpgraded = true;
        this.firerate = 130;

        const sprite = Resources.SingleShooterUpgraded.toSprite();
        sprite.width = this.width;
        sprite.height = this.height;
        this.graphics.use(sprite);
        //DPS: 69.23
    }
}