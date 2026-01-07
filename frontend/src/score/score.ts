import { Difficulty } from "../config/gameState";

export interface Score {
    username: string;
    score: number;
    difficulty: Difficulty;
}