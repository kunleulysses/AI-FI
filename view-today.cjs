const PublicClient = require('./ai-fi/services/PublicClient.cjs');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });

async function viewToday() {
    console.log('📅 Fetching today\'s transactions...');
    try {
        await PublicClient.ensureToken();
        let nextToken = null;
        let all = [];
        let pages = 0;

        do {
            const h = await PublicClient.getHistory({ pageSize: 500, nextToken });
            all = all.concat(h.transactions || []);
            nextToken = h.nextToken;
            pages++;
        } while (nextToken && pages < 10);

        // Filter for today's date (Dec 23 - using string search since dates are strings)
        const today = all.filter(t => t.timestamp && t.timestamp.startsWith('2025-12-23'));

        // Sort descending
        today.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));

        console.log(`✅ Found ${today.length} transactions for today.`);
        today.forEach(t => {
            console.log(`[${t.timestamp}] ${t.id} - ${t.type}/${t.subType} - ${t.description} (${t.symbol})`);
        });

    } catch (e) {
        console.error(e.message);
    }
}

viewToday();
