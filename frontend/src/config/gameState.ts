export enum Difficulty {
    SANDBOX = 0.05,
    EASY = 0.9,
    NORMAL = 1.0,
    HARD = 1.1,
    IMPOSSIBLE = 1.3
}

export class GameState {
    static difficulty: Difficulty = Difficulty.NORMAL;

    static get costMultiplier(): number {
        return this.difficulty;
    }

    static get speedMultiplier(): number {
        if(this.difficulty === Difficulty.SANDBOX) {
            return 1.0;
        }
        if(this.difficulty === Difficulty.EASY) {
            return 0.95;
        }
        if(this.difficulty === Difficulty.NORMAL) {
            return 1.0;
        }
        if(this.difficulty === Difficulty.HARD) {
            return 1.1;
        }
        if(this.difficulty === Difficulty.IMPOSSIBLE) {
            return 1.2;
        }
        return 1.0;
    }

    static healthScale(baseScaling: number): number {
        return Math.pow(baseScaling, 1.4);
    }

    static speedScale(baseScaling: number): number {
        return Math.pow(baseScaling, 0.5);
    }
}