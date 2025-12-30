import * as ex from 'excalibur';
import { GameScene } from './gameScene';
import { MainConfig } from '../config/mainConfig';
import { HighScoresScene } from './highScoresScene';
import { SettingsScene } from './settingsScene';
import { HelpScene } from './helpScene';
import { Resources } from '../utility/resources';
import { LevelSelectScene } from './levelSelectScene';

export class MenuScene extends ex.Scene {
    // initialize the scene elements
    public onInitialize(engine: ex.Engine): void {
        const welcomeLabel = new ex.Label({
            text: `MAGIC MAYHEM`,
            pos: new ex.Vector(MainConfig.SCREEN_WIDTH/2, MainConfig.SCREEN_HEIGHT/3),
            font: new ex.Font({ size: 72, family: 'Arial', color: ex.Color.Blue, textAlign: ex.TextAlign.Center }),
            anchor: ex.Vector.Half,
        });
        this.add(welcomeLabel);

        const startLabel = new ex.Label({
            text: 'START',
            pos: new ex.Vector(MainConfig.SCREEN_WIDTH/2, MainConfig.SCREEN_HEIGHT/2 + 100),
            font: new ex.Font({ size: 42, family: 'Arial', color: ex.Color.Green, textAlign: ex.TextAlign.Center }),
            anchor: ex.Vector.Half,
        });
        this.add(startLabel);

        startLabel.on('pointerdown', () => {
            const levelSelectScene = new LevelSelectScene();
            if('levelSelectScene' in engine.scenes) {
                engine.removeScene('levelSelectScene');
            }
            engine.addScene('levelSelectScene', levelSelectScene);
            engine.goToScene('levelSelectScene');
        });

        const logHighScoreLabel = new ex.Label({
            text: 'High Scores',
            pos: new ex.Vector(MainConfig.SCREEN_WIDTH/2, MainConfig.SCREEN_HEIGHT/2 + 200),
            font: new ex.Font({ size: 30, family: 'Arial', color: ex.Color.Yellow, textAlign: ex.TextAlign.Center }),
            anchor: ex.Vector.Half,
        });
        this.add(logHighScoreLabel);

        logHighScoreLabel.on('pointerdown', () => {
            console.log("Logging high score...");
            const newHighScoresScene = new HighScoresScene();
            if('highScoresScene' in engine.scenes) {
                engine.removeScene('highScoresScene');
            }
            engine.addScene('highScoresScene', newHighScoresScene);
            engine.goToScene('highScoresScene');
        });

        const settingsLabel = new ex.Label({
            text: 'Settings',
            pos: new ex.Vector(MainConfig.SCREEN_WIDTH/2, MainConfig.SCREEN_HEIGHT/2 + 300),
            font: new ex.Font({ size: 30, family: 'Arial', color: ex.Color.White, textAlign: ex.TextAlign.Center }),
            anchor: ex.Vector.Half,
        });
        this.add(settingsLabel);
        
        settingsLabel.on('pointerdown', () => {
            const settingsScene = new SettingsScene();
            engine.addScene('settingsScene', settingsScene);
            engine.goToScene('settingsScene');
        });

        const helpLabel = new ex.Label({
            text: 'Help',
            pos: new ex.Vector(MainConfig.SCREEN_WIDTH - 40, 10),
            font: new ex.Font({ size: 30, family: 'Arial', color: ex.Color.White, textAlign: ex.TextAlign.Center }),
            anchor: ex.Vector.Half,
        });
        this.add(helpLabel);

        helpLabel.on('pointerdown', () => {
            const helpScene = new HelpScene();
            engine.addScene('helpScene', helpScene);
            engine.goToScene('helpScene');
        });
        
        this.addSpriteIcons();
    }

    // helper method to add sprite icons
    private addSpriteIcons(): void {
        const turretActor = new ex.Actor({
            pos: new ex.Vector(60, MainConfig.SCREEN_HEIGHT - 60),
            width: 256,
            height: 256,
            anchor: ex.Vector.Half,
            rotation: -Math.PI / 4
        });
        const sprite = Resources.SingleShooter.toSprite();
        sprite.width = turretActor.width;
        sprite.height = turretActor.height;
        turretActor.graphics.use(sprite);
        this.add(turretActor);

        const impActor = new ex.Actor({
            pos: new ex.Vector(MainConfig.SCREEN_WIDTH - 60, MainConfig.SCREEN_HEIGHT - 60),
            width: 256,
            height: 256,
            anchor: ex.Vector.Half,
            rotation: Math.PI + Math.PI / 4
        });
        const impSprite = Resources.Imp.toSprite();
        impSprite.width = impActor.width;
        impSprite.height = impActor.height;
        impActor.graphics.use(impSprite);
        this.add(impActor);
    }
}