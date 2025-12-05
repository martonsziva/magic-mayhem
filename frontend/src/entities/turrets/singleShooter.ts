import { GameScene } from '../../scenes/gameScene';
import { Resources } from '../../utility/resources';
import { Bullet } from '../bullet';
import { Turret } from './turret';

export class SingleShooter extends Turret {
    public static BUILDING_COST: number = 60;
    public static RADIUS: number = 275;
    
    constructor(spawnPos: ex.Vector, gameScene: GameScene) {
        super(spawnPos, gameScene);
        
        this.levels = [
            {
                firerate: 470,
                damage: 8,
                radius: 275,
                cost: 60,
                sprite: Resources.SingleShooter.toSprite()
            },
            {
                firerate: 130,
                damage: 8,
                radius: 275,
                cost: 210,
                sprite: Resources.SingleShooterUpgraded.toSprite()
            },
            {
                firerate: 130,
                damage: 21,
                radius: 275,
                cost: 730,
                sprite: Resources.SingleShooterUpgradedMax.toSprite()
            }
        ]; 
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
}