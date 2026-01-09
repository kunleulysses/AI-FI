const PublicClient = require('./ai-fi/services/PublicClient.cjs');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });

async function auditAccount() {
    console.log('🔍 Auditing Public.com Account...');
    try {
        const account = await PublicClient.getAccount();
        console.log('--- ORDERS ---');
        console.log(JSON.stringify(account.orders, null, 2));

        console.log('\n--- RECENT HISTORY ---');
        const historyResp = await PublicClient.getHistory({ limit: 50 });
        const history = historyResp.history || historyResp.entries || (Array.isArray(historyResp) ? historyResp : []);

        console.log('Finding AAVE in history...');
        const aaveHistory = history.filter(h => JSON.stringify(h).includes('AAVE'));
        console.log(JSON.stringify(aaveHistory, null, 2));

        console.log('\n--- ALL PENDING/OPEN ORDERS IN HISTORY ---');
        const pending = history.filter(h => ['OPEN', 'PENDING', 'WORKING', 'ACCEPTED', 'SUBMITTED', 'NEW'].includes((h.status || h.state || '').toUpperCase()));
        console.log(JSON.stringify(pending, null, 2));

    } catch (e) {
        console.error('Audit failed:', e.message);
    }
}

auditAccount();
