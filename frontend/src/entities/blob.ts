import * as ex from 'excalibur';
import { Enemy } from './enemies/enemy';
import { Resources } from '../utility/resources';
import { GlueEffect } from './enemies/status/glueEffect';
import { PoisonEffect } from './enemies/status/poisonEffect';

export class Blob extends ex.Actor {
    private readonly SPEED: number = 1500;
    private range: number;
    private startPos: ex.Vector;
    private damage: number;
    private slowDuration: number;
    private slowMultiplier: number;

    private hasHit = false;
    
    // set default values in constructor
    constructor(x: number, y: number, targetX: number, targetY: number, range: number, damage: number, slowDuration: number, slowMultiplier: number) {
        super({
            pos: new ex.Vector(x, y),
            width: 16,
            height: 16,
            color: ex.Color.Transparent,
        });

        const sprite = ex.Sprite.from(Resources.Blob);
        sprite.width = this.width;
        sprite.height = this.height;
        this.graphics.use(sprite);

        this.range = range;
        this.startPos = new ex.Vector(x, y);
        this.damage = damage;
        this.slowDuration = slowDuration;
        this.slowMultiplier = slowMultiplier;
        const direction = new ex.Vector(targetX - x, targetY - y).normalize();
        this.vel = direction.scale(this.SPEED);
    }

    // add collision detection
    onInitialize(engine: ex.Engine): void {
        this.on('collisionstart', (event) => {
            if (this.hasHit) return;

            const other = event.other.owner;            
            if (other instanceof Enemy) {
                if(other.hasEffect(GlueEffect)) {
                    return;
                }
                this.hasHit = true;
                other.addStatusEffect(new GlueEffect(this.slowDuration, this.slowMultiplier));
                other.addStatusEffect(new PoisonEffect(this.slowDuration, this.damage));
                other.takeDamage(this.damage); 
                this.kill();
            }
        });
    }

    // handle movement and range checking
    onPostUpdate(engine: ex.Engine, delta: number): void {
        // Remove bullet if out of bounds
        if (this.pos.x < 0 || this.pos.x > engine.drawWidth || this.pos.y < 0 || this.pos.y > engine.drawHeight) {
            this.kill();
            return;
        }

        const travelled = this.pos.distance(this.startPos);
        if (travelled > this.range) {
            this.kill();
        }
    }
}