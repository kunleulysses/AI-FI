const PublicClient = require('./ai-fi/services/PublicClient.cjs');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });

async function bruteForceCancel() {
    console.log('🔨 Starting Corrected Brute Force Cancellation...');
    try {
        await PublicClient.ensureToken();
        let ids = new Set();
        let nextToken = null;

        for (let i = 0; i < 20; i++) {
            console.log(`Scanning page ${i + 1}...`);
            const response = await PublicClient.getHistory({ pageSize: 50, nextToken });
            const entries = response.transactions || response.history || [];
            if (entries.length === 0) break;

            entries.forEach(h => {
                if (h.id) ids.add(h.id);
                if (h.orderId) ids.add(h.orderId);
                // Also search for order IDs in description if any
                const match = (h.description || '').match(/[0-9a-f-]{36}/);
                if (match) ids.add(match[0]);
            });

            nextToken = response.nextToken;
            if (!nextToken) break;
        }

        console.log(`🔍 Collected ${ids.size} potential IDs. Attempting cancellation...`);
        let success = 0;
        let fail = 0;

        for (const id of ids) {
            try {
                // Try DELETE on various ID-based endpoints
                await PublicClient.cancelOrder(id);
                console.log(`✅ DISMISSED: ${id}`);
                success++;
            } catch (e) {
                fail++;
                if (fail % 100 === 0) console.log(`Progress: ${fail} fails, ${success} successes...`);
            }
        }

        console.log(`\nDONE. Successes: ${success}, Failures: ${fail}`);

    } catch (e) {
        console.error('Brute force failed:', e.message);
    }
}

bruteForceCancel();
