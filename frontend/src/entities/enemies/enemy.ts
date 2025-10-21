import * as ex from 'excalibur';
import { path, totalPathLength } from '../../utility/pathManager';

export interface EnemyEvents {
    killed: { reward: number };
    escaped: { damage: number };
    spawnOnDeath?: { pos: ex.Vector; wayPointIndex: number; distanceTraveled: number };
}

export interface EnemyConfig {
    speed: number;
    maxHealth: number;
    reward: number;
    damage: number;
    width: number;
    height: number;
    color: ex.Color;
}

export abstract class Enemy extends ex.Actor {
    protected readonly speed: number;
    protected readonly maxHealth: number;
    private baseMaxHealth: number;
    protected hitPoints: number;
    protected isAlive: boolean = true;
    protected readonly reward: number;
    protected readonly damage: number;

    protected wayPointIndex: number = 0;
    protected distanceTraveled: number = 0;

    protected healthBarBg: ex.Actor;
    protected healthBarFg: ex.Actor;

    public eventEmitter = new ex.EventEmitter<EnemyEvents>();

    constructor(scaling: number,  pos: ex.Vector = path[0].clone(),
        wayPointIndex: number = 0,
        distanceTraveled: number = 0,
        config: EnemyConfig) {
        super({
            pos: pos,
            width: config.width,
            height: config.height,
            color: config.color,
        });

        this.collider.set(ex.Shape.Circle(this.width / 2));

        this.speed = config.speed * scaling;
        this.maxHealth = config.maxHealth * scaling;
        this.baseMaxHealth = config.maxHealth;
        this.hitPoints = config.maxHealth * scaling;
        this.reward = config.reward;
        this.damage = config.damage;

        this.wayPointIndex = wayPointIndex;
        this.distanceTraveled = distanceTraveled;

        this.healthBarBg = new ex.Actor({ pos: new ex.Vector(0, -this.height/2 - 6),
            width: 50,
            height: 6,
            color: ex.Color.Gray
        });
    
        this.healthBarFg = new ex.Actor({
            pos: new ex.Vector(-25, -this.height / 2 - 9),
            width: 50,
            height: 6,
            color: ex.Color.Red,
            anchor: ex.Vector.Zero, // Anchor it to the left
        });
    }

    onInitialize(engine: ex.Engine): void {
        engine.add(this.healthBarBg);
        engine.add(this.healthBarFg);
    }
  
    public get progressPercent(): number {
        return (this.distanceTraveled / totalPathLength) * 100;
    }

    protected killByPlayer(): void {
        if (!this.isAlive) return;
        this.isAlive = false;
        this.removeHealthBar();
        this.kill();
        this.eventEmitter.emit('killed', { reward: this.reward });
    }

    public escape(): void {
        if (!this.isAlive) return;
        this.isAlive = false;
        this.removeHealthBar();
        this.kill();
        this.eventEmitter.emit('escaped', { damage: this.damage });
    }

    protected removeHealthBar(): void {
        this.healthBarBg.kill();
        this.healthBarFg.kill();
    }

    onPostUpdate(engine: ex.Engine, delta: number): void {
        if (this.wayPointIndex >= path.length) {
          this.escape();
          return;
        }

        const target = path[this.wayPointIndex];
        const direction = target.sub(this.pos).normalize();
        this.vel = direction.scale(this.speed);

        this.rotation = Math.atan2(direction.y, direction.x);

        this.healthBarBg.pos = this.pos.add(new ex.Vector(0, -this.height/2 - 6));
        this.healthBarFg.pos = this.pos.add(new ex.Vector(-25, -this.height/2 - 9));

        const moveDist = this.speed * (delta / 1000);
        this.distanceTraveled += moveDist;

        if (this.pos.distance(target) < 5) {
          this.wayPointIndex++;
        }
    }

    public takeDamage(damage: number): void {
        this.hitPoints -= damage;
        if (this.hitPoints <= 0) {
          this.killByPlayer();
        }
        this.updateHealthLabel();
    }

    protected updateHealthLabel(): void {
        const healthPercentage = this.hitPoints / this.maxHealth;
        this.healthBarFg.scale.x = healthPercentage;
    }

    public getBaseMaxHealth(): number {
        return this.baseMaxHealth;
    }
}