import * as ex from 'excalibur';
import { Turret } from './turret';
import { GameScene } from '../../scenes/gameScene';
import { Bomb } from '../bomb';
import { Resources } from '../../utility/resources';

export class BombShooter extends Turret {
    public static BUILDING_COST: number = 160;
    public static RADIUS: number = 225;
    private explosionRadius: number = 175;
    private bombSpeed: number = 450;

    constructor(spawnPos: ex.Vector, gameScene: GameScene) {
        super(spawnPos, gameScene, {
          radius: BombShooter.RADIUS,
          firerate: 1400, 
          damage: 28,
          upgradeCost: 470
        });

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
            this.explosionRadius,
            this.bombSpeed
        );

        this.engine?.add(bomb);
    }

    public upgrade(): void {
        if(this.isUpgraded) return;

        this.isUpgraded = true;
        this.baseFirerate = 700;
        this.damage = 49;
        this.explosionRadius = 200;
        this.bombSpeed = 800;
        this.isBoosted = false;

        const sprite = Resources.BombShooterUpgraded.toSprite();
        sprite.width = this.width;
        sprite.height = this.height;
        this.graphics.use(sprite);
    }
}