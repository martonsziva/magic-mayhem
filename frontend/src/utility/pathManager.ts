import * as ex from 'excalibur';

export const path: ex.Vector[] = [
    // Start 
    new ex.Vector(50, -20),

    //Down
    new ex.Vector(50, 600),

    // Right 
    new ex.Vector(200, 600),

    // Up
    new ex.Vector(200, 100),

    // Right
    new ex.Vector(800, 100),

    // Down
    new ex.Vector(800, 300),

    // Left
    new ex.Vector(400, 300),

    // Down
    new ex.Vector(400, 500),

    // Right
    new ex.Vector(1280, 500)
]

export const pathSegmentLengths: number[] = [];
export const totalPathLength: number = (() => {
    let total = 0;
    for (let i = 0; i < path.length - 1; i++) {
        const segLength = path[i].distance(path[i + 1]);
        pathSegmentLengths.push(segLength);
        total += segLength;
    }
    return total;
})();