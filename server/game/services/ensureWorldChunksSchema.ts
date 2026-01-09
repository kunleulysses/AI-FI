import { db } from '../../db';
import { sql } from 'drizzle-orm';

export async function ensureWorldChunksSchema() {
    console.log('[Migration] Ensuring world_chunks table exists...');

    await db.execute(sql`
    CREATE TABLE IF NOT EXISTS world_chunks (
      chunk_x INTEGER NOT NULL,
      chunk_z INTEGER NOT NULL,
      biome_id TEXT NOT NULL,
      biome_data JSONB,
      spawned_assets JSONB,
      discovered_at TIMESTAMP DEFAULT NOW(),
      last_visited TIMESTAMP DEFAULT NOW(),
      PRIMARY KEY (chunk_x, chunk_z)
    )
  `);

    console.log('[Migration] ✅ world_chunks table ready');
}
