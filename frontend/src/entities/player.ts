import * as ex from 'excalibur';
import { MainConfig } from '../config/mainConfig';
import { Turret } from './turrets/turret';
import { HUD } from '../ui/hud';
import { GameScene } from '../scenes/gameScene';
import { Enemy } from './enemies/enemy';
import { Bullet } from './bullet';
import { Resources } from '../utility/resources';
import { SingleShooter } from './turrets/singleShooter';
import { MultiShooter } from './turrets/multiShooter';
import { BombShooter } from './turrets/bombShooter';
import { SniperShooter } from './turrets/sniperShooter';
import { keyBindings } from '../config/keyBindingsConfig';
import { isPositionOnPath } from '../utility/pathManager';
import { GoldTurret } from './turrets/goldTurret';
import { Difficulty, GameState } from '../config/gameState';
import { ToxicShooter } from './turrets/toxicShooter';
import { GlueShooter } from './turrets/glueShooter';

export class Player extends ex.Actor {
    private readonly SPEED = 350;
    private radius: number;
    private boostMultiplier: number;
    
    private firerate; //ms
    private lastShotTime = 0;
    private damage;
    
    private lastWandUpgradeTime = 0;
    private readonly wandUpgradeInterval = 500;
    
    private wandLevelFireRate: number[] = [800, 650, 500, 300, 180, 115, 60, 60, 60];
    private wandLevelDamage: number[] =  [12, 14, 18, 24, 33, 52, 114, 321, 842];
    private wandUpgradeCosts: number[] =  [20, 80, 150, 280, 600, 2000, 7500, 25000];
    private wandLevelRadius: number[] = [175, 200, 225, 250, 275, 300, 325, 350, 350];
    private wandLevelBoost: number[] = [0.95, 0.93, 0.9, 0.86, 0.8, 0.72, 0.6, 0.5, 0.25];

    private wandLevel = 1;
    private readonly maxWandLevel = 9;

    //turrets
    private turrets: Turret[];
    private lastTurretPlacementTime: number = 0;
    private readonly turretPlacementInterval: number = 500;

    private selectedOption: 'PlayerUpgrade' | 'Turret' = 'PlayerUpgrade';

    private turretOptions = [SingleShooter, MultiShooter, BombShooter, SniperShooter, GoldTurret, ToxicShooter, GlueShooter];
    private selectedTurretOptionIndex: number = 0;

    private radiusIndicator: ex.Actor;

    private nearbyTurret: Turret | null = null;

    //resources
    private gems: number;
    private hitPoints: number;

    // getters and setters
    public setGems(amount: number) {
        this.gems = amount;
        this.hud.updateGemLbl(this.gems);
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

    private hud: HUD;

    private gameScene: GameScene;

    // set default values in constructor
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

        this.radius = this.wandLevelRadius[0];

        const circleGraphic = new ex.Circle({
            radius: this.radius,
            color: ex.Color.LightGray,
            opacity: 0.05
        });
        this.radiusIndicator.graphics.use(circleGraphic);

        this.gameScene = gameScene;
        this.turrets = [];
        this.gems = MainConfig.STARTING_GEMS;
        this.hitPoints = MainConfig.STARTING_HEALTH;

        // In sandbox mode have a lot more gems and hitpoints
        if( GameState.difficulty === Difficulty.SANDBOX) {
            this.gems = 9999999;
            this.hitPoints = 999;
        }
        this.hud = new HUD(this.gems, this.hitPoints, [SingleShooter.BUILDING_COST, MultiShooter.BUILDING_COST, BombShooter.BUILDING_COST, SniperShooter.BUILDING_COST, GoldTurret.BUILDING_COST, ToxicShooter.BUILDING_COST, GlueShooter.BUILDING_COST], this.wandUpgradeCosts
            , this.wandLevel, this.maxWandLevel
        );

        this.firerate = this.wandLevelFireRate[0];
        this.damage = this.wandLevelDamage[0];
        this.boostMultiplier = this.wandLevelBoost[0];

        const sprite = Resources.Player.toSprite();
        sprite.width = this.width;
        sprite.height = this.height;
        this.graphics.use(sprite);
    }   

