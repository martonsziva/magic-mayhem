import * as ex from 'excalibur';
import { MainConfig } from './config/mainConfig';
import { MenuScene } from './scenes/menuScene';

export class Game {
    private gameEngine: ex.Engine;

    constructor() {
        this.gameEngine = new ex.Engine({
            width: MainConfig.SCREEN_WIDTH,
            height: MainConfig.SCREEN_HEIGHT,
            canvasElementId: 'gameCanvas',
            backgroundColor: ex.Color.LightGray,
            scenes: {
                menuScene: new MenuScene(),
            }
        });

        this.gameEngine.goToScene('menuScene');
        this.gameEngine.start();
    }
}