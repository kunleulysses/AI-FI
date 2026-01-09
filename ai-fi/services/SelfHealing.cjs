const fs = require('fs');
const path = require('path');
const readline = require('readline');
const PublicClient = require('./PublicClient.cjs');

/**
 * SelfHealing.cjs
 * 
 * Autonomous mechanism to recover from critical broker-side synchronization errors.
 * Specifically deals with "Ghost Orders" - orders that exist on the broker but
 * are invisible to the API, causing account deadlocks.
 */
class SelfHealing {
    constructor() {
        this.historyFile = path.join(__dirname, '../../data/order_history.jsonl');
    }

    /**
     * Attempt to resolve a "Ghost Order" deadlock for a specific symbol.
     * Reads local order history and shotgun-cancels all recent orders for that symbol.
     * 
     * @param {string} symbol - The symbol blocked by a ghost order (e.g. 'BTC-CRYPTO')
     */
    async solveGhostOrder(symbol) {
        console.log(`🚑 [SelfHealing] ACTIVATING PROTOCOL: Ghost Order Resolution for ${symbol}`);

        if (!fs.existsSync(this.historyFile)) {
            console.error('❌ [SelfHealing] No order history found. Cannot resolve.');
            return false;
        }

        // 1. Read history file (reversed) to find recent orders
        const candidates = await this.findRecentOrders(symbol);

        if (candidates.length === 0) {
            console.warn(`⚠️ [SelfHealing] No local record of orders for ${symbol}.`);
            return false;
        }

        console.log(`🔍 [SelfHealing] Found ${candidates.length} candidate IDs locally.`);

        // 2. Shotgun Cancel
        let resolved = false;
        let cancelledCount = 0;

        for (const orderId of candidates) {
            try {
                // We use a "blind cancel" approach
                console.log(`   💉 Injecting Cure: Cancelling ${orderId.substr(0, 8)}...`);
                await PublicClient.cancelOrder(orderId);
                console.log(`   ✅ CURE SUCCESSFUL: Order existed and was cancelled.`);
                resolved = true;
                cancelledCount++;
            } catch (e) {
                // If it fails with 404, it means that ID wasn't the ghost.
                // If it succeeds or fails with "already terminal", we might have hit it.
                if (e.message && e.message.includes("404")) {
                    // Normal, this wasn't the ghost
                } else {
                    console.log(`   ⚠️ Cancel result: ${e.message}`);
                }
            }
            // Rate limit preservation
            await new Promise(r => setTimeout(r, 250));
        }

        console.log(`🏁 [SelfHealing] Protocol Complete. Cancelled ${cancelledCount} orders.`);
        return resolved;
    }

    /**
     * Read the last N lines of the history file to find relevant orders.
     */
    async findRecentOrders(symbol, limit = 100) {
        const candidates = [];
        const normalize = s => s.replace('-CRYPTO', '').toUpperCase();
        const target = normalize(symbol);

        const fileStream = fs.createReadStream(this.historyFile);
        const rl = readline.createInterface({
            input: fileStream,
            crlfDelay: Infinity
        });

        const lines = [];
        for await (const line of rl) {
            lines.push(line);
            // Keep memory low, but we need to read whole file to reverse it effectively 
            // without complex seek logic. For <100MB logs this is fine.
        }

        // Process in reverse (newest first)
        for (let i = lines.length - 1; i >= 0; i--) {
            try {
                const entry = JSON.parse(lines[i]);
                if (normalize(entry.symbol) === target) {
                    candidates.push(entry.orderId);
                }
                if (candidates.length >= limit) break;
            } catch (e) {
                // Skip malformed lines
            }
        }

        return candidates;
    }
}

module.exports = new SelfHealing();
