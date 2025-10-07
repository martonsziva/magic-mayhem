package com.example.demo.score;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.List;

@RestController
@RequestMapping(path="api/scores")
public class ScoreController {
    private final ScoreService scoreService;

    public ScoreController(ScoreService scoreService) {
        this.scoreService = scoreService;
    }

    @GetMapping
    public List<Score> getScores() {
        return scoreService.getAll();
    }

    @GetMapping("/top10")
    public List<Score> getTop10Scores() {
        return scoreService.getTop10Scores();
    }

    @PostMapping
    public ScoreResponse addNewScore(@RequestBody Score newScore) {
        return scoreService.saveAndRank(newScore);
    }

    @ExceptionHandler(IllegalArgumentException.class)
    @ResponseStatus(HttpStatus.BAD_REQUEST)
    public String handleIllegalArgumentException(IllegalArgumentException e) {
        return e.getMessage();
    }

}
