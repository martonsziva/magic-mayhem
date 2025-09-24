import * as ex from 'excalibur';
import { GameScene } from './gameScene';
import { MainConfig } from '../config/mainConfig';

export class GameOverScene extends ex.Scene {
    private score: number;

    constructor(score: number) {
        super();
        this.score = score;
    }

    public onInitialize(engine: ex.Engine): void {
        const gameOverLabel = new ex.Label({
            text: `Game Over!\nScore: ${this.score}`,
            pos: new ex.Vector(MainConfig.SCREEN_WIDTH/2, MainConfig.SCREEN_HEIGHT/2),
            font: new ex.Font({ size: 40, family: 'Arial', color: ex.Color.Red }),
        });
        this.add(gameOverLabel);

        const restartLabel = new ex.Label({
            text: 'Click to Restart',
            pos: new ex.Vector(MainConfig.SCREEN_WIDTH/2, MainConfig.SCREEN_HEIGHT/2 + 100),
            font: new ex.Font({ size: 30, family: 'Arial', color: ex.Color.White })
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
    }
}
