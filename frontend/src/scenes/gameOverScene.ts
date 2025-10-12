import * as ex from 'excalibur';
import { GameScene } from './gameScene';
import { MainConfig } from '../config/mainConfig';
import { MenuScene } from './menuScene';
import { ScoreService } from '../score/scoreService';
import { Score } from '../score/score';
import { TextInput } from '../input/textInput';
import { AddHighScoreScene } from './addHighScoreScene';

export class GameOverScene extends ex.Scene {
    private score: number;
    private scoreService: ScoreService = new ScoreService();

    constructor(score: number) {
        super();
        this.score = score;
    }

    public onInitialize(engine: ex.Engine): void {
        const gameOverLabel = new ex.Label({
            text: `Game Over!\nScore: ${this.score}`,
            pos: new ex.Vector(MainConfig.SCREEN_WIDTH/2, MainConfig.SCREEN_HEIGHT/3),
            font: new ex.Font({ size: 40, family: 'Arial', color: ex.Color.Red, textAlign: ex.TextAlign.Center }),
        });
        this.add(gameOverLabel);

        const restartLabel = new ex.Label({
            text: 'Click to Restart',
            pos: new ex.Vector(MainConfig.SCREEN_WIDTH/2, MainConfig.SCREEN_HEIGHT/2 + 100),
            font: new ex.Font({ size: 30, family: 'Arial', color: ex.Color.White, textAlign: ex.TextAlign.Center })
        });
        this.add(restartLabel);

        restartLabel.on('pointerdown', () => {
            const newGameScene = new GameScene(); 
            if('gameScene' in engine.scenes) {
                engine.removeScene('gameScene');
            }
            engine.addScene('gameScene', newGameScene);
            engine.goToScene('gameScene');
        });

        const postHighScoreLabel = new ex.Label({
            text: 'Post High Score',
            pos: new ex.Vector(MainConfig.SCREEN_WIDTH/2, MainConfig.SCREEN_HEIGHT/2 + 200),
            font: new ex.Font({ size: 30, family: 'Arial', color: ex.Color.White, textAlign: ex.TextAlign.Center })
        });
        this.add(postHighScoreLabel);
        
        postHighScoreLabel.on('pointerdown', () => {
            const addHighScoreScene = new AddHighScoreScene(this.score);
            if('addHighScoreScene' in engine.scenes) {
                engine.removeScene('addHighScoreScene');
            }
            engine.addScene('addHighScoreScene', addHighScoreScene);
            engine.goToScene('addHighScoreScene');
        });

        const menuLabel = new ex.Label({
            text: 'Return to Menu',
            pos: new ex.Vector(MainConfig.SCREEN_WIDTH/2, MainConfig.SCREEN_HEIGHT/2 + 300),
            font: new ex.Font({ size: 30, family: 'Arial', color: ex.Color.Red, textAlign: ex.TextAlign.Center })
        });
        this.add(menuLabel);
        
        menuLabel.on('pointerdown', () => {
            const menuScene = new MenuScene();
            if('menuScene' in engine.scenes) {
                engine.removeScene('menuScene');
            }
            engine.addScene('menuScene', menuScene);
            engine.goToScene('menuScene');
        });
    }
}
