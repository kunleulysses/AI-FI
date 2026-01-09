const fs = require('fs');
const file = '/opt/featherweight/FlappyJournal/ai-fi/engines/MarketIntelligenceGrid.cjs';
let c = fs.readFileSync(file, 'utf8');

// We match the start of the block we saw in verify
const startBlock = 'if (this.config.coinGeckoApiKey) {';
const newBlock = `if (true) { // PUBLIC CLIENT MIGRATION ACTIVE
                try {
                     const quotes = await PublicClient.getQuotes([symbol]);
                     if (quotes && quotes.length > 0) {
                         const q = quotes[0];
                         return { 
                             symbol: q.symbol, 
                             price: parseFloat(q.lastPrice || q.price || 0),
                             volume: parseFloat(q.volume || 0),
                             change: parseFloat(q.changePercent || 0)
                         };
                     }
                } catch (e) { console.error('❌ [PublicClient] Crypto Error:', e.message); }
                return null;
            } 
            if (false) { // DISABLE LEGACY COINGECKO`;

if (c.includes(startBlock)) {
    c = c.replace(startBlock, newBlock);
    fs.writeFileSync(file, c);
    console.log('✅ Patched Grid with PublicClient logic!');
} else {
    console.log('❌ Could not find start block');
}
