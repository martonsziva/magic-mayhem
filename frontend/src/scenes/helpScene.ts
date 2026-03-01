import * as ex from 'excalibur';
import { MainConfig } from '../config/mainConfig';
import { MenuScene } from './menuScene';
import { Resources } from '../utility/resources';

export class HelpScene extends ex.Scene {
    // initialize the scene elements
    public onInitialize(engine: ex.Engine): void {
        const helpTitleLabel = new ex.Label({
            text: 'Help and credits',
            pos: new ex.Vector(MainConfig.SCREEN_WIDTH/2, 50),
            font: new ex.Font({ size: 48, family: 'Arial', color: ex.Color.White, textAlign: ex.TextAlign.Center }),
            anchor: ex.Vector.Half,
        });
        this.add(helpTitleLabel);

        const helpText = `
            Controls:
            - Use the WASD to move the wizard around the map
            - Choose towers by with the NUMBER keys from the tower menu
            - Press SPACE to deploy 
            - Change the key bindings in the settings menu
            - Earn gold by defeating enemies 
            - Use gold to upgrade the wizard and the towers
            - Survive as many waves as you can to achieve the best score!
            - Good luck and have fun!
            
            Press 'Escape' to pause the game!`;
        const helpLabel = new ex.Label({
            text: helpText,
            pos: new ex.Vector(50, MainConfig.SCREEN_HEIGHT/3 - 50),
            font: new ex.Font({ size: 24, family: 'Arial', color: ex.Color.White, textAlign: ex.TextAlign.Left }),
            anchor: ex.Vector.Half,
        });
        this.add(helpLabel);

        const creditsLabel = new ex.Label({
            text: 'Created by\nSziva Marton - 2025',
            pos: new ex.Vector(MainConfig.SCREEN_WIDTH/2, MainConfig.SCREEN_HEIGHT/2 + 175),
            font: new ex.Font({ size: 24, family: 'Arial', color: ex.Color.White, textAlign: ex.TextAlign.Center }),
            anchor: ex.Vector.Half,
        });
        this.add(creditsLabel);

        const menuLabel = new ex.Label({
            text: 'Return to Menu',
            pos: new ex.Vector(MainConfig.SCREEN_WIDTH/2, MainConfig.SCREEN_HEIGHT/2 + 300),
            font: new ex.Font({ size: 30, family: 'Arial', color: ex.Color.Red, textAlign: ex.TextAlign.Center })
        });
        this.add(menuLabel);
        
        menuLabel.on('pointerdown', () => {
            const menuScene = new MenuScene();
            if('menuScene' in engine.scenes) {
                engine.removeScene('menuScene');
            }
            engine.addScene('menuScene', menuScene);
            engine.goToScene('menuScene');
        });

        this.addSpriteWithText(Resources.Player, "Player", 0);
        this.addSpriteWithText(Resources.Imp, "Enemy", 80);
        this.addSpriteWithText(Resources.SingleShooter, "Tower", 160);
    }

    // helper method to add sprite with text
    private addSpriteWithText(spriteImg: ex.ImageSource, label: string, gap: number): void {
        const actor = new ex.Actor({
            pos: new ex.Vector(MainConfig.SCREEN_WIDTH - 250, MainConfig.SCREEN_HEIGHT/2 - 100 + gap),
            width: 64,
            height: 64,
            anchor: ex.Vector.Half
        });

        const sprite = spriteImg.toSprite();
        sprite.width = actor.width;
        sprite.height = actor.height;

        actor.graphics.use(sprite);
        this.add(actor);

        const textLabel = new ex.Label({
            text: label,
            pos: new ex.Vector(MainConfig.SCREEN_WIDTH - 200, MainConfig.SCREEN_HEIGHT/2 - 100 - 15 + gap),
            anchor: ex.Vector.Half,
            font: new ex.Font({
                size: 26,
                family: 'Arial',
                color: ex.Color.White,
                textAlign: ex.TextAlign.Left
            })
        });

        this.add(textLabel);
    }
}