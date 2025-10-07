import * as ex from 'excalibur';
import { GameScene } from '../scenes/gameScene';
import { Enemy } from './enemy';

export abstract class Turret extends ex.Actor {
  protected radius: number;
  protected firerate: number;
  protected damage: number;

  protected upgradeCost: number;

  protected lastShotTime = 0;
  protected engine: ex.Engine | null = null;
  protected gameScene: GameScene;

  protected isUpgraded: boolean = false;

  constructor(
    spawnPos: ex.Vector,
    gameScene: GameScene,
    options: {
      radius?: number;
      firerate?: number;
      damage?: number;
      upgradeCost?: number;
    } = {}
  ) {
    super({
      pos: spawnPos,
      width: 50,
      height: 50,
      color: ex.Color.Transparent,
    });

    this.radius = options.radius ?? 250;
    this.firerate = options.firerate ?? 400;
    this.damage = options.damage ?? 5;
    this.gameScene = gameScene;
    this.upgradeCost = options.upgradeCost ?? 500;
  }


  onInitialize(engine: ex.Engine): void {
    this.engine = engine;
  }
  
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

  public onPreUpdate(): void {
    const target = this.findFirstEnemy();
    if (target) {
      const dir = target.pos.sub(this.pos).normalize();
      this.rotation = Math.atan2(dir.y, dir.x);

      const now = Date.now();
      if (now - this.lastShotTime >= this.firerate) {
        this.shoot(target, dir);
        this.lastShotTime = now;
      }
    }
  }

  protected abstract shoot(target: Enemy, dir: ex.Vector): void;

  public abstract upgrade(): void;

  public getIsUpgraded(): boolean {
    return this.isUpgraded;
  }

  public getUpgradeCost(): number {
    return this.upgradeCost;
}
}
