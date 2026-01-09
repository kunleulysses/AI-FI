const PublicClient = require('./ai-fi/services/PublicClient.cjs');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });

async function exhaustiveProbe() {
    console.log('🚀 Initiating Exhaustive API Probe...');
    try {
        await PublicClient.ensureToken();
        const accountId = process.env.PUBLIC_ACCOUNT_ID;

        const endpoints = [
            `/userapigateway/trading/${accountId}/orders?state=WORKING`,
            `/userapigateway/trading/${accountId}/orders?state=OPEN`,
            `/userapigateway/trading/${accountId}/orders?status=WORKING`,
            `/userapigateway/trading/${accountId}/orders?status=PENDING`,
            `/userapigateway/trading/${accountId}/orders?status=ACCEPTED`,
            `/userapigateway/trading/${accountId}/orders?type=STOP`,
            `/userapigateway/trading/${accountId}/orders?type=LIMIT`,
            `/userapigateway/trading/${accountId}/working-orders`,
            `/userapigateway/trading/${accountId}/active-orders`,
            `/userapigateway/trading/orders`, // Global orders
            `/userapigateway/trading/history?type=ORDER`
        ];

        for (const endpoint of endpoints) {
            console.log(`\n--- PROBING: ${endpoint} ---`);
            try {
                const res = await PublicClient.request('GET', endpoint);
                console.log(`Success! Count: ${Array.isArray(res) ? res.length : (res.orders ? res.orders.length : 'N/A')}`);
                if (JSON.stringify(res).includes('AAVE')) {
                    console.log('🚩 FOUND AAVE REFERENCE!');
                    console.log(JSON.stringify(res, null, 2));
                } else if (Array.isArray(res) && res.length > 0) {
                    console.log(JSON.stringify(res, null, 2).slice(0, 500));
                } else if (typeof res === 'object') {
                    console.log(JSON.stringify(res, null, 2).slice(0, 500));
                }
            } catch (e) {
                console.log(`Result: ${e.message.includes('404') ? '404 Not Found' : e.message}`);
            }
        }

    } catch (e) {
        console.error(e.message);
    }
}

exhaustiveProbe();
