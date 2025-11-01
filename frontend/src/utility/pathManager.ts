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

export function isPositionOnPath(pos: ex.Vector, pathWidth: number = 50): boolean {
    for (let i = 0; i < path.length - 1; i++) {
        const segmentStart = path[i];
        const segmentEnd = path[i + 1];
       
        // Calculate distance from point to line segment
        const distanceToSegment = distanceToLineSegment(
            pos, 
            segmentStart, 
            segmentEnd
        );
        
        if (distanceToSegment < pathWidth / 2) {
            return true;
        }
    }
    return false;
}

function distanceToLineSegment(point: ex.Vector, lineStart: ex.Vector, lineEnd: ex.Vector): number {
    const lineLength = lineStart.distance(lineEnd);
    if (lineLength === 0) return point.distance(lineStart);
    
    // Calculate projection of point onto line segment
    const t = Math.max(0, Math.min(1, 
        (point.sub(lineStart)).dot(lineEnd.sub(lineStart)) / (lineLength * lineLength)
    ));
    
    const projection = lineStart.add(lineEnd.sub(lineStart).scale(t));
    return point.distance(projection);
}
