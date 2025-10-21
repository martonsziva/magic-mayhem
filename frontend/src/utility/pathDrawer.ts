import * as ex from 'excalibur';

export class PathDrawer extends ex.Actor {
    private path: ex.Vector[];
    private drawingColor: ex.Color;

    constructor(path: ex.Vector[]) {
        super({
            pos: ex.vec(0, 0),
            anchor: ex.Vector.Zero
        });
        this.path = path;
        this.drawingColor = ex.Color.fromRGB(46, 111, 64);
    }

    onInitialize(): void {
        this.z = -1;
        this.graphics.onPostDraw = (gctx) => {
            if (this.path.length < 2) return;

            for (let i = 0; i < this.path.length - 1; i++) {
                gctx.drawLine(
                    this.path[i],
                    this.path[i + 1],
                    this.drawingColor,
                    50
                );
            }

            for (const point of this.path) {
                gctx.drawCircle(point, 25, this.drawingColor);
            }
        };
    }
}