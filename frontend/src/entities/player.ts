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

    private firerate = 160; //ms
    private lastShotTime = 0;
    private damage = 5;

    private readonly WAND_UPGRADE_COST = 60;
    private lastWandUpgradeTime = 0;
    private readonly wandUpgradeInterval = 500;
    private readonly wandDamageIncrement = 1;
    private readonly firerateDecrement = 20;
    private readonly minFirerate = 80;

    // private wandLevelFireRate: number[] = [1000, 500, 400, 350, 300];

    // private wandLevel = 1;
    // private readonly maxWandLevel = 5;

    //turrets
    private turrets: Turret[];
    private lastTurretPlacementTime: number = 0;
    private readonly turretPlacementInterval: number = 500;

    private selectedOption: 'PlayerUpgrade' | 'Turret' = 'PlayerUpgrade';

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
            radius: this.radius,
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
        // if(this.selectedOption !== 'Turret') return;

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

    private upgradeWand(): void {
        const currentTime = Date.now();

        if(this.gems < this.WAND_UPGRADE_COST) {
            return;
        }
        if(currentTime - this.lastWandUpgradeTime < this.wandUpgradeInterval) {
            return;
        }

        this.gems -= this.WAND_UPGRADE_COST;
        this.hud.updateCashLbl(this.gems);
        this.lastWandUpgradeTime = currentTime;
        this.damage += this.wandDamageIncrement;
        this.firerate = Math.max(this.minFirerate, this.firerate - this.firerateDecrement);
    }

    private buyResource(): void {
        if(this.selectedOption === 'Turret') {
            this.spawnTurret();
        } else if(this.selectedOption === 'PlayerUpgrade') {
            this.upgradeWand();
        }
    }

    public onPreUpdate(engine: ex.Engine, elapsed: number): void {
        this.radiusIndicator.pos = this.pos.clone();

        const keysPressed = this.getPressedKeys(engine);

        this.move(keysPressed);

        if(keysPressed.includes(ex.Keys.Digit1)) {
            this.hud.updateSelectedTurret(0);
            this.selectedOption = 'PlayerUpgrade';
            this.updateRadiusCircle();
        }

        if(keysPressed.includes(ex.Keys.Digit2)) {
            this.hud.updateSelectedTurret(1);
            this.selectedOption = 'Turret';
            this.selectedTurretOptionIndex = 0;
            this.updateRadiusCircle();
        }

        if(keysPressed.includes(ex.Keys.Digit3)) {
            this.hud.updateSelectedTurret(2);
            this.selectedOption = 'Turret';
            this.selectedTurretOptionIndex = 1;
            this.updateRadiusCircle();
        }

        if(keysPressed.includes(ex.Keys.Digit4)) {
            this.hud.updateSelectedTurret(3);
            this.selectedOption = 'Turret';
            this.selectedTurretOptionIndex = 2;
            this.updateRadiusCircle();
        }

        if(keysPressed.includes(ex.Keys.Space)) {
            this.buyResource();
            // this.spawnTurret();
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
        let radius;
        if(this.selectedOption == 'PlayerUpgrade') {
            radius = this.radius;
        } else {
            const turretClass = this.turretOptions[this.selectedTurretOptionIndex];
            radius = turretClass.RADIUS;
        }

        const graphic = this.radiusIndicator.graphics.current as ex.Circle;
        graphic.radius = radius;
    }
}