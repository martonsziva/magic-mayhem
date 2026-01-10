export enum Difficulty {
    SANDBOX = "SANDBOX",
    EASY = "EASY",
    NORMAL = "NORMAL",
    HARD = "HARD",
    IMPOSSIBLE = "IMPOSSIBLE"
}
export class GameState {
    static difficulty: Difficulty = Difficulty.NORMAL;

     static get costMultiplier(): number {
        switch(this.difficulty) {
            case Difficulty.SANDBOX: return 0.05;
            case Difficulty.EASY: return 0.9;
            case Difficulty.NORMAL: return 1.0;
            case Difficulty.HARD: return 1.1;
            case Difficulty.IMPOSSIBLE: return 1.3;
        }
    }

    static get speedMultiplier(): number {
        switch (this.difficulty) {
            case Difficulty.SANDBOX: return 1.0;
            case Difficulty.EASY: return 0.95;
            case Difficulty.NORMAL: return 1.0;
            case Difficulty.HARD: return 1.1;
            case Difficulty.IMPOSSIBLE: return 1.2;
            default:
            return 1.0;
        }
    }

    static healthScale(baseScaling: number): number {
        return Math.pow(baseScaling, 1.4);
    }

    static speedScale(baseScaling: number): number {
        return Math.pow(baseScaling, 0.5);
    }

    static rewardScale(baseScaling: number): number {
        if(baseScaling > 5.0) {
            return 0.5;
        }
        return 1.0;
    }
}