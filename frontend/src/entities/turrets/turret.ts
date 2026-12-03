import * as ex from 'excalibur';
import { GameScene } from '../../scenes/gameScene';
import { Enemy } from '../enemies/enemy';
import { TurretLevel } from './turretLevel';
import { GameState } from '../../config/gameState';
import { PoisonEffect } from '../enemies/status/poisonEffect';
import { GlueEffect } from '../enemies/status/glueEffect';

export abstract class Turret extends ex.Actor {
    protected radius: number;
    protected firerate: number;
    protected baseFirerate: number;
    protected isBoosted: boolean = false;
    protected damage: number;
    protected upgradeCost: number;
    protected lastShotTime = Number.NEGATIVE_INFINITY;
    protected engine: ex.Engine | null = null;
    protected gameScene: GameScene;
    protected isUpgraded: boolean = false;

    protected lastUpgradeTime = Number.NEGATIVE_INFINITY;
    protected readonly upgradeInterval = 500;

    protected currentLevel = 1;
    protected maxLevel = 3;

    protected levels: TurretLevel[] = []

    private highlightCircle: ex.Actor | null = null;
    private costLabel: ex.Label | null = null;
    private isHighlighted: boolean = false;

    public setIsBoosted(value: boolean) {
        this.isBoosted = value;
    }

    // set default value in constructor
    constructor(
        spawnPos: ex.Vector,
        gameScene: GameScene, ) {
        super({
            pos: spawnPos,
            width: 50,
            height: 50,
            color: ex.Color.Transparent,
        });

        this.gameScene = gameScene;
   
    }

    public getUpgradeCost(): number {
        if (this.currentLevel >= this.maxLevel) return Infinity;

        const baseCost = this.levels[this.currentLevel].cost;
        return Math.ceil(baseCost * GameState.costMultiplier);
    }

    public canUpgrade(): boolean {
        const now = this.gameScene.clock.now;
        if(now - this.lastUpgradeTime < this.upgradeInterval) return false;
        return this.currentLevel < this.maxLevel;
    }

    onInitialize(engine: ex.Engine): void {
        super.onInitialize(engine);

        this.engine = engine;

        // Apply level 1 stats & sprite
        const lvl = this.levels[0];
        const nextLvl = this.levels[1];

        this.damage = lvl.damage;
        this.baseFirerate = lvl.firerate;
        this.firerate = lvl.firerate;
        this.upgradeCost = nextLvl.cost;

        if (lvl.radius !== undefined) {
            this.radius = lvl.radius;
        }

        lvl.sprite.width = this.width;
        lvl.sprite.height = this.height;
        this.graphics.use(lvl.sprite);
    }

    // find the enemy with the highest hp on the screen
    protected findStrongestEnemyOnScreen(): Enemy | null {
        let strongestEnemy: Enemy | null = null;
        let highestHealth = -1;

        for (const enemy of this.gameScene.getEnemies()) {
            const health = enemy.getBaseMaxHealth();
            if (health > highestHealth) {
                strongestEnemy = enemy;
                highestHealth = health;
            } else if (health === highestHealth) {
            //if equal health, choose the one with the highest progress
            const highestProgress = strongestEnemy ? strongestEnemy.progressPercent : -1;
                if (highestProgress < enemy.progressPercent) {
                    strongestEnemy = enemy;
                }
            }   
        }
        return strongestEnemy;
    }

    // find the closest enemy within the radius
    protected findClosestEnemy(): Enemy | null {
        let closestEnemy: Enemy | null = null;
        let closestDistance = Infinity;

        for (const enemy of this.gameScene.getEnemies()) {
            const dist = this.pos.distance(enemy.pos);
            if (dist <= this.radius && dist < closestDistance) {
                closestEnemy = enemy;
                closestDistance = dist;
            }
        }
        return closestEnemy;
    }

    // find the first enemy within the radius
    protected findFirstEnemy(): Enemy | null {
        let firstEnemy: Enemy | null = null;
        let maxProgress = -1;

        for (const enemy of this.gameScene.getEnemies()) {
            if (enemy.progressPercent > maxProgress && this.pos.distance(enemy.pos) <= this.radius) {
                firstEnemy = enemy;
                maxProgress = enemy.progressPercent;
            }
        }
        return firstEnemy;
    }

