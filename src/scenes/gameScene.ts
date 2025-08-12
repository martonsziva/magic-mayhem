import * as ex from 'excalibur';
import { Player } from '../actors/player';
import { Enemy } from '../actors/enemy';
import { PathDrawer } from '../utility/pathDrawer';
import { path } from '../utility/pathManager';

export class GameScene extends ex.Scene {
    private player: Player;
    private enemy: Enemy;
    private pathDrawer: PathDrawer;

    public onInitialize(engine: ex.Engine): void {
        this.pathDrawer = new PathDrawer(path);
        this.add(this.pathDrawer);

        this.player = new Player();
        this.add(this.player);

        this.enemy = new Enemy();
        this.add(this.enemy);

    }
}