    // add HUD and radius indicator to the engine
    public onInitialize(engine: ex.Engine): void {
        engine.add(this.hud);
        engine.add(this.radiusIndicator);
    }

    // handle input
    private getPressedKeys(engine: ex.Engine): ex.Keys[] {
        return engine.input.keyboard.getKeys();
    }

    // handle movement
    private move(keysPressed: ex.Keys[]): void {
        let movement: ex.Vector = ex.Vector.Zero.clone();
        
        if (keysPressed.includes(keyBindings.Up)) movement = movement.add(ex.Vector.Up);
        if (keysPressed.includes(keyBindings.Down)) movement = movement.add(ex.Vector.Down);
        if (keysPressed.includes(keyBindings.Left)) movement = movement.add(ex.Vector.Left);
        if (keysPressed.includes(keyBindings.Right)) movement = movement.add(ex.Vector.Right);

        if(movement.magnitude > 0) {
            movement = movement.normalize();
        }
        this.vel = movement.scale(this.SPEED);        
    }

    // handle turret spawning
    private spawnTurret(): void {
        const currentTime = Date.now();

        const newTurretClass = this.turretOptions[this.selectedTurretOptionIndex];

        if(this.gems < newTurretClass.BUILDING_COST) {
            return;
        }
        if(currentTime - this.lastTurretPlacementTime < this.turretPlacementInterval) {
            return;
        }

        if(isPositionOnPath(this.pos, 100)) {
            return; 
        }

        const minDistance = 50; 
        for (const t of this.turrets) {
            if (this.pos.distance(t.pos) < minDistance) {
                return;
            }
        }

        this.gems -= newTurretClass.BUILDING_COST;
        this.hud.updateGemLbl(this.gems);
        this.lastTurretPlacementTime = currentTime;
        const turret = new newTurretClass(this.pos, this.gameScene);
        this.turrets.push(turret);
        this.gameScene.add(turret);
    }

    // handle wand upgrading
    private upgradeWand(): void {
        if(this.wandLevel >= this.maxWandLevel) return;
        const baseCost = this.wandUpgradeCosts[this.wandLevel - 1];

        const cost = Math.ceil(baseCost * GameState.costMultiplier);
        const currentTime = Date.now();

        if(this.gems < cost) {
            return;
        }
        if(currentTime - this.lastWandUpgradeTime < this.wandUpgradeInterval) {
            return;
        }

        this.gems -= cost;
        this.hud.updateGemLbl(this.gems);
        this.lastWandUpgradeTime = currentTime;

        this.wandLevel += 1;
        this.damage = this.wandLevelDamage[this.wandLevel - 1];
        this.firerate = this.wandLevelFireRate[this.wandLevel - 1];
        this.boostMultiplier = this.wandLevelBoost[this.wandLevel - 1];
        this.radius = this.wandLevelRadius[this.wandLevel - 1];
        this.updateRadiusCircle();
        this.hud.updateWandLevel(this.wandLevel);

        // reset boost status on all turrets, so it updates with new boost multiplier
        for (const turret of this.turrets) {
            turret.setIsBoosted(false);
        }
    }

    // handle buying resources (turret or wand)
    private buyResource(): void {
        if(this.selectedOption === 'Turret') {
            this.spawnTurret();
        } else if(this.selectedOption === 'PlayerUpgrade') {
            this.upgradeWand();
        }
    }

