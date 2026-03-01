import * as ex from 'excalibur';
import { GameScene } from './gameScene';
import { MainConfig } from '../config/mainConfig';
import { ScoreService } from '../score/scoreService';
import { Score } from '../score/score';
import { TextInput } from '../ui/textInput';
import { HighScoresScene } from './highScoresScene';
import { GameState } from '../config/gameState';

export class AddHighScoreScene extends ex.Scene {
    private scoreService: ScoreService = new ScoreService();
    private score: number;

    private loadingLabel?: ex.Label;
    private errorLabel?: ex.Label;
    private postHighScoreLabel?: ex.Label;
    private isPosting: boolean = false;

    // constructor to initialize the score
    constructor(score: number) {
        super();
        this.score = score;
    }

    // initialize the scene elements
    public onInitialize(engine: ex.Engine): void {
        const input = new TextInput(new ex.Vector(MainConfig.SCREEN_WIDTH / 2 - 100, 100 + 125), 200);
        this.add(input);

        const submitScoreLabel = new ex.Label({
            text: `Submit score!`,
            pos: new ex.Vector(MainConfig.SCREEN_WIDTH/2, 50),
            font: new ex.Font({ size: 56, family: 'Arial', color: ex.Color.Red, textAlign: ex.TextAlign.Center }),
        });
        this.add(submitScoreLabel);

        const scoreLabel = new ex.Label({
            text: `Score: ${this.score}`,
            pos: new ex.Vector(MainConfig.SCREEN_WIDTH / 2, 100 + 50),
            font: new ex.Font({ size: 30, family: 'Arial', color: ex.Color.Yellow, textAlign: ex.TextAlign.Center }),
        })
        this.add(scoreLabel);

        this.postHighScoreLabel = new ex.Label({
            text: 'Post High Score',
            pos: new ex.Vector(MainConfig.SCREEN_WIDTH/2, 100 + 200),
            font: new ex.Font({ size: 30, family: 'Arial', color: ex.Color.White, textAlign: ex.TextAlign.Center })
        });
        this.add(this.postHighScoreLabel);
        
        this.postHighScoreLabel.on('pointerdown', async () => {
            if(this.isPosting) return;
            this.isPosting = true;

            this.postHighScoreLabel!.color = ex.Color.LightGray;
            
            if (!this.loadingLabel) {
                this.loadingLabel = new ex.Label({
                    text: 'Posting high score...',
                    pos: new ex.Vector(MainConfig.SCREEN_WIDTH / 2, 350),
                    font: new ex.Font({ size: 24, family: 'Arial', color: ex.Color.Yellow, textAlign: ex.TextAlign.Center }),
                });
                this.add(this.loadingLabel);
            } else {
                this.loadingLabel.text = 'Posting high score...';
                this.loadingLabel.color = ex.Color.Yellow;
            }

            if (this.errorLabel) {
                this.remove(this.errorLabel);
                this.errorLabel = undefined;
            }

            const username = input.getValue();
            const newScore: Score = { username: username, score: this.score, difficulty: GameState.difficulty };

            this.scoreService?.postScore(newScore).then(response => {
                console.log("High score posted successfully");
                this.loadingLabel!.text = 'Success! Redirecting...';
                this.loadingLabel!.color = ex.Color.Green;


                setTimeout(() =>{
                    const newHighScoresScene = new HighScoresScene(response.newScoreRank);
                    if('highScoresScene' in engine.scenes) {
                        engine.removeScene('highScoresScene');  
                    }
                    engine.addScene('highScoresScene', newHighScoresScene);
                    engine.goToScene('highScoresScene');
                }, 1000);
            }).catch(err => {
                console.error("Error posting high score:", err);
                this.loadingLabel!.text = 'Failed to post score';
                this.loadingLabel!.color = ex.Color.Red;

                this.errorLabel = new ex.Label({
                    text: err.message,
                    pos: new ex.Vector(MainConfig.SCREEN_WIDTH / 2, 380),
                    font: new ex.Font({ size: 20, family: 'Arial', color: ex.Color.Red, textAlign: ex.TextAlign.Center }),
                });
                this.add(this.errorLabel);
            })
            .finally(() => {
                setTimeout(() => {
                    this.isPosting = false;
                    this.postHighScoreLabel!.color = ex.Color.White;
                }, 1500);
            });
        });

        const returnToMenuLabel = new ex.Label({
            text: 'Return to Menu',
            pos: new ex.Vector(MainConfig.SCREEN_WIDTH / 2, MainConfig.SCREEN_HEIGHT/2 + 300),
            font: new ex.Font({ size: 30, family: 'Arial', color: ex.Color.Red, textAlign: ex.TextAlign.Center })
        });
        this.add(returnToMenuLabel);
    
        returnToMenuLabel.on('pointerdown', () => {
            engine.goToScene('menuScene');
        });
    }
}