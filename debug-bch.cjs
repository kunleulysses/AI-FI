const PublicClient = require('./ai-fi/services/PublicClient.cjs');

async function checkBCH() {
    try {
        console.log('🔍 Checking BCH Position...');
        const account = await PublicClient.getAccount();
        const bch = account.positions.find(p => p.symbol === 'BCH-CRYPTO' || p.instrument.symbol === 'BCH-CRYPTO');

        if (bch) {
            console.log('✅ BCH Position Found:');
            console.log(JSON.stringify(bch, null, 2));

            // Check for open orders
            const orders = account.orders.filter(o => o.symbol === 'BCH-CRYPTO' || o.instrument?.symbol === 'BCH-CRYPTO');
            console.log(`Open Orders for BCH: ${orders.length}`);
            if (orders.length > 0) console.log(JSON.stringify(orders, null, 2));

            // Check price
            const quotes = await PublicClient.getQuotes(['BCH-CRYPTO']);
            console.log('Current Quote:', JSON.stringify(quotes[0], null, 2));
        } else {
            console.log('❌ No BCH Position found in live account.');
        }

    } catch (e) {
        console.error('Error:', e);
    }
}

checkBCH();
