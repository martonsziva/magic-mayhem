import * as ex from 'excalibur';
import { MainConfig } from '../config/mainConfig';
import { Turret } from './turret';
import { HUD } from '../ui/hud';
import { GameScene } from '../scenes/gameScene';

export class Player extends ex.Actor {
    private readonly SPEED = 350;

    //turrets
    private turrets: Turret[];
    private lastTurretPlacementTime: number = 0;
    private readonly turretPlacementInterval: number = 500;

    //resources
    private gems: number;
    private hitPoints: number;

    public setGems(amount: number) {
        this.gems = amount;
        this.hud.updateCashLbl(this.gems);
    }

    public setHitPoints(amount: number) {
        this.hitPoints = amount;
        this.hud.updateHealthLbl(this.hitPoints);
    }

    public getHitPoints(): number {
        return this.hitPoints;
    }

    public getGems(): number {
        return this.gems;
    }

    //hud
    //? Might be able to use gameScene instead of engine!
    private hud: HUD;

    private gameScene: GameScene;


    constructor(gameScene: GameScene) {
        super({
            pos: ex.vec(MainConfig.SCREEN_WIDTH / 2, MainConfig.SCREEN_HEIGHT / 2),
            width: 50,
            height: 50,
            color: ex.Color.Blue,    
        })
        this.gameScene = gameScene;
        this.turrets = [];
        this.gems = MainConfig.STARTING_CASH;
        this.hitPoints = MainConfig.STARTING_HEALTH;
        this.hud = new HUD(this.gems, this.hitPoints);
    }

    public onInitialize(engine: ex.Engine): void {
        engine.add(this.hud);
    }

    private getPressedKeys(engine: ex.Engine): ex.Keys[] {
        return engine.input.keyboard.getKeys();
    }

    private move(keysPressed: ex.Keys[]): void {
        let movement: ex.Vector = ex.Vector.Zero.clone();
        for(const key of keysPressed) {
            switch (key) {
                case ex.Keys.W:
                    movement = movement.add(ex.Vector.Up);
                    break;
                case ex.Keys.A:
                    movement = movement.add(ex.Vector.Left);
                    break;
                case ex.Keys.S:
                    movement = movement.add(ex.Vector.Down);
                    break;
                case ex.Keys.D:
                    movement = movement.add(ex.Vector.Right);
                    break;
            }
        }
        if(movement.magnitude > 0) {
            movement = movement.normalize();
        }
        this.vel = movement.scale(this.SPEED);        
    }

    private spawnTurret(): void {
        const currentTime = Date.now();
        if(this.gems < Turret.BUILDING_COST) {
            return;
        }
        if(currentTime - this.lastTurretPlacementTime < this.turretPlacementInterval) {
            return;
        }
        this.gems -= Turret.BUILDING_COST;
        this.hud.updateCashLbl(this.gems);
        this.lastTurretPlacementTime = currentTime;
        const currentScene = this.scene as GameScene;
        const turret = new Turret(this.pos, currentScene.getEnemies(), this.gameScene);
        this.turrets.push(turret);
        currentScene.add(turret)
    }

    public onPreUpdate(engine: ex.Engine, elapsed: number): void {
        const keysPressed = this.getPressedKeys(engine);

        this.move(keysPressed);

        if(keysPressed.includes(ex.Keys.Space)) {
            this.spawnTurret();
        }
    }
}