const PublicClient = require('./ai-fi/services/PublicClient.cjs');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });

async function crawl() {
    console.log('🕵️ Crawling history for AAVE-CRYPTO...');
    try {
        await PublicClient.ensureToken();
        let nextToken = null;
        let found = 0;
        let pages = 0;

        do {
            const h = await PublicClient.getHistory({ pageSize: 500, nextToken });
            pages++;
            const transactions = h.transactions || [];
            const aave = transactions.filter(t => JSON.stringify(t).includes('AAVE'));

            if (aave.length > 0) {
                console.log(`✅ Found ${aave.length} entries on page ${pages}`);
                console.log(JSON.stringify(aave, null, 2));
                found += aave.length;
            }

            nextToken = h.nextToken;
            if (pages % 5 === 0) console.log(`Crawled ${pages * 500} items...`);
            if (found > 0) break; // Found the culprit
        } while (nextToken && pages < 20);

        if (found === 0) console.log('❌ AAVE not found in history.');
    } catch (e) {
        console.error(e.message);
    }
}

crawl();
