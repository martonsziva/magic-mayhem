import * as ex from 'excalibur';
import { Resources } from '../../utility/resources';

export class GlueExplosion extends ex.Actor {
    private readonly frameCount: number = 4;
    private readonly frameDuration: number; //ms

    private readonly scaleFactor: number;
  
    // set default values in constructor
    constructor(pos: ex.Vector, scaleFactor = 1, frameWidth = 128, frameHeight = 128, frameDuration = 60) {
        super({ 
            pos,
            anchor: ex.Vector.Half,
            width: frameWidth,
            height: frameHeight,
            collisionType: ex.CollisionType.PreventCollision,
        });

        this.scaleFactor = scaleFactor;
        this.frameDuration = frameDuration;
    }

    // add explosion animation
    onInitialize(engine: ex.Engine): void {
        const sheet = ex.SpriteSheet.fromImageSource({
            image: Resources.GlueExplosion,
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
        
        this.scale = ex.vec(this.scaleFactor, this.scaleFactor);

        explosionAnim.events.on('end', () => {
          this.kill(); 
        });
    }
}