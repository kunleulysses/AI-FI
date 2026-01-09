const PublicClient = require('./ai-fi/services/PublicClient.cjs');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });

async function deepScan() {
    console.log('🕵️ Deep Scanning History for AAVE-CRYPTO...');
    try {
        await PublicClient.ensureToken();
        let allHistory = [];
        let nextToken = null;
        let found = false;

        // Scan up to 10 pages of history
        for (let i = 0; i < 10; i++) {
            console.log(`Scanning page ${i + 1}...`);
            const response = await PublicClient.getHistory({ pageSize: 50, nextToken });
            const entries = response.history || response.entries || (Array.isArray(response) ? response : []);

            if (entries.length === 0) break;

            const aaveEntries = entries.filter(h => JSON.stringify(h).includes('AAVE'));
            if (aaveEntries.length > 0) {
                console.log(`✅ Found ${aaveEntries.length} AAVE entries on page ${i + 1}`);
                console.log(JSON.stringify(aaveEntries, null, 2));
                found = true;
            }

            allHistory = allHistory.concat(entries);
            nextToken = response.nextToken;
            if (!nextToken) break;
        }

        if (!found) {
            console.log('❌ No AAVE entries found in the last 500 history items.');
        }

    } catch (e) {
        console.error('Scan failed:', e.message);
    }
}

deepScan();
