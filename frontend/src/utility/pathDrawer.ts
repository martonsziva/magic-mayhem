import * as ex from 'excalibur';

// utility to draw the path on the game scene
export class PathDrawer extends ex.Actor {
    private path: readonly ex.Vector[];
    private drawingColor: ex.Color;

    // set default values in constructor
    constructor(path: readonly ex.Vector[], color: ex.Color = ex.Color.fromRGB(46, 111, 64)) {
        super({
            pos: ex.vec(0, 0),
            anchor: ex.Vector.Zero
        });
        this.path = path;
        this.drawingColor = color;
    }

    // draw the path lines between the waypoints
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