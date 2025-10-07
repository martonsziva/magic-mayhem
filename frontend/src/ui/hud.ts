import * as ex from 'excalibur';
import { MainConfig } from '../config/mainConfig';
import { Resources } from '../utility/resources';

export class HUD extends ex.Actor {
    protected cashLbl: ex.Label;
    protected healthLbl: ex.Label;
    private initialCash: number;
    private initialHealth: number;

    private turretIcons: ex.Actor[] = [];
    private selectionHighlight: ex.Actor;
    
    constructor(cashAmount: number, healthAmount: number) {
        super();
        this.initialCash = cashAmount;
        this.initialHealth = healthAmount;
    }
    
    onInitialize(): void {
        this.cashLbl = new ex.Label({
            pos: ex.vec(MainConfig.SCREEN_WIDTH - 150, MainConfig.SCREEN_HEIGHT - 50),
            font: new ex.Font({
                    family: 'Arial',
                    size: 20,
                    color: ex.Color.Yellow
                  })
        });
        this.addChild(this.cashLbl);
        this.updateCashLbl(this.initialCash);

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

        const startX = MainConfig.SCREEN_WIDTH/2 - 80;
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

        const singleIcon = new ex.Actor({
          pos: ex.vec(startX + spacing, startY),
          width: 50,
          height: 50
        });
        let singleSprite = Resources.Turret.toSprite();
        singleSprite.width = singleIcon.width;
        singleSprite.height = singleIcon.height;
        singleIcon.graphics.use(singleSprite);
        this.addChild(singleIcon);
        this.turretIcons.push(singleIcon);

        const multiIcon = new ex.Actor({
          pos: ex.vec(startX + spacing * 2, startY),
          width: 50,
          height: 50
        });
        let multiSprite = Resources.MultiShooter.toSprite();
        multiSprite.width = multiIcon.width;
        multiSprite.height = multiIcon.height;
        multiIcon.graphics.use(multiSprite);
        this.addChild(multiIcon);
        this.turretIcons.push(multiIcon);

        const bombIcon = new ex.Actor({
          pos: ex.vec(startX + spacing * 3, startY),
          width: 50,
          height: 50
        });
        let bombSprite = Resources.BombShooter.toSprite();
        bombSprite.width = bombIcon.width;
        bombSprite.height = bombIcon.height;
        bombIcon.graphics.use(bombSprite);
        this.addChild(bombIcon);
        this.turretIcons.push(bombIcon);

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

    public updateCashLbl(cashAmount: number): void {
        if(!this.cashLbl) return;

        this.cashLbl.text = `${"Cash: " + cashAmount}`
    }

    public updateHealthLbl(healthAmount: number): void {
        if(!this.healthLbl) return;

        this.healthLbl.text = `${"Health: " + healthAmount}`
    }

    public updateSelectedTurret(index: number): void {
      if (!this.selectionHighlight || !this.turretIcons[index]) return;
      this.selectionHighlight.pos = this.turretIcons[index].pos.clone();
    }

}