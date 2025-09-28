import * as ex from 'excalibur';
import { GameScene } from './gameScene';
import { MainConfig } from '../config/mainConfig';
import { ScoreService } from '../score/scoreService';
import { Score } from '../score/score';

export class HighScoresScene extends ex.Scene {
    private scoreService: ScoreService = new ScoreService();

    private highScores: Score[] = [];

    public onInitialize(engine: ex.Engine): void {
        this.scoreService.getTop10HighScore().then(scores => {
            this.highScores = scores;
            console.log("Fetched high scores:", this.highScores);
            this.displayHighScores();
        }).catch(err => {
            console.error("Error fetching high scores:", err);
        });

        const returnToMenuLabel = new ex.Label({
            text: 'Return to Menu',
            pos: new ex.Vector(MainConfig.SCREEN_WIDTH/2, MainConfig.SCREEN_HEIGHT - 50),
            font: new ex.Font({ size: 30, family: 'Arial', color: ex.Color.Red })
        });
        this.add(returnToMenuLabel);

        returnToMenuLabel.on('pointerdown', () => {
            engine.goToScene('menuScene');
        });
    }

    private displayHighScores(): void {
        this.highScores.forEach((score, index) => {
            const scoreLabel = new ex.Label({
                text: `${index + 1}. ${score.username}: ${score.score}`,
                pos: new ex.Vector(MainConfig.SCREEN_WIDTH/4, 100 + index * 50),
                font: new ex.Font({ size: 24, family: 'Arial', color: ex.Color.White })
            });
            this.add(scoreLabel);
        });
    }
}
