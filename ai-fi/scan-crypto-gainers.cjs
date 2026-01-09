const PublicClient = require('./services/PublicClient.cjs');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../.env') });

async function getCryptoGainers() {
    console.log('📡 [AlphaScout] Scanning all Crypto instruments on Public.com...');
    try {
        const instruments = await PublicClient.getInstruments({ typeFilter: 'CRYPTO' });
        console.log(`✅ Found ${instruments.length} crypto instruments.`);
        if (instruments.length > 0) {
            console.log('--- RAW FIRST INSTRUMENT ---');
            console.log(JSON.stringify(instruments[0], null, 2));
        }
        const symbols = instruments.slice(0, 20).map(i => i.instrument.symbol);
        console.log(`📊 Fetching quotes for: ${symbols.join(', ')}`);

        const quotes = await PublicClient.getQuotes(symbols);

        // Find top 3 gainers
        const gainers = quotes
            .map(q => ({
                symbol: q.instrument?.symbol || q.symbol || 'UNKNOWN',
                price: q.lastPrice?.lastPrice || q.last || q.bid || q.ask,
                change: parseFloat(q.change || 0),
                change_pct: parseFloat(q.change_percent || 0)
            }))
            .sort((a, b) => b.change_pct - a.change_pct)
            .slice(0, 5); // Show top 5

        console.log('🏆 TOP 5 CRYPTO CANDIDATES IDENTIFIED:');
        gainers.forEach((g, i) => {
            console.log(`${i + 1}. ${g.symbol}: $${g.price} (${g.change_pct > 0 ? '+' : ''}${g.change_pct.toFixed(2)}%)`);
        });

    } catch (e) {
        console.error('❌ [AlphaScout] Crypto Scan failed:', e.message);
    }
}

getCryptoGainers();
