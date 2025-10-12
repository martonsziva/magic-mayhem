import * as ex from 'excalibur';
import { GameScene } from './gameScene';
import { MainConfig } from '../config/mainConfig';
import { ScoreService } from '../score/scoreService';
import { Score } from '../score/score';
import { TextInput } from '../input/textInput';
import { HighScoresScene } from './highScoresScene';

export class AddHighScoreScene extends ex.Scene {
    private scoreService: ScoreService = new ScoreService();
    private score: number;

    constructor(score: number) {
        super();
        this.score = score;
    }

    public onInitialize(engine: ex.Engine): void {
        const input = new TextInput(
          new ex.Vector(MainConfig.SCREEN_WIDTH / 4, 100 + 100),
             200
        );
        this.add(input);

        const gameOverLabel = new ex.Label({
            text: `Submit score!\nScore: ${this.score}`,
            pos: new ex.Vector(MainConfig.SCREEN_WIDTH/4, 100),
            font: new ex.Font({ size: 40, family: 'Arial', color: ex.Color.Red }),
        });
        this.add(gameOverLabel);

        const postHighScoreLabel = new ex.Label({
            text: 'Post High Score',
            pos: new ex.Vector(MainConfig.SCREEN_WIDTH/4, 100 + 200),
            font: new ex.Font({ size: 30, family: 'Arial', color: ex.Color.White })
        });
        this.add(postHighScoreLabel);
        
        postHighScoreLabel.on('pointerdown', () => {
            const username = input.getValue();
            console.log("Posting high score...");
            const newScore: Score = { username: username, score: this.score };
            this.scoreService?.postScore(newScore).then(response => {
                console.log("High score posted successfully");

                const newHighScoresScene = new HighScoresScene(response.newScoreRank);
                if('highScoresScene' in engine.scenes) {
                    engine.removeScene('highScoresScene');  
                }
                engine.addScene('highScoresScene', newHighScoresScene);
                engine.goToScene('highScoresScene');
            }).catch(err => {
                console.error("Error posting high score:", err);
            });
        });

        const returnToMenuLabel = new ex.Label({
          text: 'Return to Menu',
          pos: new ex.Vector(MainConfig.SCREEN_WIDTH / 2 + 250, MainConfig.SCREEN_HEIGHT - 50),
          font: new ex.Font({ size: 30, family: 'Arial', color: ex.Color.Red })
        });
        this.add(returnToMenuLabel);
    
        returnToMenuLabel.on('pointerdown', () => {
          engine.goToScene('menuScene');
        });
    }
}
