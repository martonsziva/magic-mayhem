import * as ex from 'excalibur';
import { Bullet } from './bullet';
import { GameScene } from '../scenes/gameScene';
import { Enemy } from './enemy';
import { Resources } from '../utility/resources';


//TODO: make this class abstract -> implement more different turret types

export class Turret extends ex.Actor {
    public static readonly BUILDING_COST = 50;

    private radius = 250;
    private firerate = 400; //ms
    private lastShotTime = 0;
    private damage = 5;

    // private enemies: ex.Actor[] = [];

    private engine: ex.Engine | null = null;

    private gameScene: GameScene;

    constructor(spawnPos: ex.Vector, gameScene: GameScene) {
        super({
            pos: spawnPos,
            width: 50,
            height: 50,
            color: ex.Color.Transparent,    
        })
        const sprite = Resources.Turret.toSprite();
        sprite.width = this.width;
        sprite.height = this.height;
        this.graphics.use(sprite);
        
        this.gameScene = gameScene;
    }

    //? Maybe use gameScene instead of engine
    onInitialize(engine: ex.Engine): void {
        this.engine = engine;
    }

    private findClosestEnemy(): Enemy | null {
        let closestEnemy: Enemy | null = null;
        let closestDistance = Infinity;

        for (const enemy of this.gameScene.getEnemies()) {
            const dist = this.pos.distance(enemy.pos);
            if(dist <= this.radius && dist < closestDistance) {
                closestEnemy = enemy;
                closestDistance = dist;
            }
        }
        return closestEnemy;
    }

    private findFirstEnemy(): Enemy | null {
        let firstEnemy: Enemy | null = null;
        let maxProgress = -1;

        for (const enemy of this.gameScene.getEnemies()) {
            if(enemy.progressPercent > maxProgress && this.pos.distance(enemy.pos) <= this.radius) {
                firstEnemy = enemy;
                maxProgress = enemy.progressPercent;
            }
        }

        return firstEnemy;
    }

    public onPreUpdate(): void {
        const closest = this.findFirstEnemy();
        if (closest) {
            const dir = closest.pos.sub(this.pos).normalize();
            this.rotation = Math.atan2(dir.y, dir.x);
        
    
            const now = Date.now();
            if (now - this.lastShotTime >= this.firerate) {
              this.shoot(closest, dir);
              this.lastShotTime = now;
            }
        }
    }

    private shoot(target: ex.Actor, dir: ex.Vector): void {
        const mouthOffset = dir.scale(this.width / 2); 
        const spawnPos = this.pos.add(mouthOffset);

        const bullet = new Bullet(spawnPos.x, spawnPos.y, target.pos.x, target.pos.y, this.radius + 50, this.damage);
        this.engine?.add(bullet);
    }
}