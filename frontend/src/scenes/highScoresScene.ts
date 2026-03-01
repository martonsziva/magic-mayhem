import * as ex from "excalibur";
import { MainConfig } from "../config/mainConfig";
import { ScoreService } from "../score/scoreService";
import { Score } from "../score/score";
import { Difficulty, GameState } from "../config/gameState";

export class HighScoresScene extends ex.Scene {
  private scoreService: ScoreService = new ScoreService();
  private highScores: Score[] = [];
  private highlightRank?: number;
  private loadingLabel?: ex.Label;
  private errorLabel?: ex.Label;
  private scoreLabels: ex.Label[] = [];

  private currentDifficulty: Difficulty = Difficulty.EASY;

  // constructor to initialize highlight rank
  constructor(highlightRank?: number) {
    super();
    this.highlightRank = highlightRank;
  }

  // initialize the scene elements
  public onInitialize(engine: ex.Engine): void {
    if (GameState.difficulty) {
      this.currentDifficulty = GameState.difficulty;
    }

    const difficulties: { label: string; value: Difficulty }[] = [
      { label: "EASY", value: Difficulty.EASY },
      { label: "NORMAL", value: Difficulty.NORMAL },
      { label: "HARD", value: Difficulty.HARD },
      { label: "IMPOSSIBLE", value: Difficulty.IMPOSSIBLE },
    ];

    difficulties.forEach((entry, index) => {
      const diffLabel = new ex.Label({
        text: entry.label,
        pos: new ex.Vector(
          MainConfig.SCREEN_WIDTH / 2 - 240 + index * 160,
          110
        ),
        font: new ex.Font({
          size: 26,
          family: "Arial",
          color:
            entry.value === this.currentDifficulty
              ? ex.Color.Yellow
              : ex.Color.White,
          textAlign: ex.TextAlign.Center,
        }),
      });

      diffLabel.on("pointerdown", () => {
        // Highlight selected difficulty
        this.actors.forEach((actor) => {
          if (
            actor instanceof ex.Label &&
            difficulties.some((d) => d.label === actor.text)
          ) {
            actor.font.color = ex.Color.White;
          }
        });

        diffLabel.font.color = ex.Color.Yellow;
        if (entry.value === this.currentDifficulty) return;
        this.loadScores(entry.value);
      });

      this.add(diffLabel);
    });

    if (this.highlightRank) {
      const rankLabel = new ex.Label({
        text: `Your rank: ${this.highlightRank}`,
        pos: new ex.Vector(
          MainConfig.SCREEN_WIDTH / 2,
          MainConfig.SCREEN_HEIGHT - 100
        ),
        font: new ex.Font({
          size: 32,
          family: "Arial",
          color: ex.Color.Yellow,
          textAlign: ex.TextAlign.Center,
        }),
      });
      this.add(rankLabel);
    }

    const titleLabel = new ex.Label({
      text: "High Scores",
      pos: new ex.Vector(MainConfig.SCREEN_WIDTH / 2, 50),
      font: new ex.Font({
        size: 48,
        family: "Arial",
        color: ex.Color.Yellow,
        textAlign: ex.TextAlign.Center,
      }),
    });
    this.add(titleLabel);

    const returnToMenuLabel = new ex.Label({
      text: "Return to Menu",
      pos: new ex.Vector(
        MainConfig.SCREEN_WIDTH / 2 + 250,
        MainConfig.SCREEN_HEIGHT - 50
      ),
      font: new ex.Font({ size: 30, family: "Arial", color: ex.Color.Red }),
    });
    this.add(returnToMenuLabel);

    returnToMenuLabel.on("pointerdown", () => {
      engine.goToScene("menuScene");
    });

    this.loadScores(this.currentDifficulty);
  }

  // display the list of high scores
  private displayHighScores(): void {
    this.highScores.forEach((score, index) => {
      const label = new ex.Label({
        text: `${index + 1}. ${score.username}: ${score.score}`,
        pos: new ex.Vector(MainConfig.SCREEN_WIDTH / 4, 180 + index * 40),
        font: new ex.Font({
          size: 24,
          family: "Arial",
          color: ex.Color.White,
        }),
      });

      this.scoreLabels.push(label);
      this.add(label);
    });
  }

  private loadScores(difficulty: Difficulty): void {
    this.currentDifficulty = difficulty;

    // Clear old score labels
    this.scoreLabels.forEach((label) => this.remove(label));
    this.scoreLabels = [];

    if (this.errorLabel) {
      this.remove(this.errorLabel);
      this.errorLabel = undefined;
    }

    if (!this.loadingLabel) {
      this.loadingLabel = new ex.Label({
        text: "Loading high scores...",
        pos: new ex.Vector(
          MainConfig.SCREEN_WIDTH / 2,
          MainConfig.SCREEN_HEIGHT / 2
        ),
        font: new ex.Font({
          size: 28,
          family: "Arial",
          color: ex.Color.Yellow,
          textAlign: ex.TextAlign.Center,
        }),
      });
      this.add(this.loadingLabel);
    }

    this.scoreService
      .getTop10HighScoreByDifficulty(difficulty)
      .then((scores) => {
        this.highScores = scores;

        if (this.loadingLabel) {
          this.remove(this.loadingLabel);
          this.loadingLabel = undefined;
        }

        this.displayHighScores();
      })
      .catch(() => {
        if (this.loadingLabel) {
          this.remove(this.loadingLabel);
          this.loadingLabel = undefined;
        }

        this.errorLabel = new ex.Label({
          text: "Failed to load high scores.",
          pos: new ex.Vector(
            MainConfig.SCREEN_WIDTH / 2,
            MainConfig.SCREEN_HEIGHT / 2
          ),
          font: new ex.Font({
            size: 24,
            family: "Arial",
            color: ex.Color.Red,
            textAlign: ex.TextAlign.Center,
          }),
        });
        this.add(this.errorLabel);
      });
  }
}
