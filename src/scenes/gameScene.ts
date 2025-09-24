import * as ex from 'excalibur';
import { Player } from '../entities/player';
import { Imp } from '../entities/imp';
import { PathDrawer } from '../utility/pathDrawer';
import { path } from '../utility/pathManager';
import { Golem } from '../entities/golem';
import { Enemy } from '../entities/enemy';

export class GameScene extends ex.Scene {
    private player: Player;
    private pathDrawer: PathDrawer;

    private enemies: Enemy[] = [];
    private enemySpawnInterval: number = 5000; // ms
    private enemySpawnTimer: number = 0;
    private minSpawnInterval: number = 1000; // ms
    private spawnIntervalStep: number = 200; // ms

    private golemSpawnInterval: number = 15000; //ms
    private golemSpawnTimer: number = 0;
    private golemSpawnIntervalStep: number = 1000;
    private golemMinSpawnInterval: number = 3000;

    public addEnemy(enemy: Enemy): void {
        this.enemies.push(enemy);
    }

    public removeEnemy(enemy: Enemy): void {
        this.enemies = this.enemies.filter(e => e !== enemy);
    }

    public getEnemies(): readonly Enemy[] {
        return this.enemies;
    }

    public spawnImp(): void {
        const imp = new Imp();

        imp.eventEmitter.on("killed", (e) => {
          this.player.setGems(this.player.getGems() + e.reward);
          this.removeEnemy(imp);
          this.remove(imp);
        });

        imp.eventEmitter.on("escaped", (e) => {
          this.player.setHitPoints(this.player.getHitPoints() - e.damage);
          this.removeEnemy(imp);
          this.remove(imp);
        });

        this.addEnemy(imp);
        this.add(imp);
    }

    public onInitialize(engine: ex.Engine): void {
        this.pathDrawer = new PathDrawer(path);
        this.add(this.pathDrawer);

        this.player = new Player(this);
        this.add(this.player);

        this.spawnImp();

        this.enemySpawnTimer = 0;
    }

    public onPostUpdate(engine: ex.Engine, elapsed: number): void {
        this.enemySpawnTimer += elapsed;
        this.golemSpawnTimer += elapsed;
        if (this.enemySpawnTimer >= this.enemySpawnInterval) {
            this.spawnImp();
            this.enemySpawnTimer = 0;
            
            if (this.enemySpawnInterval > this.minSpawnInterval) {
                this.enemySpawnInterval = Math.max(this.minSpawnInterval, this.enemySpawnInterval - this.spawnIntervalStep);
            }
        }
        if (this.golemSpawnTimer >= this.golemSpawnInterval) {
            this.spawnGolem();
            this.golemSpawnTimer = 0;

            if( this.golemSpawnInterval > this.golemMinSpawnInterval) {
                this.golemSpawnInterval = Math.max(this.golemMinSpawnInterval, this.golemSpawnInterval - this.golemSpawnIntervalStep);
            }
        }
    }

    private spawnGolem(): void {
        const golem = new Golem();

        golem.eventEmitter.on("killed", (e) => {
            this.player.setGems(this.player.getGems() + e.reward);
            this.removeEnemy(golem);
            this.remove(golem);
        });

        golem.eventEmitter.on("escaped", (e) => {
            this.player.setHitPoints(this.player.getHitPoints() - e.damage);
            this.removeEnemy(golem);
            this.remove(golem);
        });

        this.addEnemy(golem);
        this.add(golem);
    }
}