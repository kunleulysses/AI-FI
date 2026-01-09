import { db } from '../../db';
import { sql } from 'drizzle-orm';

/**
 * Ensures quest-consciousness schema exists at runtime.
 */
export async function ensureQuestConsciousnessSchema(): Promise<void> {
    try {
        console.log('[Quest-Consciousness] Ensuring schema exists...');

        // Create quest_unlock_requirements table
        await db.execute(sql`
      CREATE TABLE IF NOT EXISTS quest_unlock_requirements (
        id SERIAL PRIMARY KEY,
        quest_id TEXT NOT NULL REFERENCES quest_definitions(id),
        min_hologram_fidelity DOUBLE PRECISION,
        min_sigil_integration DOUBLE PRECISION,
        min_memory_coherence DOUBLE PRECISION,
        required_breath_phase TEXT,
        min_breath INTEGER,
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      )
    `);

        // Create player_quest_progress table
        await db.execute(sql`
      CREATE TABLE IF NOT EXISTS player_quest_progress (
        id SERIAL PRIMARY KEY,
        player_id TEXT NOT NULL,
        quest_id TEXT NOT NULL REFERENCES quest_definitions(id),
        status TEXT NOT NULL,
        objectives JSONB NOT NULL,
        unlocked_at TIMESTAMPTZ,
        completed_at TIMESTAMPTZ,
        consciousness_snapshot JSONB,
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      )
    `);

        // Create indexes
        await db.execute(sql`
      CREATE INDEX IF NOT EXISTS idx_quest_unlock_requirements_quest_id
        ON quest_unlock_requirements (quest_id)
    `);

        await db.execute(sql`
      CREATE INDEX IF NOT EXISTS idx_player_quest_progress_player_id
        ON player_quest_progress (player_id)
    `);

        await db.execute(sql`
      CREATE INDEX IF NOT EXISTS idx_player_quest_progress_status
        ON player_quest_progress (status)
    `);

        console.log('[Quest-Consciousness] ✅ Schema validated');
    } catch (error) {
        console.error('[Quest-Consciousness] ⚠️ Schema validation failed:', error);
    }
}
