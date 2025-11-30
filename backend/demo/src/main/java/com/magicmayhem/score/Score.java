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
    public Score() {}
    public Score(String username, Integer score) {
        this.username = username;
        this.score = score;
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
}
