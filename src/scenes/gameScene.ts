import * as ex from 'excalibur';
import { Player } from '../actors/player';
import { Enemy } from '../actors/enemy';

export class GameScene extends ex.Scene {
    private player: Player;
    private enemy: Enemy;

    public onInitialize(engine: ex.Engine): void {
        this.player = new Player();
        this.add(this.player);

        this.enemy = new Enemy();
        this.add(this.enemy);
    }
}