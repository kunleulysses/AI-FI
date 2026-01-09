const PublicClient = require('./ai-fi/services/PublicClient.cjs');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });

async function cancelAllProbe() {
    console.log('🚀 Attempting Global Cancel Probe...');
    try {
        await PublicClient.ensureToken();
        const accountId = process.env.PUBLIC_ACCOUNT_ID;

        const endpoints = [
            { method: 'DELETE', path: `/userapigateway/trading/${accountId}/orders` },
            { method: 'POST', path: `/userapigateway/trading/${accountId}/orders/cancel-all` },
            { method: 'POST', path: `/userapigateway/trading/${accountId}/cancel-orders` },
            { method: 'POST', path: `/userapigateway/trading/${accountId}/orders/bulk-cancel` },
            { method: 'DELETE', path: `/userapigateway/trading/${accountId}/order/all` }
        ];

        for (const ep of endpoints) {
            console.log(`\n--- TRYING: ${ep.method} ${ep.path} ---`);
            try {
                const res = await PublicClient.request(ep.method, ep.path);
                console.log('✅ RESPONSE:', JSON.stringify(res, null, 2));
            } catch (e) {
                console.log(`❌ Result: ${e.message.includes('404') ? '404' : e.message}`);
            }
        }

    } catch (e) {
        console.error(e.message);
    }
}

cancelAllProbe();
