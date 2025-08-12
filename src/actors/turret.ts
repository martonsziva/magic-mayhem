import * as ex from 'excalibur';
import { Enemy } from './enemy';


//TODO: make this class abstract -> implement more different turret types

export class Turret extends ex.Actor {
    public static readonly BUILDING_COST = 50;

    private radius = 250;
    private firerate = 1000;
    private lastShotTime = 0;

    // private enemies: ex.Actor[] = [];

    constructor(spawnPos: ex.Vector, private enemies: readonly Enemy[]) {
        super({
            pos: spawnPos,
            width: 50,
            height: 50,
            color: ex.Color.Red,    
        })
    }

    public onInitialize(engine: ex.Engine): void {
        
    }

    private findClosestEnemy() {
        let closestEnemy: Enemy | null = null;
        let closestDistance = Infinity;

        for (const enemy of this.enemies) {
            const dist = this.pos.distance(enemy.pos);
            if(dist <= this.radius && dist < closestDistance) {
                closestEnemy = enemy;
                closestDistance = dist;
            }
        }
        return closestEnemy;
    }

    public onPreUpdate(engine: ex.Engine, delta: number): void {
        const now = Date.now();
        if (now - this.lastShotTime < this.firerate) return;

        let closest: Enemy | null = this.findClosestEnemy();

        if(closest) {
            this.shoot(closest);
            this.lastShotTime = now;
        }
    }

    private shoot(enemy: ex.Actor) {
        //TODO: implement shooting - enemy loses hp, spawn bullet
        console.log(`Shooting at enemy at ${enemy.pos.x}, ${enemy.pos.y}`);
    }
}