#!/usr/bin/env node
/**
 * auto-liquidator.cjs
 *
 * Continuously attempts to sell any remaining positions after market close.
 * Runs until buying power exceeds a configurable threshold.
 */

const PublicClient = require('../services/PublicClient.cjs');

// How often to retry (ms) – after market close we check every 5 min
const CHECK_INTERVAL_MS = 5 * 60 * 1000;
// Target buying power to consider liquidation complete
const BUYING_POWER_TARGET = 5; // $5 is enough to start micro‑trading

async function tryLiquidate() {
    try {
        const account = await PublicClient.getAccount();
        console.log(`[AUTO‑LIQ] Buying Power: $${account.buying_power} – Positions: ${account.positions.length}`);
        if (parseFloat(account.buying_power) >= BUYING_POWER_TARGET) {
            console.log('[AUTO‑LIQ] Target buying power reached – exiting.');
            process.exit(0);
        }
        for (const pos of account.positions) {
            const symbol = pos.instrument.symbol;
            const type = pos.instrument.type;
            const qty = parseFloat(pos.quantity);
            console.log(`[AUTO‑LIQ] Attempting to sell ${symbol} (${type}) – ${qty}`);
            try {
                await PublicClient.placeOrder({
                    symbol,
                    side: 'SELL',
                    quantity: type === 'CRYPTO' ? qty.toFixed(8) : Math.floor(qty),
                    type: 'MARKET',
                    instrumentType: type
                });
                console.log(`[AUTO‑LIQ] ✅ Sold ${symbol}`);
            } catch (e) {
                console.warn(`[AUTO‑LIQ] ❌ Failed to sell ${symbol}: ${e.message}`);
            }
            // Small pause to respect rate limits
            await new Promise(r => setTimeout(r, 300));
        }
    } catch (e) {
        console.error('[AUTO‑LIQ] Unexpected error:', e.message);
    }
}

// Run now, then repeat
(async () => {
    await tryLiquidate();
    setInterval(tryLiquidate, CHECK_INTERVAL_MS);
})();
