import { Difficulty } from "../config/gameState";
import { Score } from "./score";
import { ScoreResponse } from "./scoreResponse";

export class ScoreService {
    // private apiUrl = 'http://localhost:8080/api/scores'; // ip for testing on local network: 192.168.0.206

    private apiUrl = import.meta.env.VITE_API_URL + '/scores';
    // get the list of high scores from the backend
    public async getHighScores(): Promise<Score[]> {
        const response = await fetch(this.apiUrl, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            }
        });
        if (!response.ok) {
            throw new Error('Failed to fetch high scores');
        }
        return await response.json();
    }

    // get the list of top 10 high scores from the backend
    public async getTop10HighScore(): Promise<Score[]> {
        const response = await fetch(`${this.apiUrl}/top10`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            }
        });
        if (!response.ok) {
            throw new Error('Failed to fetch top 10 high scores');
        }
        return await response.json();
    }

    // log high scores to console for debugging
    public async logHighScores(): Promise<void> {
        try {
            const scores = await this.getHighScores();
            console.log('High Scores:', scores);
        } catch (error) {
            console.error('Error fetching high scores:', error);
        }
    }

    // post a new high score to the backend
    public async postScore(score: Score): Promise<ScoreResponse> {
        const response = await fetch(this.apiUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(score)
        });
        if (!response.ok) {
            let errorMessage = 'Failed to post high score';
            try {
                const text = await response.text();
                if(text) errorMessage = text;
            } catch {
                // ignore parsing error
            }
            throw new Error(errorMessage);  
        }
        return await response.json();
    }

    public async getTop10HighScoreByDifficulty(difficulty: Difficulty): Promise<Score[]> {
        const response = await fetch(`${this.apiUrl}/top10/${difficulty}`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            }
        });
        if (!response.ok) {
            throw new Error('Failed to fetch top 10 high scores by difficulty');
        }
        return await response.json();
    }
}