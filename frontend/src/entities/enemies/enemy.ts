import * as ex from 'excalibur';
import { GamePath } from '../../utility/pathManager';
import { GameState } from '../../config/gameState';
import { StatusEffect } from './status/statusEffect';
import { Resources } from '../../utility/resources';

// where a newly spawned enemy starts (used when an enemy splits into smaller ones on death)
export interface EnemySpawnData {
    pos: ex.Vector;
    wayPointIndex: number;
    distanceTraveled: number;
    statusEffects?: StatusEffect[];
}

export interface EnemyEvents {
    killed: { reward: number, pointReward: number };
    escaped: { damage: number };
    spawnOnDeath: EnemySpawnData;
}

// constructor signature shared by every enemy type
export type EnemyConstructor<T extends Enemy = Enemy> = new (
    scaling: number,
    path: GamePath,
    pos?: ex.Vector,
    wayPointIndex?: number,
    distanceTraveled?: number
) => T;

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
    protected readonly pointReward: number;
    protected activeEffects: StatusEffect[] = [];
    protected speedMultiplier: number = 1;

    protected readonly path: GamePath;
    protected wayPointIndex: number = 0;
    protected distanceTraveled: number = 0;

    protected healthBarBg: ex.Actor;
    protected healthBarFg: ex.Actor;

    public eventEmitter = new ex.EventEmitter<EnemyEvents>();
    protected sprite: ex.Sprite;

    // set default values in constructor
    constructor(scaling: number,
        path: GamePath,
        pos: ex.Vector = path.start.clone(),
        wayPointIndex: number = 0,
        distanceTraveled: number = 0,
        resource: ex.ImageSource = Resources.Bat,
        config: EnemyConfig) {
        super({
            pos: pos,
            width: config.width,
            height: config.height,
            color: config.color,
        });

        this.collider.set(ex.Shape.Circle(this.width / 2));
        this.sprite = resource.toSprite();
        this.sprite.width = this.width;
        this.sprite.height = this.height;
        this.graphics.use(this.sprite);

        this.speed = config.speed * GameState.speedMultiplier * GameState.speedScale(scaling);
        this.maxHealth = config.maxHealth * GameState.healthScale(scaling);
        this.baseMaxHealth = config.maxHealth;
        this.hitPoints = config.maxHealth * GameState.healthScale(scaling);
        this.reward = config.reward * GameState.rewardScale(scaling);
        this.pointReward = config.reward;
        this.damage = config.damage;

        this.path = path;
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

        this.addChild(this.healthBarBg);
        this.addChild(this.healthBarFg);
    }

    // add health bar to the game
    onInitialize(engine: ex.Engine): void {

    }

    // get progress as a percentage of total path length
    public get progressPercent(): number {
        return (this.distanceTraveled / this.path.totalLength) * 100;
    }

    // handle being killed by player
    protected killByPlayer(): void {
        if (!this.isAlive) return;
        this.isAlive = false;
        this.removeHealthBar();
        this.eventEmitter.emit('killed', { reward: this.reward, pointReward: this.pointReward });
        this.kill();
    }
    // handle getting to the end of the path
    public escape(): void {
        if (!this.isAlive) return;
        this.isAlive = false;
        this.removeHealthBar();
        this.eventEmitter.emit('escaped', { damage: this.damage });
        this.kill();
    }

    // remove health bar from the game
    protected removeHealthBar(): void {
        if (this.healthBarBg && !this.healthBarBg.isKilled()) {
            this.healthBarBg.kill();
        }
        if (this.healthBarFg && !this.healthBarFg.isKilled()) {
            this.healthBarFg.kill();
        }
    }

    // update enemy position along path
    onPostUpdate(engine: ex.Engine, delta: number): void {
        if (!this.isAlive) return;

        const waypoints = this.path.waypoints;

        if (this.wayPointIndex >= waypoints.length) {
            this.escape();
            return;
        }

        this.updateStatusEffects(delta);

        let moveDist = this.speed * this.speedMultiplier * (delta / 1000);

        while (moveDist > 0 && this.wayPointIndex < waypoints.length - 1) {
            const next = waypoints[this.wayPointIndex + 1];
            const toNext = next.sub(this.pos);
            const distanceToNext = toNext.size;

            if (moveDist >= distanceToNext) {
                this.pos = next.clone();
                this.distanceTraveled += distanceToNext;
                moveDist -= distanceToNext;
                this.wayPointIndex++;
            } else {
                const direction = toNext.normalize();
                const step = direction.scale(moveDist);
                this.pos = this.pos.add(step);
                this.distanceTraveled += moveDist;
                moveDist = 0;
            }
        }

        if (this.wayPointIndex >= waypoints.length - 1) {
            this.escape();
            return;
        }

        const nextTarget = waypoints[this.wayPointIndex + 1];
        const dir = nextTarget.sub(this.pos).normalize();
        this.graphics.current.rotation = Math.atan2(dir.y, dir.x);

        this.healthBarBg.pos = new ex.Vector(0, -this.height/2 - 6);
        this.healthBarFg.pos = new ex.Vector(-25, -this.height/2 - 9);
    }

    public cloneActiveEffects(): StatusEffect[] {
        return this.activeEffects.map(effect => effect.clone());
    }

    // handle taking damage
    public takeDamage(damage: number): void {
        this.hitPoints -= damage;
        if (this.hitPoints <= 0) {
            this.killByPlayer();
        }
        this.updateHealthLabel();
    }

    // update health bar based on current hit points
    protected updateHealthLabel(): void {
        const healthPercentage = this.hitPoints / this.maxHealth;
        this.healthBarFg.scale.x = healthPercentage;
    }

    // get base max health without scaling
    public getBaseMaxHealth(): number {
        return this.baseMaxHealth;
    }

    public getSpawnOnDeath(): Array<{ enemy: EnemyConstructor; count: number; delay: number }> {
        return [];
    }

    public getPath(): GamePath {
        return this.path;
    }

    public addStatusEffect(effect: StatusEffect) {
        this.activeEffects.push(effect);
    }

    protected updateStatusEffects(delta: number) {
        this.speedMultiplier = 1;

        for (let i = this.activeEffects.length - 1; i >= 0; i--) {
            const effect = this.activeEffects[i];
            effect.update(delta, this);

            if (effect.isExpired()) {
                effect.onRemove?.(this);
                this.activeEffects.splice(i, 1);
            }
        }
    }

    public hasEffect(effectType: new (...args: any[]) => StatusEffect): boolean {
        return this.activeEffects.some(effect => effect instanceof effectType);
    }

    public getSpeedMultiplier(): number {
        return this.speedMultiplier;
    }

    public setSpeedMultiplier(speedMultiplier: number): void {
        this.speedMultiplier = speedMultiplier;
    }

    public getSprite(): ex.Sprite {
        return this.sprite;
    }
}