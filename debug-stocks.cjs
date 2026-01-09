const PublicClient = require('./ai-fi/services/PublicClient.cjs');

async function checkStocks() {
    try {
        console.log('🔍 Checking Stock Data Feed...');
        const symbols = ['NVDA', 'TSLA', 'AMD'];
        const quotes = await PublicClient.getQuotes(symbols);

        console.log(`Received ${quotes.length} quotes.`);
        quotes.forEach(q => {
            console.log(`\n📦 ${q.symbol} (${q.type})`);
            console.log(`   Price: $${q.lastPrice || q.price}`);
            console.log(`   Bid/Ask: ${q.bid}/${q.ask}`);
            console.log(`   Volume: ${q.volume}`);
            // Check if price is reasonably recent/non-zero
            if (!q.lastPrice && !q.price) console.warn('   ⚠️ PRICE MISSING');
        });

    } catch (e) {
        console.error('Error:', e);
    }
}

checkStocks();
