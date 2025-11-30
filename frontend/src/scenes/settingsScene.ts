import * as ex from 'excalibur';
import { keyBindings, updateKeyBinding, loadKeyBindings, KeyAction } from '../config/keyBindingsConfig';
import { MainConfig } from '../config/mainConfig';

export class SettingsScene extends ex.Scene {
    private awaitingKeyFor: KeyAction | null = null;
    private actionLabels: Map<KeyAction, ex.Label> = new Map();
    private editButtons: Map<KeyAction, ex.Label> = new Map();

    // initialize the scene elements
    public onInitialize(engine: ex.Engine): void {
        loadKeyBindings();

        const title = new ex.Label({
            text: 'Settings - Key Bindings',
            pos: ex.vec(MainConfig.SCREEN_WIDTH / 2, 100),
            font: new ex.Font({
                size: 40,
                family: 'Arial',
                color: ex.Color.Yellow,
                textAlign: ex.TextAlign.Center
            })
        });
        this.add(title);

        const actions: KeyAction[] = Object.keys(keyBindings) as KeyAction[];
        const startY = 200;
        const spacing = 40;

        actions.forEach((action, i) => {
            const readableKey = this.getReadableKey(keyBindings[action]);

            const label = new ex.Label({
                text: `${action}: ${readableKey}`,
                pos: ex.vec(MainConfig.SCREEN_WIDTH / 2 - 100, startY + i * spacing),
                font: new ex.Font({
                    size: 24,
                    family: 'Arial',
                    color: ex.Color.White,
                    textAlign: ex.TextAlign.Right
                })
            });

            const button = new ex.Label({
                text: 'Edit',
                pos: ex.vec(MainConfig.SCREEN_WIDTH / 2 + 100, startY + i * spacing),
                font: new ex.Font({
                    size: 24,
                    family: 'Arial',
                    color: ex.Color.Cyan,
                    textAlign: ex.TextAlign.Left
                })
            });

            this.add(label);
            this.add(button);
            this.actionLabels.set(action, label);
            this.editButtons.set(action, button);

            button.on('pointerdown', () => {
                if (this.awaitingKeyFor && this.awaitingKeyFor !== action) {
                    const prevLabel = this.actionLabels.get(this.awaitingKeyFor);
                    if (prevLabel) {
                        const prevReadableKey = this.getReadableKey(keyBindings[this.awaitingKeyFor]);
                        prevLabel.text = `${this.awaitingKeyFor}: ${prevReadableKey}`;
                    }
                }
            this.awaitingKeyFor = action;
            label.text = `${action}: [Press a key]`;
            });
        });

        engine.input.keyboard.on('press', (evt) => {
            if (!this.awaitingKeyFor) return;

            const action = this.awaitingKeyFor;
            const label = this.actionLabels.get(action);
            if (!label) return;

            const readableKey = this.getReadableKey(evt.key);

            updateKeyBinding(action, evt.key);
            label.text = `${action}: ${readableKey}`;
            this.awaitingKeyFor = null;
        });

        const returnToMenuLabel = new ex.Label({
            text: 'Return to Menu',
            pos: new ex.Vector(MainConfig.SCREEN_WIDTH / 2 + 250, MainConfig.SCREEN_HEIGHT - 50),
            font: new ex.Font({ size: 30, family: 'Arial', color: ex.Color.Red })
        });
        this.add(returnToMenuLabel);

        returnToMenuLabel.on('pointerdown', () => {
            engine.goToScene('menuScene');
        });
    }

    // helper method to get readable key name
    private getReadableKey(rawKey: string): string {
        if (!rawKey) return '';
        if (rawKey.startsWith('Key')) return rawKey.replace('Key', '');
        if (rawKey.startsWith('Digit')) return rawKey.replace('Digit', '');
        if (rawKey.startsWith('Arrow')) return rawKey.replace('Arrow', '');
        return rawKey;
    }
}