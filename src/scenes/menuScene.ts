import * as ex from 'excalibur';
import { GameScene } from './gameScene';
import { MainConfig } from '../config/mainConfig';
import { ScoreService } from '../score/scoreService';
import { HighScoresScene } from './highScoresScene';

export class MenuScene extends ex.Scene {
    private scoreService: ScoreService = new ScoreService();

    public onInitialize(engine: ex.Engine): void {
        const welcomeLabel = new ex.Label({
            text: `Magic Mayhem!`,
            pos: new ex.Vector(MainConfig.SCREEN_WIDTH/2, MainConfig.SCREEN_HEIGHT/2),
            font: new ex.Font({ size: 40, family: 'Arial', color: ex.Color.Blue }),
        });
        this.add(welcomeLabel);

        const startLabel = new ex.Label({
            text: 'START',
            pos: new ex.Vector(MainConfig.SCREEN_WIDTH/2, MainConfig.SCREEN_HEIGHT/2 + 100),
            font: new ex.Font({ size: 30, family: 'Arial', color: ex.Color.Green })
        });
        this.add(startLabel);

        startLabel.on('pointerdown', () => {
            const newGameScene = new GameScene(); 
            if('gameScene' in engine.scenes) {
                engine.removeScene('gameScene');
            }
            engine.addScene('gameScene', newGameScene);
            engine.goToScene('gameScene');
        });

         const logHighScoreLabel = new ex.Label({
            text: 'High Scores',
            pos: new ex.Vector(MainConfig.SCREEN_WIDTH/2, MainConfig.SCREEN_HEIGHT/2 + 200),
            font: new ex.Font({ size: 30, family: 'Arial', color: ex.Color.Yellow })
        });
        this.add(logHighScoreLabel);

        logHighScoreLabel.on('pointerdown', () => {
            console.log("Logging high score...");
            const newHighScoresScene = new HighScoresScene();
            if('highScoresScene' in engine.scenes) {
                engine.removeScene('highScoresScene');
            }
            engine.addScene('highScoresScene', newHighScoresScene);
            engine.goToScene('highScoresScene');
        });
    }
}
