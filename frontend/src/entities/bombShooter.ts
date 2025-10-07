import * as ex from 'excalibur';
import { Turret } from './turret';
import { GameScene } from '../scenes/gameScene';
import { Bomb } from './bomb';
import { Resources } from '../utility/resources';

export class BombShooter extends Turret {
  public static BUILDING_COST: number = 120;
  public static RADIUS: number = 200;

  constructor(spawnPos: ex.Vector, gameScene: GameScene) {
    super(spawnPos, gameScene, {
      radius: BombShooter.RADIUS,
      firerate: 1500, 
      damage: 20, 
    });// DPS: 13.3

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
      200 
    );

    this.engine?.add(bomb);
  }
}
