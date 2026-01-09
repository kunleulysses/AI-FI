-- Add missing created_at column to player_quest_progress
ALTER TABLE player_quest_progress 
ADD COLUMN IF NOT EXISTS created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL;

SELECT 'Added created_at to player_quest_progress' as status;
