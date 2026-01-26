import { Enemy } from "../enemy";
import { StatusEffect } from "./statusEffect";

export class GlueEffect extends StatusEffect {
    private slowMultiplier: number;

    constructor(duration: number, slowMultiplier: number) {
        super(duration, 0);
        this.slowMultiplier = slowMultiplier;
    }

    protected apply(delta: number, enemy: Enemy): void {
        enemy.setSpeedMultiplier(Math.min(enemy.getSpeedMultiplier(), this.slowMultiplier));
    }
    
}