import * as ex from 'excalibur';
import { Player } from '../entities/player';
import { Imp } from '../entities/enemies/imp';
import { PathDrawer } from '../utility/pathDrawer';
import { path } from '../utility/pathManager';
import { Golem } from '../entities/enemies/golem';
import { Enemy } from '../entities/enemies/enemy';
import { GameOverScene } from './gameOverScene';
import { Bat } from '../entities/enemies/bat';
import { MegaGolem } from '../entities/enemies/megaGolem';

export class GameScene extends ex.Scene {
    private player: Player;
    private pathDrawer: PathDrawer;

    private enemies: Enemy[] = [];

    //TODO: Randomize spawn timers
    private enemySpawnInterval: number = 5000; // ms
    private enemySpawnTimer: number = 0;
    private minSpawnInterval: number = 2000; // ms
    private spawnIntervalStep: number = 100; // ms

    private golemSpawnInterval: number = 15000; //ms
    private golemSpawnTimer: number = 0;
    private golemSpawnIntervalStep: number = 300;
    private golemMinSpawnInterval: number = 5000;

    private batSpawnInterval: number = 35000;
    private batSpawnTimer: number = 0;
    private batWaveCount: number = 2;
    private readonly batWaveIncrease: number = 1;
    private batSpawnIntervalStep: number = 2500;
    private batMinSpawnInterval: number = 20000;

    private megaGolemSpawnInterval: number = 70000; //ms
    private megaGolemSpawnTimer: number = 0;
    private megaGolemSpawnIntervalStep: number = 10000;
    private megaGolemMinSpawnInterval: number = 5000;

    private scalingIncreaseInterval: number = 75000;
    private scalingTimer: number = 0;
    private scaling: number = 1.0;
    private scalingIntervalStep: number = 35000; //35000
    private scalingMinInterval: number = 20000; //20000
    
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

    public spawnEnemy<T extends Enemy>(EnemyClass: new (scaling: number,
        pos?: ex.Vector,
        wayPointIndex?: number,
        distanceTraveled?: number) => T, data?: { pos: ex.Vector; wayPointIndex: number; distanceTraveled: number }): void {
        const enemy = data ? new EnemyClass(this.scaling, data.pos, data.wayPointIndex, data.distanceTraveled): new EnemyClass(this.scaling, path[0].clone(), 0, 0);

        enemy.eventEmitter.on('spawnOnDeath', (data) => {
            for(let i = 0; i< 3; i++) {
                setTimeout(() => {
                    this.spawnEnemy(Bat, data);
                }, i * 100);
            }
            for(let i = 0; i < 2; i++) {
                setTimeout(() => {
                    this.spawnEnemy(Golem, data);
                }, i * 150);
            }
        });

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
        this.batSpawnTimer += elapsed;
        this.megaGolemSpawnTimer += elapsed;
        this.scalingTimer += elapsed;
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
        if(this.batSpawnTimer >= this.batSpawnInterval) {
            for (let i = 0; i < this.batWaveCount; i++) {
                setTimeout(() => {
                    this.spawnEnemy(Bat);
                }, i * 200);
            }
            this.batSpawnTimer = 0;
            if(this.batSpawnInterval > this.batMinSpawnInterval) {
                this.batSpawnInterval = Math.max(this.batMinSpawnInterval, this.batSpawnInterval - this.batSpawnIntervalStep);
            }
            this.batWaveCount += this.batWaveIncrease;
        }
        if(this.megaGolemSpawnTimer >= this.megaGolemSpawnInterval) {
            this.spawnEnemy(MegaGolem);
            this.megaGolemSpawnTimer = 0;

            if(this.megaGolemSpawnInterval > this.megaGolemMinSpawnInterval) {
                this.megaGolemSpawnInterval = Math.max(this.megaGolemMinSpawnInterval, this.megaGolemSpawnInterval - this.megaGolemSpawnIntervalStep);
            }
        }
        if(this.scalingTimer >= this.scalingIncreaseInterval) {
            if(this.scaling >= 2.5) {
                this.scalingMinInterval = 4000;
            }
            this.scaling += 0.1;
            console.log(`Scaling increased to ${this.scaling.toFixed(1)}`); 
            this.scalingTimer = 0;
            this.scalingIncreaseInterval = Math.max(this.scalingMinInterval, this.scalingIncreaseInterval - this.scalingIntervalStep);
        }
    }
}