import * as ex from 'excalibur';
import { Player } from '../entities/player';
import { Enemy } from '../entities/enemy';
import { PathDrawer } from '../utility/pathDrawer';
import { path } from '../utility/pathManager';

export class GameScene extends ex.Scene {
    private player: Player;
    private pathDrawer: PathDrawer;

    private enemies: Enemy[] = [];

    public addEnemy(enemy: Enemy): void {
        this.enemies.push(enemy);
    }

    public removeEnemy(enemy: Enemy): void {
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