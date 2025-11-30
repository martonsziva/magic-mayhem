package com.magicmayhem.score;

import java.util.List;

public class ScoreResponse {
    private List<Score> topScores;
    private int newScoreRank;

    public ScoreResponse(List<Score> topScores, int newScoreRank) {
        this.topScores = topScores;
        this.newScoreRank = newScoreRank;
    }

    //getters, setters
    public List<Score> getTopScores() {
        return topScores;
    }

    public void setTopScores(List<Score> topScores) {
        this.topScores = topScores;
    }

    public int getNewScoreRank() {
        return newScoreRank;
    }

    public void setNewScoreRank(int newScoreRank) {
        this.newScoreRank = newScoreRank;
    }
}
