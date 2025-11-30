import * as ex from 'excalibur';
import { MainConfig } from './config/mainConfig';
import { MenuScene } from './scenes/menuScene';
import { loader } from './utility/resources';
import { loadKeyBindings } from './config/keyBindingsConfig';

export class Game {
    private gameEngine: ex.Engine;

    // initialize the game engine and load the menu scene
    constructor() {
        this.gameEngine = new ex.Engine({
            width: MainConfig.SCREEN_WIDTH,
            height: MainConfig.SCREEN_HEIGHT,
            canvasElementId: 'gameCanvas',
            backgroundColor: ex.Color.fromRGB(126, 140, 84),
            scenes: {
                menuScene: new MenuScene(),
            }
        });

        window.addEventListener('resize', () => this.resizeGame());

        this.gameEngine.start(loader).then(() => {
            loadKeyBindings();
            this.gameEngine.goToScene('menuScene');
            setTimeout(() => this.resizeGame(), 0);
        });
    }

    // handle responsive resizing of the game canvas
    private resizeGame(): void {
        const aspectRatio = MainConfig.SCREEN_WIDTH / MainConfig.SCREEN_HEIGHT;
        const windowWidth = window.innerWidth;
        const windowHeight = window.innerHeight;

        let newWidth = windowWidth;
        let newHeight = windowWidth / aspectRatio;

        if (newHeight > windowHeight) {
            newHeight = windowHeight;
            newWidth = newHeight * aspectRatio;
        }

        const canvas = this.gameEngine.canvas;
        const offsetX = (windowWidth - newWidth) / 2;
        const offsetY = (windowHeight - newHeight) / 2;

        canvas.width = MainConfig.SCREEN_WIDTH;
        canvas.height = MainConfig.SCREEN_HEIGHT;

        canvas.style.width = `${newWidth}px`;
        canvas.style.height = `${newHeight}px`;
        canvas.style.position = 'absolute';
        canvas.style.left = `${offsetX}px`;
        canvas.style.top = `${offsetY}px`;

        this.gameEngine.screen.viewport = {
            width: newWidth,
            height: newHeight
        };

        this.gameEngine.screen.applyResolutionAndViewport();
    }
}