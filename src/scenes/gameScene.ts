import * as ex from 'excalibur';
import { Player } from '../actors/player';
import { Enemy } from '../actors/enemy';
import { PathDrawer } from '../utility/pathDrawer';
import { path } from '../utility/pathManager';

export class GameScene extends ex.Scene {
    private player: Player;
    private pathDrawer: PathDrawer;

    private enemies: Enemy[] = [];

    public addEnemy(enemy: Enemy) {
        this.enemies.push(enemy);
    }

    public removeEnemy(enemy: Enemy) {
        this.enemies = this.enemies.filter(e => e !== enemy);
    }

    public getEnemies(): readonly Enemy[] {
        return this.enemies;
    }

    public onInitialize(engine: ex.Engine): void {
        this.pathDrawer = new PathDrawer(path);
        this.add(this.pathDrawer);

        this.player = new Player();
        this.add(this.player);

        const enemy = new Enemy();
        this.addEnemy(enemy);
        this.add(enemy);
    }
}