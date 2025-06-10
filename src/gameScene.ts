import * as ex from 'excalibur';

export class GameScene extends ex.Scene {
    private testLabel: ex.Label;
    
    public onInitialize(engine: ex.Engine): void {
        this.testLabel = new ex.Label({
            text: 'Hello World!',
            pos: ex.vec(100, 100),
            font: new ex.Font({
                family: 'Arial',
                size: 24,
                color: ex.Color.Black
            })
        });
        this.add(this.testLabel);
    }
}