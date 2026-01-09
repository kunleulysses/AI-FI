const PublicClient = require('./ai-fi/services/PublicClient.cjs');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });

async function testSell() {
    console.log('🧪 Testing MARKET SELL of UNI-CRYPTO to check for global block...');
    try {
        const account = await PublicClient.getAccount();
        const pos = account.positions.find(p => p.symbol === 'UNI-CRYPTO' || p.instrument?.symbol === 'UNI-CRYPTO');
        if (!pos) {
            console.log('No UNI-CRYPTO position found.');
            return;
        }

        console.log(`Selling ${pos.quantity} UNI-CRYPTO...`);
        const result = await PublicClient.placeOrder({
            symbol: 'UNI-CRYPTO',
            side: 'SELL',
            quantity: String(pos.quantity),
            type: 'MARKET',
            instrumentType: 'CRYPTO'
        });
        console.log('✅ Success! Global block is NOT present for market sells.');
        console.log('Result:', JSON.stringify(result, null, 2));
    } catch (e) {
        console.error('❌ Failed:', e.message);
    }
}

testSell();
