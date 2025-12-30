export enum Difficulty {
    SANDBOX = 0.05,
    EASY = 0.8,
    NORMAL = 1.0,
    HARD = 1.2,
    IMPOSSIBLE = 1.6
}

export class GameState {
    static difficulty: Difficulty = Difficulty.NORMAL;

    static get costMultiplier(): number {
        return this.difficulty;
    }
}