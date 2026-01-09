import { db } from '../../db';
import { sql } from 'drizzle-orm';

export async function ensureCurrentsSchema() {
  try {
    console.log('[Currents] Ensuring alignment schema exists...');
    await db.execute(sql`
      CREATE TABLE IF NOT EXISTS player_current_alignment (
        id SERIAL PRIMARY KEY,
        player_id TEXT NOT NULL,
        current_id TEXT NOT NULL,
        score DOUBLE PRECISION DEFAULT 0,
        updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      )
    `);
    await db.execute(sql`
      CREATE UNIQUE INDEX IF NOT EXISTS idx_alignment_player_current
        ON player_current_alignment (player_id, current_id)
    `);
    console.log('[Currents] ✅ Alignment schema ready');
  } catch (error) {
    console.error('[Currents] ⚠️ Failed to ensure alignment schema:', error);
  }
}
