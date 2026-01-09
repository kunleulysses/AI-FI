import { sql } from 'drizzle-orm';
import { db } from '../../db';

export async function ensureReferralSchema() {
  console.log('[Referral] 🔗 Ensuring referral schema exists...');
  try {
    await db.execute(sql`
      CREATE TABLE IF NOT EXISTS referral_codes (
        code TEXT PRIMARY KEY,
        reward_credits INTEGER NOT NULL DEFAULT 1000,
        description TEXT,
        is_active BOOLEAN NOT NULL DEFAULT TRUE,
        max_uses INTEGER,
        uses INTEGER NOT NULL DEFAULT 0,
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      )
    `);

    await db.execute(sql`
      CREATE TABLE IF NOT EXISTS referral_claims (
        id SERIAL PRIMARY KEY,
        player_id TEXT NOT NULL,
        code TEXT NOT NULL REFERENCES referral_codes(code),
        reward_credits INTEGER NOT NULL,
        claimed_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        notes TEXT
      )
    `);

    await db.execute(sql`
      CREATE INDEX IF NOT EXISTS idx_referral_claims_player
        ON referral_claims (player_id)
    `);

    await db.execute(sql`
      CREATE INDEX IF NOT EXISTS idx_referral_claims_code
        ON referral_claims (code)
    `);

    console.log('[Referral] ✅ Schema verified.');
  } catch (error) {
    console.error('[Referral] ❌ Failed to ensure referral schema:', error);
  }
}
