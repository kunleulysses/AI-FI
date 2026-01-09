const PublicClient = require('./ai-fi/services/PublicClient.cjs');
const path = require('path');
const fs = require('fs');
require('dotenv').config({ path: path.join(__dirname, '.env') });

async function scorchedEarth() {
    console.log('🔥 INITIATING SCORCHED EARTH CANCELLATION...');
    try {
        await PublicClient.ensureToken();

        // Use the list of IDs from the grep earlier
        // I will re-run the grep within node to be safe
        const { execSync } = require('child_process');
        const idsRaw = execSync('grep -h "\\"orderId\\":" /home/macpro/.pm2/logs/*.log | sort -u | sed \'s/.*"orderId": "\\(.*\\)".*/\\1/\' | grep -v "null" | sort -u').toString();
        const ids = idsRaw.split('\n').filter(id => id.length === 36);

        console.log(`🚀 Found ${ids.size || ids.length} unique IDs to terminate.`);

        let success = 0;
        let fail = 0;
        let alreadyClosed = 0;

        for (const id of ids) {
            try {
                const res = await PublicClient.cancelOrder(id);
                console.log(`✅ TERMINATED: ${id}`);
                success++;
            } catch (e) {
                if (e.message.includes('400') || e.message.includes('404')) {
                    alreadyClosed++;
                    if (alreadyClosed % 100 === 0) console.log(`Progress: ${alreadyClosed} already closed, ${success} terminated...`);
                } else {
                    fail++;
                    console.error(`❌ Error on ${id}: ${e.message}`);
                }
            }
        }

        console.log(`\n🔥 SCORCHED EARTH COMPLETE!`);
        console.log(`   Terminated: ${success}`);
        console.log(`   Already Closed/Missing: ${alreadyClosed}`);
        console.log(`   Unexpected Fails: ${fail}`);

    } catch (e) {
        console.error('Scorched earth failed:', e.message);
    }
}

scorchedEarth();
