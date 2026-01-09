-- Add missing tables for AION game systems

-- Game world states table
CREATE TABLE IF NOT EXISTS game_world_states (
  id SERIAL PRIMARY KEY,
  state JSONB NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Consciousness snapshots with breath column
DROP TABLE IF EXISTS consciousness_snapshots CASCADE;
CREATE TABLE consciousness_snapshots (
  id SERIAL PRIMARY KEY,
  kairos JSONB,
  hologram JSONB,
  sigil_dna JSONB,
  breath DOUBLE PRECISION DEFAULT 0.5,
  timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create index on breath column
CREATE INDEX IF NOT EXISTS idx_consciousness_breath ON consciousness_snapshots(breath);

SELECT 'Missing tables added successfully!' as status;
