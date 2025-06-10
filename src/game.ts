import * as ex from 'excalibur';
import { GameScene } from './scenes/gameScene';
import { MainConfig } from './config/mainConfig';

export class Game {
    private gameEngine: ex.Engine;

    private gameScene: GameScene;

    constructor() {
        this.gameEngine = new ex.Engine({
            width: MainConfig.SCREEN_WIDTH,
            height: MainConfig.SCREEN_HEIGHT,
            canvasElementId: 'gameCanvas',
            backgroundColor: ex.Color.LightGray
        })

        this.gameScene = new GameScene();
        
        this.gameEngine.add('gameScene', this.gameScene);
        this.gameEngine.goToScene('gameScene');
        this.gameEngine.start();
    }
}