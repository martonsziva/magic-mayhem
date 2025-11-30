import * as ex from 'excalibur';
import { MainConfig } from '../config/mainConfig';
import { ScoreService } from '../score/scoreService';
import { Score } from '../score/score';

export class HighScoresScene extends ex.Scene {
    private scoreService: ScoreService = new ScoreService();
    private highScores: Score[] = [];
    private highlightRank?: number;
    private loadingLabel?: ex.Label;
    private errorLabel?: ex.Label;

    // constructor to initialize highlight rank
    constructor(highlightRank?: number) {
        super();
        this.highlightRank = highlightRank;
    }

    // initialize the scene elements
    public onInitialize(engine: ex.Engine): void {
        this.loadingLabel = new ex.Label({
            text: 'Loading high scores...',
            pos: new ex.Vector(MainConfig.SCREEN_WIDTH / 2, MainConfig.SCREEN_HEIGHT / 2),
            font: new ex.Font({
                size: 28,
                family: 'Arial',
                color: ex.Color.Yellow,
                textAlign: ex.TextAlign.Center,
            }),
        });
        this.add(this.loadingLabel);

        this.scoreService.getTop10HighScore().then(scores => {
            this.highScores = scores;
            console.log("Fetched high scores:", this.highScores);

            if (this.loadingLabel) {
                this.remove(this.loadingLabel);
                this.loadingLabel = undefined;
            }

            this.displayHighScores();
        }).catch(err => {
            console.error("Error fetching high scores:", err);

            if (this.loadingLabel) {
                this.remove(this.loadingLabel);
                this.loadingLabel = undefined;
            }

            this.errorLabel = new ex.Label({
                text: 'Failed to load high scores.\nPlease check your connection and try again.',
                pos: new ex.Vector(MainConfig.SCREEN_WIDTH / 2, MainConfig.SCREEN_HEIGHT / 2),
                font: new ex.Font({
                    size: 24,
                    family: 'Arial',
                    color: ex.Color.Red,
                    textAlign: ex.TextAlign.Center,
                }),
            });
            this.add(this.errorLabel);
        });

        if (this.highlightRank) {
            const rankLabel = new ex.Label({
                text: `Your rank: ${this.highlightRank}`,
                pos: new ex.Vector(MainConfig.SCREEN_WIDTH / 2, 100),
                font: new ex.Font({ size: 32, family: 'Arial', color: ex.Color.Yellow, textAlign: ex.TextAlign.Center }),
            });
            this.add(rankLabel);
        }

        const titleLabel = new ex.Label({
            text: 'High Scores',
            pos: new ex.Vector(MainConfig.SCREEN_WIDTH / 2, 50),
            font: new ex.Font({ size: 48, family: 'Arial', color: ex.Color.Yellow, textAlign: ex.TextAlign.Center }),
        });
        this.add(titleLabel);

        const returnToMenuLabel = new ex.Label({
            text: 'Return to Menu',
            pos: new ex.Vector(MainConfig.SCREEN_WIDTH/2 + 250, MainConfig.SCREEN_HEIGHT - 50),
            font: new ex.Font({ size: 30, family: 'Arial', color: ex.Color.Red })
        });
        this.add(returnToMenuLabel);

        returnToMenuLabel.on('pointerdown', () => {
            engine.goToScene('menuScene');
        });
    }

    // display the list of high scores
    private displayHighScores(): void {
        this.highScores.forEach((score, index) => {
            const scoreLabel = new ex.Label({
                text: `${index + 1}. ${score.username}: ${score.score}`,
                pos: new ex.Vector(MainConfig.SCREEN_WIDTH/4, 150 + index * 50),
                font: new ex.Font({ size: 24, family: 'Arial', color: ex.Color.White })
            });
            this.add(scoreLabel);
        });
    }
}