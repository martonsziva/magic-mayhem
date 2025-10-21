import * as ex from 'excalibur';
import { Imp } from './enemies/imp';
import { Enemy } from './enemies/enemy';
import { Resources } from '../utility/resources';

export class Bullet extends ex.Actor {
    private readonly SPEED: number = 1000;
    private range: number;
    private startPos: ex.Vector;
    private damage: number;
    
    constructor(x: number, y: number, targetX: number, targetY: number, range: number, damage: number) {
        super({
            pos: new ex.Vector(x, y),
            width: 16,
            height: 16,
            color: ex.Color.Transparent,
        });

        const sprite = ex.Sprite.from(Resources.Bullet);
        sprite.width = this.width;
        sprite.height = this.height;
        this.graphics.use(sprite);

        this.range = range;
        this.startPos = new ex.Vector(x, y);
        this.damage = damage;
        const direction = new ex.Vector(targetX - x, targetY - y).normalize();
        this.vel = direction.scale(this.SPEED);
    }

    onInitialize(engine: ex.Engine): void {
        this.on('collisionstart', (event) => {
            const other = event.other.owner;
            
            if (other instanceof Enemy) {
                other.takeDamage(this.damage); 
                this.kill();
            }
        });
    }

    onPostUpdate(engine: ex.Engine, delta: number): void {
        // Remove bullet if out of bounds
        if (this.pos.x < 0 || this.pos.x > engine.drawWidth || this.pos.y < 0 || this.pos.y > engine.drawHeight) {
            this.kill();
            return;
        }
        // Calculate distance travelled
        const travelled = this.pos.distance(this.startPos);

        if (travelled > this.range) {
            this.kill();
        }
    }
}