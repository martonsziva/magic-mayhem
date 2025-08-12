import * as ex from 'excalibur';
import { MainConfig } from '../config/mainConfig';

export class HUD extends ex.Actor {
    protected cashLbl: ex.Label;
    private initialCash: number;
    
    constructor(cashAmount: number) {
        super();
        this.initialCash = cashAmount;
    }
    
    onInitialize(engine: ex.Engine): void {
        this.cashLbl = new ex.Label({
            pos: ex.vec(10, MainConfig.SCREEN_HEIGHT - 50)
        });
        this.addChild(this.cashLbl);
        this.updateCashLbl(this.initialCash);
    }

    public updateCashLbl(cashAmount: number) {
        if(!this.cashLbl) return;

        this.cashLbl.text = `${"Cash: " + cashAmount}`
    }
}