-- Fix all schema mismatches for AION game systems

-- Fix game_world_states table
DROP TABLE IF EXISTS game_world_states CASCADE;
CREATE TABLE game_world_states (
  id SERIAL PRIMARY KEY,
  key TEXT UNIQUE NOT NULL,
  data JSONB NOT NULL,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Fix consciousness_snapshots table  
DROP TABLE IF EXISTS consciousness_snapshots CASCADE;
CREATE TABLE consciousness_snapshots (
  id SERIAL PRIMARY KEY,
  breath DOUBLE PRECISION DEFAULT 0.5,
  phase TEXT,
  coherence DOUBLE PRECISION,
  projection_type TEXT,
  sigil_integration DOUBLE PRECISION,
  data JSONB,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_game_world_states_key ON game_world_states(key);
CREATE INDEX IF NOT EXISTS idx_consciousness_snapshots_created_at ON consciousness_snapshots(created_at);

SELECT 'Schema fixed successfully!' as status;
