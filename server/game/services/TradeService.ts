
import { db } from '../../db';
import { items, trades, users } from '../../../shared/schema';
import { eq } from 'drizzle-orm';
import { entropyService } from './EntropyService';

export class TradeService {

    async sellItem(playerId: string, itemId: string): Promise<{ success: boolean, value: number, message: string }> {
        // 1. Verify Ownership
        const [item] = await db.select().from(items).where(eq(items.id, itemId));

        if (!item || item.ownerId !== playerId) {
            return { success: false, value: 0, message: "You don't own this item." };
        }

        // 2. Appraise (Get current market value based on Zeitgeist)
        const value = await entropyService.appraiseItem(itemId);

        if (value <= 0) {
            return { success: false, value: 0, message: "The Bazaar refuses this item." };
        }

        // 3. Transaction (Real Currency)
        // Find the user associated with this player ID
        const [user] = await db.select().from(users).where(eq(users.gamePlayerId, playerId));

        if (user) {
            await db.update(users)
                .set({ credits: user.credits + value })
                .where(eq(users.id, user.id));
            console.log(`[Trade] 💰 User ${user.username} (Player ${playerId}) sold ${item.name} for ${value} credits. New Balance: ${user.credits + value}`);
        } else {
            console.warn(`[Trade] ⚠️ Player ${playerId} has no linked User account. Credits lost to the void.`);
        }

        // 4. Archive/Delete Item
        // We'll delete it to simulate "selling" it to the void
        await db.delete(items).where(eq(items.id, itemId));

        // 5. Record Trade History
        await db.insert(trades).values({
            buyerId: 'THE_BAZAAR',
            sellerId: playerId,
            itemId: itemId,
            price: value,
            status: 'completed'
        });

        return { success: true, value, message: `Sold ${item.name} for ${value} credits.` };
    }
}

export const tradeService = new TradeService();
