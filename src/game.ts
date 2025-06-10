import * as ex from 'excalibur';
import { GameScene } from './gameScene';

export class Game {
    private gameEngine: ex.Engine;

    private gameScene: GameScene;

    constructor() {
        this.gameEngine = new ex.Engine({
            width: 1400,
            height: 800,
            canvasElementId: 'gameCanvas',
            backgroundColor: ex.Color.LightGray
        })

        this.gameScene = new GameScene();
        
        this.gameEngine.add('gameScene', this.gameScene);
        this.gameEngine.goToScene('gameScene');
        this.gameEngine.start();
    }
}