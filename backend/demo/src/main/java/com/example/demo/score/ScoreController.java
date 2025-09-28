package com.example.demo.score;

import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.List;

@RestController
@RequestMapping(path="api/scores")
public class ScoreController {
    private final ScoreRepository scoreRepository;

    public ScoreController(ScoreRepository scoreRepository) {
        this.scoreRepository = scoreRepository;
    }

    @GetMapping
    public List<Score> getScores() {
        return scoreRepository.findAll();
    }

    @PostMapping
    public ScoreResponse addNewScore(@RequestBody Score newScore) {
        Score savedScore = scoreRepository.save(newScore);
        List<Score> topScores = scoreRepository.findTop10ByOrderByScoreDesc();

        long higherScores = scoreRepository.countByScoreGreaterThan(savedScore.getScore());
        int rank = (int) higherScores + 1;

        return new ScoreResponse(topScores, rank);
    }

    @GetMapping("/top10")
    public List<Score> getTop10Scores() {
        return scoreRepository.findTop10ByOrderByScoreDesc();
    }

}
