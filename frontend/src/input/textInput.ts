import * as ex from 'excalibur';

export class TextInput extends ex.ScreenElement {
    private label: ex.Label;
    private cursorVisible = true;
    private cursorTimer = 0;
    private text = '';

    constructor(pos: ex.Vector, width: number = 200) {
        super({ pos, width, height: 40 });
    }

    public onInitialize() {
        this.label = new ex.Label({
            text: '',
            pos: new ex.Vector(0, 0),
            font: new ex.Font({
                family: 'Arial',
                size: 24,
                color: ex.Color.White,
                textAlign: ex.TextAlign.Left,
            }),
        });
        this.addChild(this.label);

        // Capture keyboard input globally
        this.scene?.engine.input.keyboard.on('press', (evt) => {
            if (evt.key === ex.Keys.Backspace) {
                this.text = this.text.slice(0, -1);
            } else if (this.text.length < 20) {
                const char = evt.value;
                if(char && char.length === 1) this.text += char;
            }
            this.updateLabel();
        });
    }

    private updateLabel() {
        this.label.text = this.text + (this.cursorVisible ? '|' : '');
    }

    public onPreUpdate(_engine: ex.Engine, delta: number) {
        // Blink cursor
        this.cursorTimer += delta;
        if (this.cursorTimer > 500) {
            this.cursorVisible = !this.cursorVisible;
            this.cursorTimer = 0;
            this.updateLabel();
        }
    }

    public getValue(): string {
        return this.text;
    }
}