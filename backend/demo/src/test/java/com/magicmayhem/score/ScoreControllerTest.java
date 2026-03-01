package com.magicmayhem.score;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;

import java.util.List;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;
import static org.springframework.http.MediaType.APPLICATION_JSON;

@WebMvcTest(ScoreController.class)
class ScoreControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockitoBean
    private ScoreService scoreService;

    @Test
    void getScores_shouldReturnAllScores() throws Exception {
        List<Score> scores = List.of(
                new Score("Alice", 100, Difficulty.EASY),
                new Score("Bob", 200, Difficulty.HARD)
        );
        when(scoreService.getAll()).thenReturn(scores);

        mockMvc.perform(get("/api/scores"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].username").value("Alice"))
                .andExpect(jsonPath("$[0].score").value(100))
                .andExpect(jsonPath("$[1].username").value("Bob"))
                .andExpect(jsonPath("$[1].score").value(200));
    }

    @Test
    void getTop10Scores_shouldReturnTop10() throws Exception {
        List<Score> scores = List.of(new Score("TopPlayer", 999, Difficulty.IMPOSSIBLE));
        when(scoreService.getTop10Scores()).thenReturn(scores);

        mockMvc.perform(get("/api/scores/top10"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].username").value("TopPlayer"))
                .andExpect(jsonPath("$[0].score").value(999));
    }

    @Test
    void addNewScore_shouldReturnScoreResponse() throws Exception {
        Score newScore = new Score("Alice", 100, Difficulty.EASY);
        ScoreResponse response = new ScoreResponse(List.of(newScore), 5);
        when(scoreService.saveAndRank(any(Score.class))).thenReturn(response);

        String json = """
            {"username":"Alice","score":100}
        """;

        mockMvc.perform(post("/api/scores")
                        .contentType(APPLICATION_JSON)
                        .content(json))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.newScoreRank").value(5))
                .andExpect(jsonPath("$.topScores[0].username").value("Alice"))
                .andExpect(jsonPath("$.topScores[0].score").value(100));
    }

    @Test
    void handleIllegalArgumentException_shouldReturnBadRequest() throws Exception {
        when(scoreService.getAll()).thenThrow(new IllegalArgumentException("Invalid data"));

        mockMvc.perform(get("/api/scores"))
                .andExpect(status().isBadRequest())
                .andExpect(content().string("Invalid data"));
    }
}