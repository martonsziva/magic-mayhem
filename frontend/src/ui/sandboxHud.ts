import * as ex from "excalibur";
import { MainConfig } from "../config/mainConfig";
import { Resources } from "../utility/resources";
import { GameScene } from "../scenes/gameScene";
import { Enemy } from "../entities/enemies/enemy";

interface SpawnEntry {
    icon: ex.ImageSource;
    enemyClass: new (scaling: number, pos?: ex.Vector, wayPointIndex?: number, distanceTraveled?: number) => Enemy;
}

export class SandboxHud extends ex.Actor {
    private gameScene: GameScene;
    private entries: SpawnEntry[];

    private scalingOptions = [1.0, 1.1, 1.2, 1.3, 1.4, 1.5, 1.6, 1.7, 1.8, 1.9, 2.0, 2.4, 2.8, 3.2, 3.6, 4.0, 4.4, 4.8, 5.2, 5.6, 6.0, 7.0, 8.0, 9.0, 
        10.0, 12.0, 15.0, 20.0, 25.0, 50.0];
    private scalingIndex = 0;
    private scalingLabel: ex.Label;

    constructor(gameScene: GameScene, entries: SpawnEntry[]) {
        super({ z: 1000 }); // always on top
        this.gameScene = gameScene;
        this.entries = entries;
    }

    onInitialize() {
        const startX = MainConfig.SCREEN_WIDTH - 75;
        const startY = 80;
        const spacing = 80;

        this.createScalingSelector();

        this.entries.forEach((entry, index) => {
            const iconActor = new ex.Actor({
                pos: ex.vec(startX, startY + index * spacing),
                rotation: Math.PI / 2,
                width: 50,
                height: 50,
                anchor: ex.Vector.Half
            });

            const sprite = entry.icon.toSprite();
            sprite.width = 50;
            sprite.height = 50;
            iconActor.graphics.use(sprite);

            // Make clickable
            iconActor.pointer.useGraphicsBounds = true;

            iconActor.on("pointerdown", (evt) => {
                const count = evt.button === ex.PointerButton.Right ? 5 : 1;
                for (let i = 0; i < count; i++) {
                    setTimeout(() => {
                        this.gameScene.spawnEnemy(entry.enemyClass);
                    }, i * 100);
                }
            });



            // Optional hover effect
            iconActor.on("pointerenter", () => iconActor.scale = ex.vec(1.1, 1.1));
            iconActor.on("pointerleave", () => iconActor.scale = ex.vec(1, 1));

            this.addChild(iconActor);
        });
    }

    private createScalingSelector() {
        const x = MainConfig.SCREEN_WIDTH - 80;
        const y = 30;

        const width = 140;
        const height = 40;

        // Background clickable area
        const bg = new ex.Actor({
            pos: ex.vec(x, y),
            width,
            height,
            anchor: ex.vec(0.5, 0.5),
            color: ex.Color.fromRGB(0, 0, 0, 0.2) // semi transparent
        });

        bg.graphics.use(new ex.Rectangle({
            width,
            height,
            color: ex.Color.fromRGB(20, 20, 20, 0.2)
        }));

        bg.pointer.useGraphicsBounds = true;
        bg.on("pointerdown", () => this.cycleScaling());

        this.addChild(bg);

        // Label on top
        this.scalingLabel = new ex.Label({
            pos: ex.vec(x, y),
            text: "",
            anchor: ex.vec(0.5, 0.5),
            font: new ex.Font({
                family: "Arial",
                size: 18,
                color: ex.Color.White,
                textAlign: ex.TextAlign.Center,
                baseAlign: ex.BaseAlign.Middle
            })
        });

        this.addChild(this.scalingLabel);

        this.updateScalingDisplay();
    }


    private cycleScaling() {
        this.scalingIndex = (this.scalingIndex + 1) % this.scalingOptions.length;

        const newScaling = this.scalingOptions[this.scalingIndex];
        this.gameScene.setScaling(newScaling);

        this.updateScalingDisplay();
    }

    private updateScalingDisplay() {
        const value = this.scalingOptions[this.scalingIndex];
        this.scalingLabel.text = `Scaling: ${value.toFixed(2)}x`;
    }
}
