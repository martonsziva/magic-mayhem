// pauseScene.ts
import * as ex from 'excalibur';
import { MainConfig } from '../config/mainConfig';

export class PauseScene extends ex.Scene {
  public onInitialize(engine: ex.Engine): void {
    const overlay = new ex.Actor({
      pos: ex.vec(MainConfig.SCREEN_WIDTH / 2, MainConfig.SCREEN_HEIGHT / 2),
      width: MainConfig.SCREEN_WIDTH,
      height: MainConfig.SCREEN_HEIGHT,
      color:  ex.Color.fromRGB(126, 140, 84)
    });
    overlay.z = 1000;
    this.add(overlay);

    const pausedLabel = new ex.Label({
      text: 'GAME PAUSED',
      pos: ex.vec(MainConfig.SCREEN_WIDTH / 2, MainConfig.SCREEN_HEIGHT / 2 - 50),
      font: new ex.Font({
        size: 48,
        color: ex.Color.White,
        textAlign: ex.TextAlign.Center,
      }),
      anchor: ex.Vector.Half,
    });
    pausedLabel.z = 1001;
    this.add(pausedLabel);

    const resumeLabel = new ex.Label({
      text: 'Resume',
      pos: ex.vec(MainConfig.SCREEN_WIDTH / 2, MainConfig.SCREEN_HEIGHT / 2 + 100),
      font: new ex.Font({
        size: 30,
        color: ex.Color.Green,
        textAlign: ex.TextAlign.Center,
      }),
      anchor: ex.Vector.Half,
    });
    resumeLabel.z = 1001;
    this.add(resumeLabel);

    const returnToMenuLabel = new ex.Label({
        text: 'Return to Menu',
        pos: new ex.Vector(MainConfig.SCREEN_WIDTH / 2, MainConfig.SCREEN_HEIGHT/2 + 200),
        font: new ex.Font({ size: 30, family: 'Arial', color: ex.Color.Red, textAlign: ex.TextAlign.Center })
    });
    returnToMenuLabel.z = 1001;
    this.add(returnToMenuLabel);

    returnToMenuLabel.on('pointerdown', () => {
        engine.timescale = 1;
        engine.goToScene('menuScene');
    });

    resumeLabel.on('pointerdown', () => {
        engine.timescale = 1;
        engine.goToScene('gameScene');
    });
  }
}
