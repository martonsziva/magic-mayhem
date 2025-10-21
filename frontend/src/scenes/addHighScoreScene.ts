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

    private loadingLabel?: ex.Label;
    private errorLabel?: ex.Label;
    private postHighScoreLabel?: ex.Label;
    private isPosting: boolean = false;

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

        this.postHighScoreLabel = new ex.Label({
            text: 'Post High Score',
            pos: new ex.Vector(MainConfig.SCREEN_WIDTH/4, 100 + 200),
            font: new ex.Font({ size: 30, family: 'Arial', color: ex.Color.White })
        });
        this.add(this.postHighScoreLabel);
        
        this.postHighScoreLabel.on('pointerdown', async () => {
            if(this.isPosting) return;
            this.isPosting = true;
            
            this.postHighScoreLabel!.color = ex.Color.LightGray;
            
           if (!this.loadingLabel) {
              this.loadingLabel = new ex.Label({
                text: 'Posting high score...',
                pos: new ex.Vector(MainConfig.SCREEN_WIDTH / 4, 350),
                font: new ex.Font({ size: 24, family: 'Arial', color: ex.Color.Yellow }),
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
            const newScore: Score = { username: username, score: this.score };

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
                  text: 'Server unreachable or timeout. Please try again.',
                  pos: new ex.Vector(MainConfig.SCREEN_WIDTH / 4, 380),
                  font: new ex.Font({ size: 20, family: 'Arial', color: ex.Color.Red }),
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
          pos: new ex.Vector(MainConfig.SCREEN_WIDTH / 2 + 250, MainConfig.SCREEN_HEIGHT - 50),
          font: new ex.Font({ size: 30, family: 'Arial', color: ex.Color.Red })
        });
        this.add(returnToMenuLabel);
    
        returnToMenuLabel.on('pointerdown', () => {
          engine.goToScene('menuScene');
        });
    }
}
