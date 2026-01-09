import { sql } from 'drizzle-orm';
import { db } from '../../db';

export async function ensureEconomySchema() {
    console.log('[Economy] 🏦 Verifying schema...');

    try {
        // Items Table
        await db.execute(sql`
            CREATE TABLE IF NOT EXISTS items (
                id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
                owner_id TEXT NOT NULL,
                type TEXT NOT NULL,
                name TEXT NOT NULL,
                lore TEXT,
                stability INTEGER DEFAULT 100 NOT NULL,
                value INTEGER DEFAULT 0,
                visuals JSONB,
                created_at TIMESTAMP DEFAULT NOW(),
                last_traded_at TIMESTAMP DEFAULT NOW()
            );
        `);

        // Trades Table
        await db.execute(sql`
            CREATE TABLE IF NOT EXISTS trades (
                id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
                seller_id TEXT NOT NULL,
                item_id UUID REFERENCES items(id) NOT NULL,
                price INTEGER NOT NULL,
                status TEXT DEFAULT 'active' NOT NULL,
                listed_at TIMESTAMP DEFAULT NOW(),
                sold_at TIMESTAMP
            );
        `);

        console.log('[Economy] ✅ Schema verified.');
    } catch (error) {
        console.error('[Economy] ❌ Schema verification failed:', error);
    }
}
