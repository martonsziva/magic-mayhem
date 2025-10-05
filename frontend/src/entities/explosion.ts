import * as ex from 'excalibur';
import { Resources } from '../utility/resources';

export class Explosion extends ex.Actor {
    private readonly frameCount: number = 4;
    private readonly frameDuration: number = 60; //ms
  
    constructor(pos: ex.Vector, frameWidth = 128, frameHeight = 128) {
    super({
      pos,
      anchor: ex.Vector.Half,
      width: frameWidth,
      height: frameHeight,
      collisionType: ex.CollisionType.PreventCollision,
    });
  }

  onInitialize(engine: ex.Engine): void {
    const sheet = ex.SpriteSheet.fromImageSource({
      image: Resources.Explosion,
      grid: {
        rows: 1,
        columns: this.frameCount,
        spriteWidth: this.width,
        spriteHeight: this.height,
      },
    });

    const explosionAnim = ex.Animation.fromSpriteSheet(
      sheet,
      ex.range(0, this.frameCount - 1),
      this.frameDuration 
    );
    explosionAnim.strategy = ex.AnimationStrategy.End;

    this.graphics.use(explosionAnim);

    explosionAnim.events.on('end', () => {
      this.kill(); 
    });
  }
}
