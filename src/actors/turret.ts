import * as ex from 'excalibur';


//TODO: make this class abstract -> implement more different turret types

export class Turret extends ex.Actor {
    public static readonly BUILDING_COST = 50;

    constructor(spawnPos: ex.Vector) {
        super({
            pos: spawnPos,
            width: 50,
            height: 50,
            color: ex.Color.Red,    
        })
    }

    public onInitialize(engine: ex.Engine): void {
        
    }
}