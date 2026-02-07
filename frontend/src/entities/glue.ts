import * as ex from 'excalibur';
import { Enemy } from './enemies/enemy';
import { Resources } from '../utility/resources';
import { GameScene } from '../scenes/gameScene';
import { Explosion } from './explosion';
import { GlueEffect } from './enemies/status/glueEffect';

export class Glue extends ex.Actor {
    private readonly speed: number;
    private readonly explosionRadius: number;
    private readonly damage: number;
    private readonly range: number;
    private readonly startPos: ex.Vector;
    private readonly gameScene: GameScene;
    private readonly slowDuration: number;
    private readonly slowAmount: number;

    private exploded = false;

    // set default values in constructor
    constructor(
        x: number,
        y: number,
        targetX: number,
        targetY: number,
        range: number,
        damage: number,
        gameScene: GameScene,
        explosionRadius: number = 100,
        speed: number = 500,
        slowDuration: number,
        slowAmount: number) {
        super({
          pos: new ex.Vector(x, y),
          width: 40,
          height: 40,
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
        this.speed = speed;
        this.slowDuration = slowDuration;
        this.slowAmount = slowAmount;

        const dir = new ex.Vector(targetX - x, targetY - y).normalize();
        this.vel = dir.scale(this.speed);
    }

    // add collision detection
    onInitialize(engine: ex.Engine): void {
        this.on('collisionstart', (evt) => {
            if(this.exploded) return;

            const other = evt.other.owner;
            if (other instanceof Enemy) {
                this.exploded = true;
                this.explode();
            }
        });
    }

    // handle explosion logic
    private explode(): void {
        for (const enemy of this.gameScene.getEnemies()) {
            const dist = this.pos.distance(enemy.pos);
            if (dist <= this.explosionRadius) {
                // enemy.takeDamage(this.damage);

                enemy.addStatusEffect(new GlueEffect(this.slowDuration, this.slowAmount))
            }
        }

        let explosion;
        if(this.explosionRadius > 200) {
            explosion = new Explosion(this.pos, 1.2, 128, 128, 60);
        } else {
            explosion = new Explosion(this.pos, 1, 128, 128, 60);
        }
        this.scene?.add(explosion);

        this.kill();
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