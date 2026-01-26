import { StatusEffect } from "./statusEffect";
import { Enemy } from "../enemy";

export class PoisonEffect extends StatusEffect {
    protected apply(delta: number, enemy: Enemy): void {
        const damagePerSecond = this.strength;
        enemy.takeDamage(damagePerSecond * (delta / 1000));
    }
}
