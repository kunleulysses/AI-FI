import { pgTable, text, integer, jsonb, timestamp, primaryKey } from 'drizzle-orm/pg-core';

// World Chunks - For persistence of procedurally generated terrain
export const worldChunks = pgTable(
    'world_chunks',
    {
        chunkX: integer('chunk_x').notNull(),
        chunkZ: integer('chunk_z').notNull(),
        biomeId: text('biome_id').notNull(),
        biomeData: jsonb('biome_data'), // Color, roughness, asset rules
        spawnedAssets: jsonb('spawned_assets'), // Array of asset positions/types
        discoveredAt: timestamp('discovered_at').defaultNow(),
        lastVisited: timestamp('last_visited').defaultNow()
    },
    (table) => ({
        pk: primaryKey({ columns: [table.chunkX, table.chunkZ] })
    })
);
