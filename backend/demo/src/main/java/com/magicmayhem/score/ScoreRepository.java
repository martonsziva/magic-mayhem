package com.magicmayhem.score;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ScoreRepository extends JpaRepository<Score, Long> {
    //fetch the top 10 scores in descending order
    List<Score> findTop10ByOrderByScoreDesc();
    // return: number of scores greater than the argument (Integer score)
    long countByScoreGreaterThan(Integer score);
    long countByDifficultyAndScoreGreaterThan(Difficulty difficulty, Integer score);
    List<Score> findTop10ByDifficultyOrderByScoreDesc(Difficulty difficulty);
}
