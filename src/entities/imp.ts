import * as ex from 'excalibur';
import {path, pathSegmentLengths, totalPathLength} from '../utility/pathManager'

//TODO: move to seperate file
interface EnemyEvents {
  killed: { reward: number };
  escaped: { damage: number };
}

//TODO: rename class to IMP
//TODO: create generic Enemy class and extend it with Golem, Imp, Bat, etc
export class Imp extends ex.Actor {
    private wayPointIndex: number = 0;
    private distanceTraveled: number = 0;
    private readonly SPEED: number = 150;
    protected readonly maxHealth: number = 60;
    private hitPoints: number = this.maxHealth;
    private isAlive: boolean = true;
    private readonly reward: number = 10;
    private readonly damage: number = 1; 

    protected healthBarBg: ex.Actor;
    protected healthBarFg: ex.Actor;

    public eventEmitter = new ex.EventEmitter<EnemyEvents>();
    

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

    public get progressPercent(): number {
        return (this.distanceTraveled / totalPathLength) * 100;
    }

    public killByPlayer(): void {
      if (!this.isAlive) return;
      this.isAlive = false;
      this.kill();
      this.eventEmitter.emit("killed", { reward: this.reward });
    }

    public escape(): void {
      if (!this.isAlive) return;
      this.isAlive = false;
      this.kill();
      this.eventEmitter.emit("escaped", { damage: this.damage });
    }

    onPostUpdate(engine: ex.Engine, delta: number): void {
        //if path end kill
        if(this.wayPointIndex >= path.length) {
            this.escape();
            return;
        }

        const target = path[this.wayPointIndex];
        const direction = target.sub(this.pos).normalize();
        this.vel = direction.scale(this.SPEED);

        const moveDist = this.SPEED * (delta / 1000);
        this.distanceTraveled += moveDist;

        
        if(this.pos.distance(target) < 5) {
            this.wayPointIndex++;
        }
    }

    public takeDamage(damage: number) : void {
        this.hitPoints -= damage;
        console.log("current hp: " + this.hitPoints);
        if(this.hitPoints <= 0) {
            this.killByPlayer();
        }
        this.updateHealthLabel();
    }

    protected updateHealthLabel(): void {
        const healthPercentage = this.hitPoints / this.maxHealth;
        this.healthBarFg.scale.x = healthPercentage;
    }
}