package com.magicmayhem.score;

import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ScoreService {
    private final ScoreRepository scoreRepository;

    public ScoreService(ScoreRepository scoreRepository) {
        this.scoreRepository = scoreRepository;
    }

    // return all scores from the database
    public List<Score> getAll() {
        return scoreRepository.findAll();
    }

    // save new score to the database
    // return the rank of the new score
    public ScoreResponse saveAndRank(Score newScore) {
        if(newScore.getScore() == null || newScore.getScore() < 0) {
            throw new IllegalArgumentException("Score cannot be negative.");
        }
        if(newScore.getUsername() == null || newScore.getUsername().trim().isEmpty()) {
            throw new IllegalArgumentException("Username cannot be empty.");
        }

        Score saved = scoreRepository.save(newScore);
        List<Score> topScores = scoreRepository.findTop10ByOrderByScoreDesc();
        long higher = scoreRepository.countByDifficultyAndScoreGreaterThan(saved.getDifficulty(), saved.getScore());
        int rank = (int) higher + 1;
        return new ScoreResponse(topScores, rank);
    }

    //return the top 10 scores
    public List<Score> getTop10Scores() {
        return scoreRepository.findTop10ByOrderByScoreDesc();
    }

    public List<Score> getTop10ScoresByDifficulty(Difficulty difficulty) {
        return scoreRepository.findTop10ByDifficultyOrderByScoreDesc(difficulty);
    }
}
