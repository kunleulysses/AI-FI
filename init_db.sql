-- AION Database Schema Migration
-- This creates all necessary tables for the AION game

-- Users table
CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  username TEXT UNIQUE NOT NULL,
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  credits INTEGER DEFAULT 0 NOT NULL,
  game_player_id TEXT UNIQUE
);

-- Conversations table  
CREATE TABLE IF NOT EXISTS conversations (
  id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id),
  user_message TEXT NOT NULL,
  flappy_response TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Conversation memories table
CREATE TABLE IF NOT EXISTS "conversationMemories" (
  id SERIAL PRIMARY KEY,
  "userId" INTEGER NOT NULL REFERENCES users(id),
  content TEXT NOT NULL,
  embedding_vector DOUBLE PRECISION[],
  metadata JSONB,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Quest definitions
CREATE TABLE IF NOT EXISTS quest_definitions (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  objectives JSONB,
  rewards JSONB,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Player quest progress
CREATE TABLE IF NOT EXISTS player_quest_progress (
  id SERIAL PRIMARY KEY,
  player_id TEXT NOT NULL,
  quest_id TEXT NOT NULL REFERENCES quest_definitions(id),
  status TEXT DEFAULT 'active',
  objectives JSONB,
  unlocked_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  completed_at TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  consciousness_snapshot JSONB
);

-- Items table
CREATE TABLE IF NOT EXISTS items (
  id SERIAL PRIMARY KEY,
  player_id TEXT NOT NULL,
  name TEXT NOT NULL,
  lore TEXT,
  visuals JSONB,
  mechanics JSONB,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Trades table
CREATE TABLE IF NOT EXISTS trades (
  id SERIAL PRIMARY KEY,
  player_id TEXT NOT NULL,
  item_id INTEGER NOT NULL REFERENCES items(id),
  price INTEGER NOT NULL,
  world_zeitgeist JSONB,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Art assets
CREATE TABLE IF NOT EXISTS art_assets (
  id SERIAL PRIMARY KEY,
  type TEXT NOT NULL,
  prompt TEXT,
  url TEXT,
  region_id TEXT,
  status TEXT DEFAULT 'pending',
  metadata JSONB,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Regional visual profiles
CREATE TABLE IF NOT EXISTS region_visual_profiles (
  id SERIAL PRIMARY KEY,
  region_id TEXT UNIQUE NOT NULL,
  skybox_asset_id INTEGER REFERENCES art_assets(id),
  terrain_texture_id INTEGER REFERENCES art_assets(id),
  ambient_palette JSONB,
  last_updated TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- World chunks
CREATE TABLE IF NOT EXISTS world_chunks (
  id SERIAL PRIMARY KEY,
  chunk_x INTEGER NOT NULL,
  chunk_z INTEGER NOT NULL,
  biome_id TEXT,
  biome_data JSONB,
  spawned_assets JSONB,
  last_visited TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(chunk_x, chunk_z)
);

-- Consciousness snapshots
CREATE TABLE IF NOT EXISTS consciousness_snapshots (
  id SERIAL PRIMARY KEY,
  kairos JSONB,
  hologram JSONB,
  sigil_dna JSONB,
  timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Player alignment scores
CREATE TABLE IF NOT EXISTS player_alignments (
  id SERIAL PRIMARY KEY,
  player_id TEXT NOT NULL,
  current_id TEXT NOT NULL,
  score INTEGER DEFAULT 0,
  UNIQUE(player_id, current_id)
);

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_conversations_user_id ON conversations(user_id);
CREATE INDEX IF NOT EXISTS idx_conversation_memories_user_id ON "conversationMemories"("userId");
CREATE INDEX IF NOT EXISTS idx_player_quest_progress_player_id ON player_quest_progress(player_id);
CREATE INDEX IF NOT EXISTS idx_items_player_id ON items(player_id);
CREATE INDEX IF NOT EXISTS idx_trades_player_id ON trades(player_id);
CREATE INDEX IF NOT EXISTS idx_world_chunks_coords ON world_chunks(chunk_x, chunk_z);

-- Success message
SELECT 'AION Database Schema Created Successfully!' as status;
