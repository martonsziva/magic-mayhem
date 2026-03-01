import * as ex from 'excalibur';
import { MainConfig } from '../config/mainConfig';
import { Resources } from '../utility/resources';
import { GameState } from '../config/gameState';

export class HUD extends ex.Actor {
    protected gemLbl: ex.Label;
    protected healthLbl: ex.Label;
    private initialGems: number;
    private initialHealth: number;

    private turretIcons: ex.Actor[] = [];
    private turretCostLabels: ex.Label[] = [];
    private selectionHighlight: ex.Actor;

    //wand
    private wandCostLbl: ex.Label;
    private wandUpgradeBarBg: ex.Actor;
    private wandUpgradeBarFill: ex.Actor;
    private wandCurrentLevel: number = 1;
    private readonly wandMaxLevel: number;

    private readonly turretCosts: number[];
    private readonly wandUpgradeCosts: number[];

    constructor(gemAmount: number, healthAmount: number, turretCosts: number[], wandUpgradeCosts: number[],
        wandStartLevel: number = 1, maxWandLevel: number = 7
    ) {
        super();
        this.initialGems = gemAmount;
        this.initialHealth = healthAmount;
        this.turretCosts = turretCosts;
        this.wandUpgradeCosts = wandUpgradeCosts;
        this.wandCurrentLevel = wandStartLevel;
        this.wandMaxLevel = maxWandLevel;
    }
    
    onInitialize(): void {
        this.gemLbl = new ex.Label({
            pos: ex.vec(MainConfig.SCREEN_WIDTH - 150, MainConfig.SCREEN_HEIGHT - 50),
            font: new ex.Font({
                family: 'Arial',
                size: 20,
                color: ex.Color.Yellow
            })
        });
        this.addChild(this.gemLbl);
        this.updateGemLbl(this.initialGems);

        this.healthLbl = new ex.Label({
            pos: ex.vec(MainConfig.SCREEN_WIDTH - 150, MainConfig.SCREEN_HEIGHT - 100),
            font: new ex.Font({
                family: 'Arial',
                size: 20,
                color: ex.Color.Red
            })
        });
        this.addChild(this.healthLbl);
        this.updateHealthLbl(this.initialHealth);

        this.showInventoryIcons();
    }

    showInventoryIcons(): void {
        const startX = MainConfig.SCREEN_WIDTH/3 - 100;
        const startY = MainConfig.SCREEN_HEIGHT - 80;
        const spacing = 80;

        const playerIcon = new ex.Actor({
            pos: ex.vec(startX, startY),
            width: 50,
            height: 50
        });
        let playerSprite = Resources.Player.toSprite();
        playerSprite.width = playerIcon.width;
        playerSprite.height = playerIcon.height;
        playerIcon.graphics.use(playerSprite);
        this.addChild(playerIcon);
        this.turretIcons.push(playerIcon);

        this.wandCostLbl = new ex.Label({
            pos: ex.vec(startX, startY + 35),
            font: new ex.Font({ family: 'Arial', size: 16, color: ex.Color.Yellow }),
            text: `${this.wandUpgradeCosts[0] * GameState.costMultiplier}💎`
        });
        this.addChild(this.wandCostLbl);

        const barWidth = 50;
        const barHeight = 8;
        const barX = startX;
        const barY = startY + 60; 

        this.wandUpgradeBarBg = new ex.Actor({
            pos: ex.vec(barX, barY),
            width: barWidth,
            height: barHeight
        });
        this.wandUpgradeBarBg.graphics.use(
            new ex.Rectangle({
                width: barWidth,
                height: barHeight,
                color: ex.Color.Gray,
                strokeColor: ex.Color.White,
                lineWidth: 1
            })
        );
        this.addChild(this.wandUpgradeBarBg);

        this.wandUpgradeBarFill = new ex.Actor({
            pos: ex.vec(barX - barWidth / 2 + (barWidth / this.wandMaxLevel) / 2, barY),
            width: barWidth / this.wandMaxLevel, // 1/7 filled
            height: barHeight
        });
        this.wandUpgradeBarFill.graphics.use(
            new ex.Rectangle({
                width: this.wandUpgradeBarFill.width,
                height: barHeight,
                color: ex.Color.Green
            })
        );
        this.addChild(this.wandUpgradeBarFill);

        const turretSprites = [Resources.SingleShooter, Resources.MultiShooter, Resources.BombShooter, Resources.SniperShooter, Resources.GemTurret, Resources.ToxicShooter, Resources.GlueShooter];

        for (let i = 0; i < turretSprites.length; i++) {
            const icon = new ex.Actor({
                pos: ex.vec(startX + spacing * (i+1), startY),
                width: 50,
                height: 50
            });
            let sprite = turretSprites[i].toSprite();
            sprite.width = icon.width;
            sprite.height = icon.height;
            icon.graphics.use(sprite);
            this.addChild(icon);
            this.turretIcons.push(icon);

            const costLabel = new ex.Label({
                pos: ex.vec(startX + spacing * (i+1), startY + 35),
                font: new ex.Font({ family: 'Arial', size: 16, color: ex.Color.Yellow }),
                text: `${this.turretCosts[i]}💎`
            });
            this.addChild(costLabel);
            this.turretCostLabels.push(costLabel);
        }

        this.selectionHighlight = new ex.Actor({
            width: 70,
            height: 70,
            color: ex.Color.Transparent,
            anchor: ex.Vector.Half // so it centers correctly
        });

        this.selectionHighlight.graphics.use(
          new ex.Rectangle({
            width: 70,
            height: 70,
            color: ex.Color.Transparent,
            strokeColor: ex.Color.Yellow,
            lineWidth: 4
          })
        );
        // attach highlight as child of HUD (independent of icons)
        this.selectionHighlight.pos = this.turretIcons[0].pos.clone();
        this.addChild(this.selectionHighlight);
    }

    public updateGemLbl(gemAmount: number): void {
        if(!this.gemLbl) return;

        this.gemLbl.text = `${"Gems: " + gemAmount}`
    }

    public updateHealthLbl(healthAmount: number): void {
        if(!this.healthLbl) return;

        this.healthLbl.text = `${"Health: " + healthAmount}`
    }

    public updateSelectedTurret(index: number): void {
        if (!this.selectionHighlight || !this.turretIcons[index]) return;
        this.selectionHighlight.pos = this.turretIcons[index].pos.clone();
    }

    public updateWandLevel(level: number): void {
        this.wandCurrentLevel = level;

        const barWidth = this.wandUpgradeBarBg.width;
        const fillWidth = (barWidth / this.wandMaxLevel) * level;

        const fillGraphic = this.wandUpgradeBarFill.graphics.current as ex.Rectangle;
        fillGraphic.width = fillWidth;

        this.wandUpgradeBarFill.pos.x = this.wandUpgradeBarBg.pos.x - barWidth / 2 + fillWidth / 2;

        if (level >= this.wandMaxLevel) {
            fillGraphic.color = ex.Color.Yellow;
        } else {
            fillGraphic.color = ex.Color.Green;
        }
        this.updateWandCostLbl(level);
    }

    private updateWandCostLbl(level: number): void  {
        if(!this.wandCostLbl) return;
        this.wandCostLbl.text = level < this.wandMaxLevel ? `${this.wandUpgradeCosts[level - 1] * GameState.costMultiplier}💎` : 'MAX';
    }
}