const PublicClient = require('./ai-fi/services/PublicClient.cjs');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });

async function scorchedEarthParallel() {
    console.log('⚡ INITIATING PARALLEL SCORCHED EARTH CANCELLATION...');
    try {
        await PublicClient.ensureToken();
        const { execSync } = require('child_process');
        const idsRaw = execSync('grep -h "\\"orderId\\":" /home/macpro/.pm2/logs/*.log | sort -u | sed \'s/.*"orderId": "\\(.*\\)".*/\\1/\' | grep -v "null" | sort -u').toString();
        const ids = idsRaw.split('\n').filter(id => id.length === 36);

        console.log(`🚀 Found ${ids.length} unique IDs to terminate. Using parallelism...`);

        let success = 0;
        let alreadyClosed = 0;
        const CONCURRENCY = 25;

        async function worker(id) {
            try {
                await PublicClient.cancelOrder(id);
                success++;
            } catch (e) {
                alreadyClosed++;
            }
        }

        for (let i = 0; i < ids.length; i += CONCURRENCY) {
            const batch = ids.slice(i, i + CONCURRENCY);
            await Promise.all(batch.map(id => worker(id)));
            if (i % 500 === 0) {
                console.log(`Progress: ${i}/${ids.length} processed. Success: ${success}, Closed: ${alreadyClosed}`);
            }
        }

        console.log(`\n⚡ PARALLEL SCORCHED EARTH COMPLETE!`);
        console.log(`   Terminated: ${success}`);
        console.log(`   Already Closed: ${alreadyClosed}`);

    } catch (e) {
        console.error('Parallel scorched earth failed:', e.message);
    }
}

scorchedEarthParallel();
