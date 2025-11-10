package com.example.demo.score;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import java.util.List;

import static org.mockito.Mockito.*;
import static org.junit.jupiter.api.Assertions.*;

public class ScoreServiceTest {
    private ScoreRepository scoreRepository;
    private ScoreService scoreService;

    @BeforeEach
    void setUp() {
        scoreRepository = mock(ScoreRepository.class);
        scoreService = new ScoreService(scoreRepository);
    }

    @Test
    void shouldSaveValidScoreAndReturnRank() {
        Score score = new Score();
        score.setUsername("Player1");
        score.setScore(100);

        when(scoreRepository.save(score)).thenReturn(score);
        when(scoreRepository.findTop10ByOrderByScoreDesc()).thenReturn(List.of(score));
        when(scoreRepository.countByScoreGreaterThan(score.getScore())).thenReturn(2L);

        ScoreResponse response = scoreService.saveAndRank(score);

        assertNotNull(response);
        assertEquals(3, response.getNewScoreRank()); // because 2 higher scores
        verify(scoreRepository, times(1)).save(score);
    }

    @Test
    void shouldThrowExceptionWhenScoreIsNegative() {
        Score score = new Score();
        score.setUsername("Player1");
        score.setScore(-100);

        assertThrows(IllegalArgumentException.class, () -> scoreService.saveAndRank(score));
    }
    @Test
    void shouldThrowExceptionWhenUsernameIsEmpty() {
        Score score = new Score();
        score.setUsername(" ");
        score.setScore(100);

        assertThrows(IllegalArgumentException.class, () -> scoreService.saveAndRank(score));
    }

    @Test
    void shouldReturnTop10Scores() {
        List<Score> mockScores = List.of(new Score(), new Score());
        when(scoreRepository.findTop10ByOrderByScoreDesc()).thenReturn(mockScores);

        List<Score> result = scoreService.getTop10Scores();

        assertEquals(2, result.size());
        verify(scoreRepository).findTop10ByOrderByScoreDesc();
    }
}
