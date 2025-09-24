import * as ex from 'excalibur';
import { MainConfig } from '../config/mainConfig';

export class HUD extends ex.Actor {
    protected cashLbl: ex.Label;
    protected healthLbl: ex.Label;
    private initialCash: number;
    private initialHealth: number;
    
    constructor(cashAmount: number, healthAmount: number) {
        super();
        this.initialCash = cashAmount;
        this.initialHealth = healthAmount;
    }
    
    onInitialize(): void {
        this.cashLbl = new ex.Label({
            pos: ex.vec(10, MainConfig.SCREEN_HEIGHT - 50)
        });
        this.addChild(this.cashLbl);
        this.updateCashLbl(this.initialCash);

        this.healthLbl = new ex.Label({
            pos: ex.vec(MainConfig.SCREEN_WIDTH - 150, MainConfig.SCREEN_HEIGHT - 50)
        });
        this.addChild(this.healthLbl);
        this.updateHealthLbl(this.initialHealth);
    }

    public updateCashLbl(cashAmount: number): void {
        if(!this.cashLbl) return;

        this.cashLbl.text = `${"Cash: " + cashAmount}`
    }

    public updateHealthLbl(healthAmount: number): void {
        if(!this.healthLbl) return;

        this.healthLbl.text = `${"Health: " + healthAmount}`
    }
}