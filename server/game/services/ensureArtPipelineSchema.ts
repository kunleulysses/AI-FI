import { db } from '../../db';
import { sql } from 'drizzle-orm';

export async function ensureArtPipelineSchema() {
    console.log('[Schema] Ensuring Art Pipeline tables exist...');

    try {
        // art_assets
        await db.execute(sql`
      CREATE TABLE IF NOT EXISTS art_assets (
        id text PRIMARY KEY,
        type text NOT NULL,
        region_id text NOT NULL,
        mode text NOT NULL,
        url text NOT NULL,
        prompt text NOT NULL,
        metadata jsonb,
        status text NOT NULL,
        created_at timestamp NOT NULL DEFAULT now()
      );
    `);

        // region_visual_profiles
        await db.execute(sql`
      CREATE TABLE IF NOT EXISTS region_visual_profiles (
        region_id text PRIMARY KEY,
        skybox_asset_id text,
        terrain_texture_id text,
        sigil_decal_id text,
        ambient_palette jsonb,
        updated_at timestamp NOT NULL DEFAULT now()
      );
    `);

        // art_update_plans
        await db.execute(sql`
      CREATE TABLE IF NOT EXISTS art_update_plans (
        id serial PRIMARY KEY,
        region_id text NOT NULL,
        target_mode text NOT NULL,
        reason text NOT NULL,
        plan jsonb NOT NULL,
        status text NOT NULL,
        created_at timestamp NOT NULL DEFAULT now()
      );
    `);

        console.log('[Schema] ✅ Art Pipeline tables verified');
    } catch (error) {
        console.error('[Schema] ❌ Failed to ensure Art Pipeline tables:', error);
        throw error;
    }
}
