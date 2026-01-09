const fs = require('fs');
const file = '/opt/featherweight/FlappyJournal/ai-fi/engines/MarketIntelligenceGrid.cjs';
let c = fs.readFileSync(file, 'utf8');

const target = '// FALLBACK: CoinGecko for crypto volume';
const replacement = `// UNIFIED: Use PublicClient for Crypto
            if (this.cryptoSymbols.includes(symbol) || symbol.includes('-CRYPTO')) {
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
            
            // DISABLED LEGACY: CoinGecko`;

if (c.includes(target)) {
    c = c.replace(target, replacement);
    fs.writeFileSync(file, c);
    console.log('✅ Patched!');
} else {
    console.log('❌ Target string not found');
}
