import * as ex from 'excalibur';
import {path} from '../utility/pathManager'

export class Enemy extends ex.Actor {
    private wayPointIndex: number = 0;
    private readonly SPEED: number = 150;
    protected readonly maxHealth: number = 60;
    private hitPoints: number = this.maxHealth;

    protected healthBarBg: ex.Actor;
    protected healthBarFg: ex.Actor;

    constructor() {
        super({
            pos: path[0].clone(),
            width: 30,
            height: 30,
            color: ex.Color.Brown,  
        });

        this.healthBarBg = new ex.Actor({
            pos: new ex.Vector(0, -this.height/2 - 6),  // 25 = width / 2
            width: 50,
            height: 6,
            color: ex.Color.Gray
        });
        
        this.healthBarFg = new ex.Actor({
            pos: new ex.Vector(-25, -this.height/2 - 9), // 9 = height + height/2
            width: 50,
            height: 6,
            color: ex.Color.Red,
            anchor: ex.Vector.Zero // Anchor it to the left
        });

        this.addChild(this.healthBarBg);
        this.addChild(this.healthBarFg);
    }

    onPostUpdate(engine: ex.Engine, delta: number): void {
        //if path end kill
        //TODO: make player lose health
        if(this.wayPointIndex >= path.length) {
            this.kill();
            return;
        }

        const target = path[this.wayPointIndex];
        const direction = target.sub(this.pos).normalize();
        this.vel = direction.scale(this.SPEED);

        if(this.pos.distance(target) < 5) {
            this.wayPointIndex++;
        }
    }

    public takeDamage(damage: number) : void {
        this.hitPoints -= damage;
        console.log("current hp: " + this.hitPoints);
        if(this.hitPoints <= 0) {
            this.kill();
            console.log("Entity dead")
        }
        this.updateHealthLabel();
    }

    public isDead(): boolean {
        return this.hitPoints <= 0;
    }

    protected updateHealthLabel(): void {
        const healthPercentage = this.hitPoints / this.maxHealth;
        this.healthBarFg.scale.x = healthPercentage;
    }
}