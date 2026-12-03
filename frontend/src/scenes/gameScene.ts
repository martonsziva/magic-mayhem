import * as ex from 'excalibur';
import { Player } from '../entities/player';
import { Imp } from '../entities/enemies/imp';
import { PathDrawer } from '../utility/pathDrawer';
import { GamePath } from '../utility/pathManager';
import { Golem } from '../entities/enemies/golem';
import { Enemy, EnemyConstructor, EnemySpawnData } from '../entities/enemies/enemy';
import { GameOverScene } from './gameOverScene';
import { Bat } from '../entities/enemies/bat';
import { MegaGolem } from '../entities/enemies/megaGolem';
import { SuperBat } from '../entities/enemies/superBat';
import { SuperMegaGolem } from '../entities/enemies/superMegaGolem';
import { PauseScene } from './pauseScene';
import { Difficulty, GameState } from '../config/gameState';
import { SandboxHud } from '../ui/sandboxHud';
import { Resources } from '../utility/resources';
import { GameClock } from '../utility/gameClock';
import { MapDefinition } from '../maps/mapDefinition';
import { DEFAULT_MAP } from '../maps/maps';

// configuration interface for easier enemy spawning management
interface SpawnConfig {
    enemyClass: EnemyConstructor;
    interval: number;
    minInterval: number;
    intervalStep: number;
    timer: number;
    waveCount?: number;
    waveIncrease?: number;
    waveDelay?: number;
}

export class GameScene extends ex.Scene {
    // game-time clock: only runs while this scene is active, so pausing freezes cooldowns and scheduled spawns
    public readonly clock: GameClock = new GameClock();

    private readonly map: MapDefinition;
    private readonly paths: GamePath[];

    private player: Player;
    private enemies: Enemy[] = [];

    // enemy spawn configurations
    private spawnConfigs: SpawnConfig[] = [
        {
            enemyClass: Imp,
            interval: 5000,
            minInterval: 2000,
            intervalStep: 100,
            timer: 0
        },
        {
            enemyClass: Golem,
            interval: 15000,
            minInterval: 5000,
            intervalStep: 300,
            timer: 0
        },
        {
            enemyClass: Bat,
            interval: 35000,
            minInterval: 20000,
            intervalStep: 2500,
            timer: 0,
            waveCount: 2,
            waveIncrease: 1,
            waveDelay: 175
        },
        {
            enemyClass: MegaGolem,
            interval: 70000,
            minInterval: 10000,
            intervalStep: 12500,
            timer: 0
        },
        {
            enemyClass: SuperBat,
            interval: 140000,
            minInterval: 25000,
            intervalStep: 40000,
            timer: 0,
            waveCount: 1,
            waveIncrease: 0.5,
            waveDelay: 125
        },
        {
            enemyClass: SuperMegaGolem,
            interval: 300000, //300000
            minInterval: 60000,
            intervalStep: 160000,
            timer: 0
        }
    ];

    // scaling values for increasing difficulty over time
    private scalingIncreaseInterval: number = 80000;
    private scalingTimer: number = 0;
    private scaling: number = 1.0;
    private scalingIntervalStep: number = 30000;
    private scalingMinInterval: number = 30000;
    private changedToSandboxManualScaling: boolean = false;

    private score: number = 0;

    constructor(map: MapDefinition = DEFAULT_MAP) {
        super();
        this.map = map;
        this.paths = [new GamePath(map.path)];
    }

    // add remove and get enemies
    public addEnemy(enemy: Enemy): void {
        this.enemies.push(enemy);
    }

    public removeEnemy(enemy: Enemy): void {
        this.enemies = this.enemies.filter(e => e !== enemy);
    }

    public getEnemies(): readonly Enemy[] {
        return this.enemies;
    }

    // spawn enemy method with event handling
    public spawnEnemy<T extends Enemy>(
        EnemyClass: EnemyConstructor<T>,
        data?: EnemySpawnData,
        path: GamePath = this.paths[0]
    ): void {
        const enemy = data
            ? new EnemyClass(this.scaling, path, data.pos, data.wayPointIndex, data.distanceTraveled)
            : new EnemyClass(this.scaling, path, path.start.clone(), 0, 0);

        if (data?.statusEffects) {
            data.statusEffects.forEach(effect => {
                enemy.addStatusEffect(effect.clone());
            });
        }


        enemy.eventEmitter.on('spawnOnDeath', (data) => {
            const spawnRules = enemy.getSpawnOnDeath();

            spawnRules.forEach(rule => {
                for (let i = 0; i < rule.count; i++) {
                    // children continue on the same path their parent was walking
                    this.clock.schedule(i * rule.delay, () => {
                        this.spawnEnemy(rule.enemy, data, enemy.getPath());
                    });
                }
            });
        });

        enemy.eventEmitter.on("killed", (e) => {
            this.player.setGems(this.player.getGems() + e.reward);
            this.score += e.pointReward;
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

                const gameOverScene = new GameOverScene(this.score);
                if ('gameOverScene' in this.engine.scenes) {
                    this.engine.removeScene('gameOverScene');
                }
                this.engine.addScene('gameOverScene', gameOverScene);
                this.engine.goToScene('gameOverScene');
            }
        });

