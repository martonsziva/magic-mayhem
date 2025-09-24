import * as ex from 'excalibur';
import { Imp } from './imp';
import { Enemy } from './enemy';

export class Bullet extends ex.Actor {
    private readonly SPEED: number = 1000;
    private range: number;
    private startPos: ex.Vector;
    private damage: number;
    
    constructor(x: number, y: number, targetX: number, targetY: number, range: number, damage: number) {
        super({
            pos: new ex.Vector(x, y),
            width: 10,
            height: 10,
            color: ex.Color.Yellow,
        });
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
            console.log("Bullet out of bounds, removing.");
            this.kill();
            return;
        }
        // Calculate distance travelled
        const travelled = this.pos.distance(this.startPos);

        if (travelled > this.range) {
            console.log("Bullet exceeded range, removing.");
            this.kill();
        }
    }
}