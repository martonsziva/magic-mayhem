import * as ex from 'excalibur';
import { Enemy } from './enemy';
import { Resources } from '../utility/resources';
import { GameScene } from '../scenes/gameScene';

export class Bomb extends ex.Actor {
  private readonly SPEED: number = 600;
  private readonly explosionRadius: number;
  private readonly damage: number;
  private readonly range: number;
  private readonly startPos: ex.Vector;
  private readonly gameScene: GameScene;

  constructor(
    x: number,
    y: number,
    targetX: number,
    targetY: number,
    range: number,
    damage: number,
    gameScene: GameScene,
    explosionRadius: number = 100
  ) {
    super({
      pos: new ex.Vector(x, y),
      width: 20,
      height: 20,
      color: ex.Color.Transparent,
    });

    const sprite = ex.Sprite.from(Resources.Bomb);
    sprite.width = this.width;
    sprite.height = this.height;
    this.graphics.use(sprite);

    this.damage = damage;
    this.range = range;
    this.startPos = new ex.Vector(x, y);
    this.gameScene = gameScene;
    this.explosionRadius = explosionRadius;

    const dir = new ex.Vector(targetX - x, targetY - y).normalize();
    this.vel = dir.scale(this.SPEED);
  }

  onInitialize(engine: ex.Engine): void {
    this.on('collisionstart', (evt) => {
      const other = evt.other.owner;
      if (other instanceof Enemy) {
        this.explode();
      }
    });
  }

  private explode(): void {
    for (const enemy of this.gameScene.getEnemies()) {
      const dist = this.pos.distance(enemy.pos);
      if (dist <= this.explosionRadius) {
        // const distanceFactor = 1 - dist / this.explosionRadius;
        // const actualDamage = this.damage * distanceFactor;
        enemy.takeDamage(this.damage);
      }
    }

    // Optionally show a quick explosion effect
    // const explosion = new ex.Circle({
    //   radius: this.explosionRadius / 2,
    //   color: ex.Color.Red,
    //   opacity: 0.4,
    // });

    // const explosionActor = new ex.Actor({
    //   pos: this.pos.clone(),
    //   anchor: ex.Vector.Half,
    // });
    // explosionActor.graphics.use(explosion);
    // this.scene?.add(explosionActor);

    // explosionActor.actions.scaleTo(2, 2, 500).fade(0, 500).callMethod(() => explosionActor.kill());

    // Destroy the bomb itself
    this.kill();
  }

  onPostUpdate(engine: ex.Engine, delta: number): void {
    const travelled = this.pos.distance(this.startPos);
    if (travelled > this.range) {
      this.kill();
    }
  }
}
