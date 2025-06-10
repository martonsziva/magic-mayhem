import * as ex from 'excalibur';
import { MainConfig } from '../config/mainConfig';

export class Player extends ex.Actor {
    private readonly SPEED = 350;

    constructor() {
        super({
            pos: ex.vec(MainConfig.SCREEN_WIDTH / 2, MainConfig.SCREEN_HEIGHT / 2),
            width: 50,
            height: 50,
            color: ex.Color.Blue,    
        })
    }

    public onInitialize(engine: ex.Engine): void {
        
    }

    private getPressedKeys(engine: ex.Engine): ex.Keys[] {
        return engine.input.keyboard.getKeys();
    }

    private move(keysPressed: ex.Keys[]): void {
        let movement: ex.Vector = ex.Vector.Zero.clone();
        for(const key of keysPressed) {
            switch (key) {
                case ex.Keys.W:
                    movement = movement.add(ex.Vector.Up);
                    break;
                case ex.Keys.A:
                    movement = movement.add(ex.Vector.Left);
                    break;
                case ex.Keys.S:
                    movement = movement.add(ex.Vector.Down);
                    break;
                case ex.Keys.D:
                    movement = movement.add(ex.Vector.Right);
                    break;
            }
        }
        //normalize
        if(movement.magnitude > 0) {
            movement = movement.normalize();
        }
        this.vel = movement.scale(this.SPEED);        
    }

    public onPreUpdate(engine: ex.Engine, elapsed: number): void {
        const keysPressed = this.getPressedKeys(engine);

        this.move(keysPressed);
    }
}