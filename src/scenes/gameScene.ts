import * as ex from 'excalibur';
import { Player } from '../entities/player';
import { Imp } from '../entities/imp';
import { PathDrawer } from '../utility/pathDrawer';
import { path } from '../utility/pathManager';
import { Golem } from '../entities/golem';
import { Enemy } from '../entities/enemy';
import { GameOverScene } from './gameOverScene';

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

    private score: number = 0;

    public addEnemy(enemy: Enemy): void {
        this.enemies.push(enemy);
    }

    public removeEnemy(enemy: Enemy): void {
        this.enemies = this.enemies.filter(e => e !== enemy);
    }

    public getEnemies(): readonly Enemy[] {
        return this.enemies;
    }

    public spawnEnemy<T extends Enemy>(EnemyClass: new () => T): void {
        const enemy = new EnemyClass();

        enemy.eventEmitter.on("killed", (e) => {
            this.player.setGems(this.player.getGems() + e.reward);
            this.score += e.reward;
            this.removeEnemy(enemy);
            this.remove(enemy);
        });

        enemy.eventEmitter.on("escaped", (e) => {
            this.player.setHitPoints(this.player.getHitPoints() - e.damage);
            this.removeEnemy(enemy);
            this.remove(enemy);
            if (this.player.getHitPoints() <= 0) {
                this.enemies.forEach(e => this.remove(e));
                this.enemies = [];

                const gameOverScene = new GameOverScene(this.score); // fresh game
                if('gameOverScene' in this.engine.scenes) {
                    this.engine.removeScene('gameOverScene');
                }
                this.engine.addScene('gameOverScene', gameOverScene);
                this.engine.goToScene('gameOverScene');
            }
        });

        this.addEnemy(enemy);
        this.add(enemy);
    }


    public onInitialize(engine: ex.Engine): void {
        this.pathDrawer = new PathDrawer(path);
        this.add(this.pathDrawer);

        this.player = new Player(this);
        this.add(this.player);

        this.spawnEnemy(Imp);

        this.enemySpawnTimer = 0;
    }

    public onPostUpdate(engine: ex.Engine, elapsed: number): void {
        this.enemySpawnTimer += elapsed;
        this.golemSpawnTimer += elapsed;
        if (this.enemySpawnTimer >= this.enemySpawnInterval) {
            this.spawnEnemy(Imp);
            this.enemySpawnTimer = 0;
            
            if (this.enemySpawnInterval > this.minSpawnInterval) {
                this.enemySpawnInterval = Math.max(this.minSpawnInterval, this.enemySpawnInterval - this.spawnIntervalStep);
            }
        }
        if (this.golemSpawnTimer >= this.golemSpawnInterval) {
            this.spawnEnemy(Golem);
            this.golemSpawnTimer = 0;

            if( this.golemSpawnInterval > this.golemMinSpawnInterval) {
                this.golemSpawnInterval = Math.max(this.golemMinSpawnInterval, this.golemSpawnInterval - this.golemSpawnIntervalStep);
            }
        }
    }
}