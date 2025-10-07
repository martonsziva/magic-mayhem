import * as ex from 'excalibur';
import { MainConfig } from '../config/mainConfig';
import { Turret } from './turret';
import { HUD } from '../ui/hud';
import { GameScene } from '../scenes/gameScene';
import { Enemy } from './enemy';
import { Bullet } from './bullet';
import { Resources } from '../utility/resources';
import { SingleShooter } from './singleShooter';
import { MultiShooter } from './multiShooter';
import { BombShooter } from './bombShooter';

export class Player extends ex.Actor {
    private readonly SPEED = 350;
    private readonly radius = 300;

    private firerate = 135; //ms
    private lastShotTime = 0;
    private damage = 4;

    //turrets
    private turrets: Turret[];
    private lastTurretPlacementTime: number = 0;
    private readonly turretPlacementInterval: number = 500;

    private turretOptions = [SingleShooter, MultiShooter, BombShooter];
    private selectedTurretOptionIndex: number = 0;

    private radiusIndicator: ex.Actor;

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
            width: 70,
            height: 70,
            color: ex.Color.Transparent,    
        })

        this.radiusIndicator = new ex.Actor({
            pos: this.pos.clone(),
            z: this.z - 1
        });

        const circleGraphic = new ex.Circle({
            radius: SingleShooter.RADIUS,
            color: ex.Color.LightGray,
            opacity: 0.05
        });
        this.radiusIndicator.graphics.use(circleGraphic);

        this.gameScene = gameScene;
        this.turrets = [];
        this.gems = MainConfig.STARTING_CASH;
        this.hitPoints = MainConfig.STARTING_HEALTH;
        this.hud = new HUD(this.gems, this.hitPoints);

        const sprite = Resources.Player.toSprite();
        sprite.width = this.width;
        sprite.height = this.height;
        this.graphics.use(sprite);
    }   

    public onInitialize(engine: ex.Engine): void {
        engine.add(this.hud);
        engine.add(this.radiusIndicator);
    }

    private getPressedKeys(engine: ex.Engine): ex.Keys[] {
        return engine.input.keyboard.getKeys();
    }

    private move(keysPressed: ex.Keys[]): void {
        let movement: ex.Vector = ex.Vector.Zero.clone();
        for(const key of keysPressed) {
            switch (key) {
                case ex.Keys.W:
                case ex.Keys.Up:
                    movement = movement.add(ex.Vector.Up);
                    break;
                case ex.Keys.A:
                case ex.Keys.Left:
                    movement = movement.add(ex.Vector.Left);
                    break;
                case ex.Keys.S:
                case ex.Keys.Down:
                    movement = movement.add(ex.Vector.Down);
                    break;
                case ex.Keys.D:
                case ex.Keys.Right:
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

        const newTurretClass = this.turretOptions[this.selectedTurretOptionIndex];

        if(this.gems < newTurretClass.BUILDING_COST) {
            return;
        }
        if(currentTime - this.lastTurretPlacementTime < this.turretPlacementInterval) {
            return;
        }

        const minDistance = 50; 
        for (const t of this.turrets) {
            if (this.pos.distance(t.pos) < minDistance) {
                return;
            }
        }

        this.gems -= newTurretClass.BUILDING_COST;
        this.hud.updateCashLbl(this.gems);
        this.lastTurretPlacementTime = currentTime;
        const turret = new newTurretClass(this.pos, this.gameScene);
        this.turrets.push(turret);
        this.gameScene.add(turret);
    }

    public onPreUpdate(engine: ex.Engine, elapsed: number): void {
        this.radiusIndicator.pos = this.pos.clone();

        const keysPressed = this.getPressedKeys(engine);

        this.move(keysPressed);

        if(keysPressed.includes(ex.Keys.Digit1)) {
            this.hud.updateSelectedTurret(0);
            this.selectedTurretOptionIndex = 0;
            this.updateRadiusCircle();
        }

        if(keysPressed.includes(ex.Keys.Digit2)) {
            this.hud.updateSelectedTurret(1);
            this.selectedTurretOptionIndex = 1;
            this.updateRadiusCircle();
        }

        if(keysPressed.includes(ex.Keys.Digit3)) {
            this.hud.updateSelectedTurret(2);
            this.selectedTurretOptionIndex = 2;
            this.updateRadiusCircle();
        }

        if(keysPressed.includes(ex.Keys.Space)) {
            this.spawnTurret();
        }
         const now = Date.now();
        if (now - this.lastShotTime < this.firerate) return;

        let closest: Enemy | null = this.findClosestEnemy();

        if (closest) {
            const dir = closest.pos.sub(this.pos).normalize();
            this.rotation = Math.atan2(dir.y, dir.x);

            this.shoot(closest);
            this.lastShotTime = now;
        }
    }

    private findClosestEnemy(): Enemy | null {
            let closestEnemy: Enemy | null = null;
            let closestDistance = Infinity;
    
            for (const enemy of this.gameScene.getEnemies()) {
                const dist = this.pos.distance(enemy.pos);
                if(dist <= this.radius && dist < closestDistance) {
                    closestEnemy = enemy;
                    closestDistance = dist;
                }
            }
            return closestEnemy;
        }

    public shoot(target: Enemy): void {
        const bullet = new Bullet(this.pos.x, this.pos.y, target.pos.x, target.pos.y, this.radius + 50, this.damage);
        this.gameScene.add(bullet);
    }

    private updateRadiusCircle(): void {
        const turretClass = this.turretOptions[this.selectedTurretOptionIndex];
        const radius = turretClass.RADIUS;

        const graphic = this.radiusIndicator.graphics.current as ex.Circle;
        graphic.radius = radius;
    }
}