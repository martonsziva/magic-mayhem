import * as ex from 'excalibur';
import {path} from '../utility/pathManager'

export class Enemy extends ex.Actor {
    private wayPointIndex: number = 0;
    private readonly SPEED: number = 150;
    private health: number = 60;

    constructor() {
        super({
            pos: path[0].clone(),
            width: 30,
            height: 30,
            color: ex.Color.Brown,  
        });
    }

    onPostUpdate(engine: ex.Engine, delta: number): void {
        //if path end kill
        //TODO: make player lose health
        if(this.wayPointIndex >= path.length) {
            this.kill();
            return;
        }

        const target = path[this.wayPointIndex];
        const direction = target.sub(this.pos).normalize();
        this.vel = direction.scale(this.SPEED);

        if(this.pos.distance(target) < 5) {
            this.wayPointIndex++;
        }
    }
}