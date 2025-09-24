import * as ex from 'excalibur';
import { Player } from '../entities/player';
import { Enemy } from '../entities/enemy';
import { PathDrawer } from '../utility/pathDrawer';
import { path } from '../utility/pathManager';

export class GameScene extends ex.Scene {
    private player: Player;
    private pathDrawer: PathDrawer;

    private enemies: Enemy[] = [];
    private enemySpawnInterval: number = 5000; // ms
    private enemySpawnTimer: number = 0;
    private minSpawnInterval: number = 1000; // ms
    // private spawnIntervalStep: number = 200; // ms
    private spawnIntervalStep: number = 1000; //for debugging

    public addEnemy(enemy: Enemy): void {
        this.enemies.push(enemy);
    }

    public removeEnemy(enemy: Enemy): void {
        this.enemies = this.enemies.filter(e => e !== enemy);
    }

    public getEnemies(): readonly Enemy[] {
        return this.enemies;
    }

    public spawnEnemy(): void {
        const enemy = new Enemy();

        enemy.eventEmitter.on("killed", (e) => {
          this.player.setGems(this.player.getGems() + e.reward);
          this.removeEnemy(enemy);
          this.remove(enemy);
        });

        enemy.eventEmitter.on("escaped", (e) => {
          this.player.setHitPoints(this.player.getHitPoints() - e.damage);
          this.removeEnemy(enemy);
          this.remove(enemy);
        });

        this.addEnemy(enemy);
        this.add(enemy);
    }

    public onInitialize(engine: ex.Engine): void {
        this.pathDrawer = new PathDrawer(path);
        this.add(this.pathDrawer);

        this.player = new Player(this);
        this.add(this.player);

        this.spawnEnemy();

        this.enemySpawnTimer = 0;
    }

    public onPostUpdate(engine: ex.Engine, elapsed: number): void {
        this.enemySpawnTimer += elapsed;
        if (this.enemySpawnTimer >= this.enemySpawnInterval) {
            this.spawnEnemy();
            this.enemySpawnTimer = 0;
            
            console.log('Interval decreased', this.enemySpawnInterval);
            if (this.enemySpawnInterval > this.minSpawnInterval) {
                this.enemySpawnInterval = Math.max(this.minSpawnInterval, this.enemySpawnInterval - this.spawnIntervalStep);
            }
        }
    }
}