import { Enemy } from "../enemy";

export abstract class StatusEffect {
    protected remainingTime: number;
    protected strength: number;

    constructor(durationMs: number, strength: number) {
        this.remainingTime = durationMs;
        this.strength = strength;
    }

    abstract clone(): StatusEffect;

    update(delta: number, enemy: Enemy) {
        this.remainingTime -= delta;
        this.apply(delta, enemy);
    }

    protected abstract apply(delta: number, enemy: Enemy): void;

    isExpired(): boolean {
        return this.remainingTime <= 0;
    }

    onRemove?(enemy: Enemy): void;
}