    protected findFirstEnemyWithoutPoisonEffect(): Enemy | null {
        let firstEnemy: Enemy | null = null;
        let maxProgress = -1;

        for (const enemy of this.gameScene.getEnemies()) {
            if (!enemy.hasEffect(PoisonEffect) && enemy.progressPercent > maxProgress && this.pos.distance(enemy.pos) <= this.radius) {
                firstEnemy = enemy;
                maxProgress = enemy.progressPercent;
            }
        }
        return firstEnemy;
    }

    protected findFirstEnemyWithoutGlueEffect(): Enemy | null {
        let firstEnemy: Enemy | null = null;
        let maxProgress = -1;

        for (const enemy of this.gameScene.getEnemies()) {
            if (!enemy.hasEffect(GlueEffect) && enemy.progressPercent > maxProgress && this.pos.distance(enemy.pos) <= this.radius) {
                firstEnemy = enemy;
                maxProgress = enemy.progressPercent;
            }
        }
        return firstEnemy;
    }

    protected toggleBoost(): void {
        const player = this.gameScene.getPlayer();
        const radius = player.getRadius();
        const boost = player.getBoostMultiplier();
        const dist = this.pos.distance(player.pos);
        if(dist <= radius) {
            if(!this.isBoosted) {
                this.isBoosted = true;
                this.firerate = this.baseFirerate * boost;
            }
        } else {
            if(this.isBoosted) {
                this.isBoosted = false;
                this.firerate = this.baseFirerate;
            }
        }
    }

    // rotate and shoot towards target
    public onPreUpdate(): void {
        this.toggleBoost();

        const target = this.findFirstEnemy();
        if (target) {
            const dir = target.pos.sub(this.pos).normalize();
            this.rotation = Math.atan2(dir.y, dir.x);

            const now = this.gameScene.clock.now;
            if (now - this.lastShotTime >= this.firerate) {
                this.shoot(target, dir);
                this.lastShotTime = now;
            }
        }
    }

    // abstract shoot method
    protected abstract shoot(target: Enemy, dir: ex.Vector): void;

    // abstract upgrade method
    // public abstract upgrade(): void;
    public upgrade(): void {
        if (!this.canUpgrade()) return;

        const now = this.gameScene.clock.now;
        this.lastUpgradeTime = now;
        
        this.currentLevel++;
        const lvl = this.levels[this.currentLevel - 1];
        const nextLvl = this.levels[this.currentLevel] || null;

        this.damage = lvl.damage;
        this.baseFirerate = lvl.firerate;
        this.firerate = lvl.firerate;
        if (lvl.radius) this.radius = lvl.radius;
        if(nextLvl) this.upgradeCost = nextLvl.cost;
        this.isBoosted = false;

        lvl.sprite.width = this.width;
        lvl.sprite.height = this.height;
        this.graphics.use(lvl.sprite);
    }

    // highlight turret when selected
    public highlight(): void {
        if(this.isHighlighted || !this.canUpgrade()) return;
        this.isHighlighted = true;

        this.highlightCircle = new ex.Actor({
            pos: this.pos.clone(),
            z: this.z - 1,
        });

        const circle = new ex.Circle({
            radius: this.width * 0.8,
            color: ex.Color.Yellow,
            opacity: 0.3,
        });

        this.highlightCircle.graphics.use(circle);
        this.engine?.add(this.highlightCircle);

        this.costLabel = new ex.Label({
            font: new ex.Font({ family: 'Arial', size: 16, color: ex.Color.Yellow , textAlign: ex.TextAlign.Center }),
            text: `${this.getUpgradeCost()}💎`,
            pos: ex.vec(this.pos.x,this.pos.y - this.height - 10 ),
            color: ex.Color.Yellow,
        });

        this.engine?.add(this.costLabel);
    }

    // remove highlight from turret
    public removeHighlight() {
        if (!this.isHighlighted) return;
        this.isHighlighted = false;

        if (this.highlightCircle) {
            this.engine?.remove(this.highlightCircle);
            this.highlightCircle = null;
        }

        if (this.costLabel) {
            this.engine?.remove(this.costLabel);
            this.costLabel = null;
        }

        this.actions.clearActions();
    }  
}