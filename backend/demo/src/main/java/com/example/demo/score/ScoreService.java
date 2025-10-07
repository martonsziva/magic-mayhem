package com.example.demo.score;

import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ScoreService {
    private final ScoreRepository scoreRepository;

    public ScoreService(ScoreRepository scoreRepository) {
        this.scoreRepository = scoreRepository;
    }

    public List<Score> getAll() {
        return scoreRepository.findAll();
    }

    public ScoreResponse saveAndRank(Score newScore) {
        Score saved = scoreRepository.save(newScore);
        List<Score> topScores = scoreRepository.findTop10ByOrderByScoreDesc();
        long higher = scoreRepository.countByScoreGreaterThan(saved.getScore());
        int rank = (int) higher + 1;
        return new ScoreResponse(topScores, rank);
    }

    public List<Score> getTop10Scores() {
        return scoreRepository.findTop10ByOrderByScoreDesc();
    }
}
