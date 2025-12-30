import * as ex from "excalibur";
import { GameScene } from "./gameScene";
import { GameState, Difficulty } from "../config/gameState";
import { MainConfig } from "../config/mainConfig";

export class LevelSelectScene extends ex.Scene {
  public onInitialize(engine: ex.Engine): void {
    this.addTitle();

    this.addDifficulty(engine, "Sandbox", Difficulty.SANDBOX, 200, ex.Color.Yellow );
    this.addDifficulty(engine, "Easy", Difficulty.EASY, 260, ex.Color.Green);
    this.addDifficulty(engine, "Normal", Difficulty.NORMAL, 320, ex.Color.Orange);
    this.addDifficulty(engine, "Hard", Difficulty.HARD, 380, ex.Color.Red);
    this.addDifficulty(engine, "IMPOSSIBLE", Difficulty.IMPOSSIBLE, 440, ex.Color.Purple);
  }

  private addTitle() {
    this.add(
      new ex.Label({
        text: "Select Difficulty",
        pos: new ex.Vector(MainConfig.SCREEN_WIDTH / 2, 120),
        font: new ex.Font({ size: 48, family: 'Arial', color: ex.Color.Black, textAlign: ex.TextAlign.Center }),
        anchor: ex.Vector.Half,
      })
    );
  }

  private addDifficulty(
    engine: ex.Engine,
    text: string,
    difficulty: Difficulty,
    y: number,
    color: ex.Color
  ) {
    const label = new ex.Label({
      text,
      pos: new ex.Vector(MainConfig.SCREEN_WIDTH / 2, y),
      font: new ex.Font({ size: 32,family: 'Arial', color: color,  textAlign: ex.TextAlign.Center }),
      anchor: ex.Vector.Half,
    });

    label.on("pointerdown", () => {
      GameState.difficulty = difficulty;

      const gameScene = new GameScene();
      if ("gameScene" in engine.scenes) {
        engine.removeScene("gameScene");
      }
      engine.addScene("gameScene", gameScene);
      engine.goToScene("gameScene");
    });

    this.add(label);
  }
}
