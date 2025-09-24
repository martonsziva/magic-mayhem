import * as ex from 'excalibur';
import { Enemy } from './enemy';
import { Bullet } from './bullet';
import { GameScene } from '../scenes/gameScene';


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

    constructor(spawnPos: ex.Vector, private enemies: readonly Enemy[], gameScene: GameScene) {
        super({
            pos: spawnPos,
            width: 50,
            height: 50,
            color: ex.Color.Red,    
        })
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
        const now = Date.now();
        if (now - this.lastShotTime < this.firerate) return;

        let closest: Enemy | null = this.findFirstEnemy();

        if(closest) {
            this.shoot(closest);
            this.lastShotTime = now;
        }
    }

    private shoot(enemy: ex.Actor): void {
        //TODO: implement shooting - enemy loses hp, spawn bullet
        const bullet = new Bullet(this.pos.x, this.pos.y, enemy.pos.x, enemy.pos.y, this.radius + 50, this.damage);
        this.engine?.add(bullet);
        // console.log(`Shooting at enemy at ${enemy.pos.x}, ${enemy.pos.y}`);
    }
}