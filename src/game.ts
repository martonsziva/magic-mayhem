import * as ex from 'excalibur';
import { GameScene } from './scenes/gameScene';
import { MainConfig } from './config/mainConfig';

export class Game {
    private gameEngine: ex.Engine;

    constructor() {
        this.gameEngine = new ex.Engine({
            width: MainConfig.SCREEN_WIDTH,
            height: MainConfig.SCREEN_HEIGHT,
            canvasElementId: 'gameCanvas',
            backgroundColor: ex.Color.LightGray,
            scenes: {
                gameScene: new GameScene()
            }
        });

        this.gameEngine.goToScene('gameScene');
        this.gameEngine.start();
    }
}