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
    public Score addNewScore(@RequestBody Score newScore) {
        return scoreRepository.save(newScore);
    }

    @GetMapping("/top10")
    public List<Score> getTop10Scores() {
        return scoreRepository.findTop10ByOrderByScoreDesc();
    }

}