        this.addEnemy(enemy);
        this.add(enemy);
    }

    // initialize the game scene
    public onInitialize(engine: ex.Engine): void {
        if (this.map.backgroundColor) {
            this.backgroundColor = this.map.backgroundColor;
        }

        for (const gamePath of this.paths) {
            this.add(new PathDrawer(gamePath.waypoints, this.map.pathColor));
        }

        this.player = new Player(this);
        this.add(this.player);

        // add sandbox hud for sandbox mode
        if (GameState.difficulty === Difficulty.SANDBOX) {
            const sandboxHud = new SandboxHud(this, [
                { icon: Resources.Imp, enemyClass: Imp },
                { icon: Resources.Golem, enemyClass: Golem },
                { icon: Resources.Bat, enemyClass: Bat },
                { icon: Resources.MegaGolem, enemyClass: MegaGolem },
                { icon: Resources.SuperBat, enemyClass: SuperBat },
                { icon: Resources.SuperMegaGolem, enemyClass: SuperMegaGolem },
            ]);
            this.add(sandboxHud);
        }

        this.spawnEnemy(Imp);
    }

    // advance game time before any actor updates
    public onPreUpdate(engine: ex.Engine, elapsed: number): void {
        this.clock.tick(elapsed);
    }

    // update spawn timers and scaling values
    public onPostUpdate(engine: ex.Engine, elapsed: number): void {
        // handle pause input
        if (engine.input.keyboard.wasPressed(ex.Keys.Escape)) {
            engine.timescale = 0;
            const pauseScene = new PauseScene();
            if ('pauseScene' in engine.scenes) {
                engine.removeScene('pauseScene');
            }
            engine.addScene('pauseScene', pauseScene);
            engine.goToScene('pauseScene');
        }

        // skip updates if manual scaling is set in sandbox mode
        if(this.changedToSandboxManualScaling) {
            return;
        }
        // Handle all enemy spawns
        this.spawnConfigs.forEach(config => {
            config.timer += elapsed;

            if (config.timer >= config.interval) {
                // Spawn wave or single enemy
                const count = config.waveCount || 1;
                for (let i = 0; i < count; i++) {
                    if (config.waveDelay) {
                        this.clock.schedule(i * config.waveDelay, () => this.spawnEnemy(config.enemyClass));
                    } else {
                        this.spawnEnemy(config.enemyClass);
                    }
                }

                config.timer = 0;

                // Reduce interval
                if (config.interval > config.minInterval) {
                    config.interval = Math.max(config.minInterval, config.interval - config.intervalStep);
                }

                // Increase wave count if applicable
                if (config.waveCount && config.waveIncrease) {
                    config.waveCount += config.waveIncrease;
                }
            }
        });

        // Handle scaling
        this.scalingTimer += elapsed;
        if (this.scalingTimer >= this.scalingIncreaseInterval) {
            if (this.scaling >= 5.0) {
                const superMegaConfig = this.spawnConfigs.find(
                    cfg => cfg.enemyClass === SuperMegaGolem
                );
                if (superMegaConfig) {
                    superMegaConfig.minInterval = 10000;
                }
            }
            if (this.scaling >= 6.0) {
                this.scaling += 1.0;
            } else if (this.scaling >= 2.0) {
                this.scaling += 0.4;
            } else {
                this.scaling += 0.1;
            }
            console.log('Scaling increased to:', this.scaling.toFixed(2));
            this.scalingTimer = 0;
            this.scalingIncreaseInterval = Math.max(
                this.scalingMinInterval,
                this.scalingIncreaseInterval - this.scalingIntervalStep
            );
        }
    }

    public getPlayer(): Player {
        return this.player;
    }

    public getMap(): MapDefinition {
        return this.map;
    }

    // true if the position is on (or too close to) any enemy path of this map
    public isOnPath(pos: ex.Vector, pathWidth: number = 50): boolean {
        return this.paths.some(gamePath => gamePath.isPositionOnPath(pos, pathWidth));
    }

    public setScaling(scaling: number): void {
        this.scaling = scaling;
        this.changedToSandboxManualScaling = true;
    }
}