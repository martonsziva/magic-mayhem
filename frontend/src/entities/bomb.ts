import * as ex from 'excalibur';
import { Enemy } from './enemies/enemy';
import { Resources } from '../utility/resources';
import { GameScene } from '../scenes/gameScene';
import { Explosion } from './explosion';

export class Bomb extends ex.Actor {
    private readonly SPEED: number = 500;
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
        explosionRadius: number = 100) {
        super({
          pos: new ex.Vector(x, y),
          width: 26,
          height: 26,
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
                enemy.takeDamage(this.damage);
            }
        }

        const explosion = new Explosion(this.pos, 1, 128, 128, 60);
        this.scene?.add(explosion);

        this.kill();
    }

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