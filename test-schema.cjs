const PublicClient = require('./ai-fi/services/PublicClient.cjs');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });
const crypto = require('crypto');

async function testSchema() {
    console.log('🧪 Testing Public.com API BUY MARKET Schemas...');

    const testSymbol = 'DOGE-CRYPTO';
    const amount = '1.00'; // $1.00

    const variations = [
        {
            name: 'BUY MARKET with Nested Amount',
            payload: {
                symbol: testSymbol,
                side: 'BUY',
                type: 'MARKET',
                timeInForce: 'DAY',
                amount: { amount, type: 'CASH' }
            }
        },
        {
            name: 'BUY MARKET with Top-Level Amount',
            payload: {
                symbol: testSymbol,
                side: 'BUY',
                type: 'MARKET',
                timeInForce: 'DAY',
                amount: amount
            }
        }
    ];

    for (const v of variations) {
        console.log(`\nTesting ${v.name}...`);
        try {
            const orderId = crypto.randomUUID();
            const payload = {
                orderId,
                instrument: { symbol: testSymbol, type: 'CRYPTO' },
                orderSide: v.payload.side,
                orderType: v.payload.type,
                expiration: { timeInForce: v.payload.timeInForce }
            };
            if (v.payload.amount) payload.amount = v.payload.amount;

            console.log('Payload:', JSON.stringify(payload, null, 2));
            const response = await PublicClient.request('POST', `/userapigateway/trading/${process.env.PUBLIC_ACCOUNT_ID}/order`, payload);
            console.log(`✅ Success! Response:`, response);
        } catch (e) {
            console.log(`❌ Failed: ${e.message}`);
        }
    }
}

testSchema().catch(console.error);
