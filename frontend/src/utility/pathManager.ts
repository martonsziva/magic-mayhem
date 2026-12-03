import * as ex from 'excalibur';

// one path enemies can walk along, with precomputed lengths and helper queries
export class GamePath {
    public readonly waypoints: readonly ex.Vector[];
    public readonly segmentLengths: readonly number[];
    public readonly totalLength: number;

    constructor(waypoints: ex.Vector[]) {
        this.waypoints = waypoints.map(p => p.clone());

        const lengths: number[] = [];
        let total = 0;
        for (let i = 0; i < this.waypoints.length - 1; i++) {
            const segLength = this.waypoints[i].distance(this.waypoints[i + 1]);
            lengths.push(segLength);
            total += segLength;
        }
        this.segmentLengths = lengths;
        this.totalLength = total;
    }

    // where enemies spawn
    public get start(): ex.Vector {
        return this.waypoints[0];
    }

    // check if a position is on or near the path within a certain width
    public isPositionOnPath(pos: ex.Vector, pathWidth: number = 50): boolean {
        for (let i = 0; i < this.waypoints.length - 1; i++) {
            const distanceToSegment = distanceToLineSegment(pos, this.waypoints[i], this.waypoints[i + 1]);

            if (distanceToSegment < pathWidth / 2) {
                return true;
            }
        }
        return false;
    }
}

// helper function to calculate distance from point to line segment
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
