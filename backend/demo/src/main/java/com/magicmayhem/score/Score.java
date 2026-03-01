package com.magicmayhem.score;

import jakarta.persistence.*;

@Entity
@Table(name = "highscores")
public class Score {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String username;
    private Integer score;

    @Enumerated(EnumType.STRING)
    private Difficulty difficulty;

    public Score() {}
    public Score(String username, Integer score, Difficulty difficulty) {
        this.username = username;
        this.score = score;
        this.difficulty = difficulty;
    }

    //getters, setters
    public String getUsername() {
        return username;
    }

    public void setUsername(String username) {
        this.username = username;
    }

    public Integer getScore() {
        return score;
    }

    public void setScore(Integer score) {
        this.score = score;
    }

    public Difficulty getDifficulty() {
        return difficulty;
    }

    public void setDifficulty(Difficulty difficulty) {
        this.difficulty = difficulty;
    }
}
