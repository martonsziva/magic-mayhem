CREATE TABLE IF NOT EXISTS highscores (
    id BIGSERIAL PRIMARY KEY,
    username VARCHAR(50) NOT NULL,
    score INTEGER NOT NULL,
    difficulty VARCHAR(20),
    created_at TIMESTAMP
);
