import * as ex from 'excalibur';
import { Player } from '../actors/player';

export class GameScene extends ex.Scene {
    private player: Player;
    
    public onInitialize(engine: ex.Engine): void {
        this.player = new Player();
        this.add(this.player);
    }
}