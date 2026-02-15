import * as ex from "excalibur";
import { StatusEffect } from "./statusEffect";
import { Enemy } from "../enemy";

export class PoisonEffect extends StatusEffect {
    protected apply(delta: number, enemy: Enemy): void {
        const damagePerSecond = this.strength;
        enemy.takeDamage(damagePerSecond * (delta / 1000));
        enemy.getSprite().tint = ex.Color.fromRGB(220, 250, 160, 1.0);
    }

    override clone(): StatusEffect {
        return new PoisonEffect(this.remainingTime, this.strength);
    }

    onRemove(enemy: Enemy): void {
        enemy.getSprite().tint = ex.Color.White;
    }
}