    // handle key presses and shooting
    public onPreUpdate(engine: ex.Engine, elapsed: number): void {
        this.radiusIndicator.pos = this.pos.clone();

        this.nearbyTurret = this.findNearbyTurret();

        for (const turret of this.turrets) {
            if (turret === this.nearbyTurret) {
                turret.highlight();
            } else {
                turret.removeHighlight();
            }
        }

        const keysPressed = this.getPressedKeys(engine);

        this.move(keysPressed);

        // Prevent player from leaving the screen
        const halfW = this.width / 2;
        const halfH = this.height / 2;
            
        this.pos.x = Math.max(halfW, Math.min(this.pos.x, MainConfig.SCREEN_WIDTH - halfW));
        this.pos.y = Math.max(halfH, Math.min(this.pos.y, MainConfig.SCREEN_HEIGHT - halfH));


        if(keysPressed.includes(keyBindings.InventorySlot1)) {
            this.hud.updateSelectedTurret(0);
            this.selectedOption = 'PlayerUpgrade';
            this.updateRadiusCircle();
        }

        if(keysPressed.includes(keyBindings.InventorySlot2)) {
            this.hud.updateSelectedTurret(1);
            this.selectedOption = 'Turret';
            this.selectedTurretOptionIndex = 0;
            this.updateRadiusCircle();
        }

        if(keysPressed.includes(keyBindings.InventorySlot3)) {
            this.hud.updateSelectedTurret(2);
            this.selectedOption = 'Turret';
            this.selectedTurretOptionIndex = 1;
            this.updateRadiusCircle();
        }

        if(keysPressed.includes(keyBindings.InventorySlot4)) {
            this.hud.updateSelectedTurret(3);
            this.selectedOption = 'Turret';
            this.selectedTurretOptionIndex = 2;
            this.updateRadiusCircle();
        }

        if(keysPressed.includes(keyBindings.InventorySlot5)) {
            this.hud.updateSelectedTurret(4);
            this.selectedOption = 'Turret';
            this.selectedTurretOptionIndex = 3;
            this.updateRadiusCircle();
        }

        if(keysPressed.includes(keyBindings.InventorySlot6)) {
            this.hud.updateSelectedTurret(5);
            this.selectedOption = 'Turret';
            this.selectedTurretOptionIndex = 4;
            this.updateRadiusCircle();
        }

        if(keysPressed.includes(keyBindings.InventorySlot7)) {
            this.hud.updateSelectedTurret(6);
            this.selectedOption = 'Turret';
            this.selectedTurretOptionIndex = 5;
            this.updateRadiusCircle();
        }

        if(keysPressed.includes(keyBindings.InventorySlot8)) {
            this.hud.updateSelectedTurret(7);
            this.selectedOption = 'Turret';
            this.selectedTurretOptionIndex = 6;
            this.updateRadiusCircle();
        }

        if (keysPressed.includes(keyBindings.Upgrade)) {
            if (this.nearbyTurret) {
                if(!this.nearbyTurret.canUpgrade()) return;
                const cost = this.nearbyTurret.getUpgradeCost();
                if(this.gems < cost) return;

                this.gems -= cost;
                this.nearbyTurret.upgrade();
                this.hud.updateGemLbl(this.gems);
                this.nearbyTurret.removeHighlight();
                this.nearbyTurret.highlight();
            }
        }

        if(keysPressed.includes(keyBindings.Use)) {
            this.buyResource();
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

    // find the closest enemy within the radius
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

    // handle shooting
    public shoot(target: Enemy): void {
        const bullet = new Bullet(this.pos.x, this.pos.y, target.pos.x, target.pos.y, this.radius + 50, this.damage);
        this.gameScene.add(bullet);
    }

    // update radius circle based on selected turret option
    private updateRadiusCircle(): void {
        let radius;
        if(this.selectedOption == 'PlayerUpgrade') {
            radius = this.radius;
        } else {
            const turretClass = this.turretOptions[this.selectedTurretOptionIndex];
            if(turretClass === SniperShooter) {
                radius = 0; // dont show radius for the sniper turret, it has practically infinite range
            } else {
                radius = turretClass.RADIUS;
            }
        }

        const graphic = this.radiusIndicator.graphics.current as ex.Circle;
        graphic.radius = radius;
    }

    // find nearby turret for upgrading
    private findNearbyTurret(): Turret | null {
        for (const turret of this.turrets) {
            if (this.pos.distance(turret.pos) < 60) {
                return turret;
            }
        }
        return null;
    }

    public getRadius(): number {
        return this.radius;
    }

    public getBoostMultiplier(): number {
        return this.boostMultiplier;
    }
}