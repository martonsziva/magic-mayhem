import { Score } from "./score";

export interface ScoreResponse {
    topScores: Score[];
    newScoreRank: number;
}