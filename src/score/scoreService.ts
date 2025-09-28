import { Score } from "./score";

export class ScoreService {
    private apiUrl = 'http://localhost:8080/api/scores';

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

    public async logHighScores(): Promise<void> {
        try {
            const scores = await this.getHighScores();
            console.log('High Scores:', scores);
        } catch (error) {
            console.error('Error fetching high scores:', error);
        }
    }

    public async postScore(score: Score): Promise<void> {
        const response = await fetch(this.apiUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(score)
        });
        if (!response.ok) {
            throw new Error('Failed to post high score');
        }
    }
}