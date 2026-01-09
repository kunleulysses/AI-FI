import { pgTable, text, integer, jsonb, timestamp, boolean, uuid } from 'drizzle-orm/pg-core';

// Items - Procedural artifacts found in the world
export const items = pgTable('items', {
    id: uuid('id').defaultRandom().primaryKey(),
    ownerId: text('owner_id').notNull(), // Player UUID
    type: text('type').notNull(), // 'artifact', 'dust', 'relic'
    name: text('name').notNull(),
    lore: text('lore'), // AI-generated description
    stability: integer('stability').default(100).notNull(), // 0-100, decays over time
    value: integer('value').default(0), // Appraised value
    visuals: jsonb('visuals'), // Color, shape, glitch params
    createdAt: timestamp('created_at').defaultNow(),
    lastTradedAt: timestamp('last_traded_at').defaultNow()
});

// Trade Listings - The Bazaar
export const trades = pgTable('trades', {
    id: uuid('id').defaultRandom().primaryKey(),
    sellerId: text('seller_id').notNull(),
    itemId: uuid('item_id').references(() => items.id).notNull(),
    price: integer('price').notNull(), // In 'Credits' or 'Focus'
    status: text('status').default('active').notNull(), // 'active', 'sold', 'cancelled'
    listedAt: timestamp('listed_at').defaultNow(),
    soldAt: timestamp('sold_at')
});
