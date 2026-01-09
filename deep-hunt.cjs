const PublicClient = require('./ai-fi/services/PublicClient.cjs');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });

async function deepHunt() {
    console.log('🕵️ Deep Hunting for Ghost Orders...');
    try {
        await PublicClient.ensureToken();

        const endpoints = [
            `/userapigateway/trading/${process.env.PUBLIC_ACCOUNT_ID}/order`,
            `/userapigateway/trading/${process.env.PUBLIC_ACCOUNT_ID}/orders`,
            `/userapigateway/trading/account/orders`,
            `/userapigateway/trading/${process.env.PUBLIC_ACCOUNT_ID}/orders/open`,
            `/userapigateway/trading/${process.env.PUBLIC_ACCOUNT_ID}/orders/pending`
        ];

        for (const endpoint of endpoints) {
            console.log(`\nTrying ${endpoint}...`);
            try {
                const res = await PublicClient.request('GET', endpoint);
                console.log('Response:', JSON.stringify(res, null, 2).slice(0, 500));
            } catch (e) {
                console.log(`Failed: ${e.message}`);
            }
        }

    } catch (e) {
        console.error(e.message);
    }
}

deepHunt();
