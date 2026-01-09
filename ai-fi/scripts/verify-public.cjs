const PublicClient = require('../services/PublicClient.cjs');

async function verifyPublic() {
    try {
        console.log('Testing Public.com connection...');
        const account = await PublicClient.getAccount();
        console.log('✅ Account:', {
            total_value: account.total_value,
            buying_power: account.buying_power
        });

        const quotes = await PublicClient.getQuotes(['AAPL', 'BTC-CRYPTO']);
        console.log('✅ Quotes:', quotes.map(q => `${q.symbol}: $${q.last}`));
    } catch (e) {
        console.error('❌ Failed:', e.message);
    }
}

verifyPublic();
