import * as ex from 'excalibur';
import { MainConfig } from './config/mainConfig';
import { MenuScene } from './scenes/menuScene';
import { loader } from './utility/resources';

export class Game {
    private gameEngine: ex.Engine;

    constructor() {
        this.gameEngine = new ex.Engine({
            width: MainConfig.SCREEN_WIDTH,
            height: MainConfig.SCREEN_HEIGHT,
            canvasElementId: 'gameCanvas',
            backgroundColor: ex.Color.fromRGB(126,140,84),
            scenes: {
                menuScene: new MenuScene(),
            }
        });

        this.gameEngine.start(loader).then(() => {
            this.gameEngine.goToScene('menuScene');
        });
    }
}