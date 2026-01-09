import { db } from '../../db';
import { sql, eq, lt } from 'drizzle-orm';
import { pgTable, text, timestamp, doublePrecision, jsonb, uuid } from 'drizzle-orm/pg-core';

// Define schema inline for now to avoid circular deps, but it matches the SQL migration
const worldScars = pgTable('world_scars', {
    id: uuid('id').defaultRandom().primaryKey(),
    regionId: text('region_id').notNull(),
    location: jsonb('location').notNull(), // {x, y, z}
    type: text('type').notNull(), // 'chrome_bleed', 'abyssal_burn', 'sigil_etch'
    severity: doublePrecision('severity').notNull().default(0.5),
    createdAt: timestamp('created_at').defaultNow(),
    expiresAt: timestamp('expires_at')
});

export interface Scar {
    id: string;
    regionId: string;
    location: { x: number; y: number; z: number };
    type: 'chrome_bleed' | 'abyssal_burn' | 'sigil_etch';
    severity: number;
}

export class ReactiveGeometryService {

    async recordScar(regionId: string, location: { x: number; y: number; z: number }, type: string, severity: number = 0.5) {
        try {
            // 1. Persist to Database
            const [scar] = await db.insert(worldScars).values({
                regionId,
                location,
                type,
                severity,
                expiresAt: new Date(Date.now() + 1000 * 60 * 60 * 24) // Scars last 24 hours
            }).returning();

            console.log(`[ReactiveGeometry] 🩸 World Scarred: ${type} at ${JSON.stringify(location)}`);
            return scar;
        } catch (error) {
            console.error('[ReactiveGeometry] Failed to record scar:', error);
            return null;
        }
    }

    async getActiveScars(regionId: string): Promise<Scar[]> {
        try {
            const scars = await db.select()
                .from(worldScars)
                .where(eq(worldScars.regionId, regionId));

            return scars.map(s => ({
                id: s.id,
                regionId: s.regionId,
                location: s.location as { x: number; y: number; z: number },
                type: s.type as any,
                severity: s.severity
            }));
        } catch (error) {
            console.error('[ReactiveGeometry] Failed to fetch scars:', error);
            return [];
        }
    }

    async healScars() {
        // Remove expired scars
        try {
            await db.delete(worldScars).where(lt(worldScars.expiresAt, new Date()));
            console.log('[ReactiveGeometry] 🌱 The world heals some of its wounds.');
        } catch (error) {
            console.error('[ReactiveGeometry] Healing failed:', error);
        }
    }
}

export const reactiveGeometryService = new ReactiveGeometryService();
