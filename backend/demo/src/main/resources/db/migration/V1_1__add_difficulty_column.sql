ALTER TABLE highscores
ADD COLUMN IF NOT EXISTS difficulty VARCHAR(20);

UPDATE highscores
SET difficulty = 'NORMAL'
WHERE difficulty IS NULL;

ALTER TABLE highscores
ALTER COLUMN difficulty SET NOT NULL;