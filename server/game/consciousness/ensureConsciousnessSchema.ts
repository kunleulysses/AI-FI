import { db } from '../../db';
import { sql } from 'drizzle-orm';

/**
 * Ensures consciousness_snapshots table exists at runtime.
 * This is a fallback for environments where drizzle-kit push can't run.
 */
export async function ensureConsciousnessSchema(): Promise<void> {
    try {
        console.log('[Consciousness] Ensuring schema exists...');

        // Create table if not exists
        await db.execute(sql`
      CREATE TABLE IF NOT EXISTS consciousness_snapshots (
        id SERIAL PRIMARY KEY,
        breath INTEGER NOT NULL,
        phase TEXT NOT NULL,
        coherence DOUBLE PRECISION NOT NULL,
        projection_type TEXT,
        sigil_integration DOUBLE PRECISION,
        data JSONB NOT NULL,
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      )
    `);

        // Create indexes if not exist
        await db.execute(sql`
      CREATE INDEX IF NOT EXISTS idx_consciousness_snapshots_breath
        ON consciousness_snapshots (breath DESC)
    `);

        await db.execute(sql`
      CREATE INDEX IF NOT EXISTS idx_consciousness_snapshots_created
        ON consciousness_snapshots (created_at DESC)
    `);

        console.log('[Consciousness] ✅ Schema validated');
    } catch (error) {
        console.error('[Consciousness] ⚠️ Schema validation failed:', error);
        // Don't throw - if DB is down, we still want the server to start
    }
}
