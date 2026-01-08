package com.magicmayhem.score;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping(path="api/scores")
public class ScoreController {
    private final ScoreService scoreService;

    public ScoreController(ScoreService scoreService) {
        this.scoreService = scoreService;
    }

    // return: all scores from the database
    @GetMapping
    public List<Score> getScores() {
        return scoreService.getAll();
    }

    // return: top 10 scores from the database
    @GetMapping("/top10")
    public List<Score> getTop10Scores() {
        return scoreService.getTop10Scores();
    }

    @GetMapping("/top10/{difficulty}")
    public List<Score> getTop10ScoresByDifficulty(
            @PathVariable Difficulty difficulty) {
        return scoreService.getTop10ScoresByDifficulty(difficulty);
    }

    // add new score to the database
    @PostMapping
    public ScoreResponse addNewScore(@RequestBody Score newScore) {
        return scoreService.saveAndRank(newScore);
    }

    // exception handler
    @ExceptionHandler(IllegalArgumentException.class)
    @ResponseStatus(HttpStatus.BAD_REQUEST)
    public String handleIllegalArgumentException(IllegalArgumentException e) {
        return e.getMessage();
    }

}
