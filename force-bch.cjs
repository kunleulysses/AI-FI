const PublicClient = require('./ai-fi/services/PublicClient.cjs');

async function forceLiquidateBCH() {
    try {
        console.log('🔫 FORCE LIQUIDATING BCH...');
        const result = await PublicClient.placeOrder({
            symbol: 'BCH-CRYPTO',
            side: 'SELL',
            quantity: 0.01401605, // Exact amount from previous check
            type: 'MARKET',
            timeInForce: 'DAY'
        });
        console.log('Result:', JSON.stringify(result, null, 2));
    } catch (e) {
        console.log('❌ FAILED:');
        console.log(JSON.stringify(e, null, 2));
        if (e.message) console.log(e.message);
    }
}

forceLiquidateBCH();
