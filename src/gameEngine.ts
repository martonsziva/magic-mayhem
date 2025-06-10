import * as ex from 'excalibur';

export class GameEngine {
    private gameEngine: ex.Engine;

    constructor() {
        this.gameEngine = new ex.Engine({
            width: 800,
            height: 600,
            canvasElementId: 'gameCanvas',
            backgroundColor: ex.Color.LightGray
        })
    }
}