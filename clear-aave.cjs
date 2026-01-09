const PublicClient = require('./ai-fi/services/PublicClient.cjs');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });

async function clearAave() {
    console.log('⚡ Attempting to FORCE SELL AAVE-CRYPTO to clear ghost orders...');
    try {
        const account = await PublicClient.getAccount();
        const pos = account.positions.find(p => p.symbol === 'AAVE-CRYPTO' || p.instrument?.symbol === 'AAVE-CRYPTO');
        if (!pos) {
            console.log('No AAVE-CRYPTO position found.');
            return;
        }

        console.log(`Selling ${pos.quantity} AAVE-CRYPTO...`);
        const result = await PublicClient.placeOrder({
            symbol: 'AAVE-CRYPTO',
            side: 'SELL',
            quantity: String(pos.quantity),
            type: 'MARKET',
            instrumentType: 'CRYPTO'
        });
        console.log('Result:', JSON.stringify(result, null, 2));
    } catch (e) {
        console.error('Failed:', e.message);
    }
}

clearAave();
