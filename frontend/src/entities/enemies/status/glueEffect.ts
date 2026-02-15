import * as ex from 'excalibur';
import { Enemy } from "../enemy";
import { StatusEffect } from "./statusEffect";

export class GlueEffect extends StatusEffect {
    private slowMultiplier: number;

    constructor(duration: number, slowMultiplier: number) {
        super(duration, 0);
        this.slowMultiplier = slowMultiplier;
    }

    override clone(): StatusEffect {
        return new GlueEffect(this.remainingTime, this.slowMultiplier);
    }

    protected apply(delta: number, enemy: Enemy): void {
        enemy.setSpeedMultiplier(Math.min(enemy.getSpeedMultiplier(), this.slowMultiplier));
        enemy.getSprite().tint = ex.Color.fromRGB(220, 250, 160, 1.0);
    }

    onRemove(enemy: Enemy): void {
        enemy.getSprite().tint = ex.Color.White;
    }
}