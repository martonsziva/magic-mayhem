import * as ex from 'excalibur';
import { Resources } from '../utility/resources';
import { Player } from './player';

export class Gem extends ex.Actor {
    private value: number;

    constructor(x: number, y: number, value: number) {
        super({
            pos: new ex.Vector(x, y),
            width: 20,
            height: 20,
            collisionType: ex.CollisionType.Passive
        });

        this.value = value;
    }

    public onInitialize(engine: ex.Engine): void {
        const gem = Resources.Bomb.toSprite();

        gem.width = this.width;
        gem.height = this.height;
        this.graphics.use(gem);

        this.on('collisionstart', (evt) => {
            const other = evt.other.owner;
            if (other instanceof Player) {
                other.setGems(other.getGems() + this.value); 
                this.kill();
            }
        });
    }
}