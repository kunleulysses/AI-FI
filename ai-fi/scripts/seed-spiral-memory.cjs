/**
 * seed-spiral-memory.cjs
 * 
 * Seeds Spiral Memory with 30 days of historical trade patterns.
 * This gives the system "historical resonance" for common crypto assets.
 */

const path = require('path');
const SpiralMemoryFacade = require('../../server/consciousness/core/SpiralMemoryFacade.cjs');
const VerifiedAssets = require('../config/verified-assets.cjs');

const COINGECKO_IDS = {
    'BTC': 'bitcoin', 'ETH': 'ethereum', 'SOL': 'solana',
    'AVAX': 'avalanche-2', 'MATIC': 'matic-network', 'ARB': 'arbitrum',
    'OP': 'optimism', 'LINK': 'chainlink', 'UNI': 'uniswap',
    'AAVE': 'aave', 'DOGE': 'dogecoin', 'SHIB': 'shiba-inu',
    'LTC': 'litecoin', 'DOT': 'polkadot', 'TRX': 'tron',
    'BCH': 'bitcoin-cash', 'XRP': 'ripple', 'ADA': 'cardano',
    'FIL': 'filecoin', 'APT': 'aptos', 'NEAR': 'near', 'TIA': 'celestia'
};

async function fetchHistoricalData(symbol, days = 30) {
    const id = COINGECKO_IDS[symbol];
    if (!id) {
        console.log(`⚠️ No CoinGecko ID for ${symbol}, skipping.`);
        return null;
    }

    try {
        const apiKey = process.env.COINGECKO_API_KEY;
        const response = await fetch(
            `https://api.coingecko.com/api/v3/coins/${id}/market_chart?vs_currency=usd&days=${days}`,
            { headers: apiKey ? { 'x-cg-demo-api-key': apiKey } : {} }
        );

        if (!response.ok) {
            console.log(`⚠️ API error for ${symbol}: ${response.status}`);
            return null;
        }

        const data = await response.json();
        return data.prices || null;
    } catch (e) {
        console.log(`⚠️ Fetch failed for ${symbol}: ${e.message}`);
        return null;
    }
}

function analyzePatterns(prices, symbol) {
    if (!prices || prices.length < 10) return [];

    const patterns = [];

    for (let i = 5; i < prices.length - 1; i++) {
        const [timestamp, price] = prices[i];
        const [, prevPrice] = prices[i - 1];
        const [, prevPrice5] = prices[i - 5];

        const change1d = ((price - prevPrice) / prevPrice) * 100;
        const change5d = ((price - prevPrice5) / prevPrice5) * 100;

        // Detect divergence patterns
        let patternType = null;
        let signalStrength = 0;

        // Sharp reversal (potential buy after dip)
        if (change5d < -5 && change1d > 2) {
            patternType = 'REVERSAL_UP';
            signalStrength = Math.min(100, Math.abs(change1d) * 10);
        }
        // Momentum continuation
        else if (change5d > 5 && change1d > 1) {
            patternType = 'MOMENTUM_UP';
            signalStrength = Math.min(80, Math.abs(change1d) * 8);
        }
        // Breakdown pattern
        else if (change5d > 3 && change1d < -3) {
            patternType = 'BREAKDOWN';
            signalStrength = Math.min(100, Math.abs(change1d) * 10);
        }

        if (patternType) {
            patterns.push({
                symbol,
                timestamp: new Date(timestamp).toISOString(),
                price,
                patternType,
                signalStrength,
                change1d: change1d.toFixed(2),
                change5d: change5d.toFixed(2),
                outcome: change1d > 0 ? 'BULLISH' : 'BEARISH'
            });
        }
    }

    return patterns;
}

async function seedMemory() {
    console.log('🌱 ═══════════════════════════════════════');
    console.log('   SPIRAL MEMORY SEEDING');
    console.log('═══════════════════════════════════════');
    console.log('');

    // Initialize Spiral Memory
    if (SpiralMemoryFacade.initialize) {
        await SpiralMemoryFacade.initialize();
    }

    const symbols = VerifiedAssets.CRYPTO_SYMBOLS.map(s => s.replace('-CRYPTO', ''));
    let totalPatterns = 0;

    for (const symbol of symbols) {
        console.log(`📥 Fetching ${symbol} historical data...`);

        const prices = await fetchHistoricalData(symbol, 30);
        if (!prices) continue;

        const patterns = analyzePatterns(prices, symbol);
        console.log(`   Found ${patterns.length} patterns for ${symbol}`);

        // Store patterns in Spiral Memory
        for (const pattern of patterns) {
            try {
                await SpiralMemoryFacade.storeMemory(`pattern_${symbol}_${Date.now()}_${Math.random().toString(36).substr(2, 6)}`, {
                    type: 'historical_pattern',
                    symbol,
                    pattern,
                    emotionalAmplitude: pattern.signalStrength / 100,
                    resonance: pattern.signalStrength / 100
                });
                totalPatterns++;
            } catch (e) {
                // Silent fail for individual pattern storage
            }
        }

        // Rate limit to avoid CoinGecko throttling
        await new Promise(r => setTimeout(r, 1200));
    }

    console.log('');
    console.log('═══════════════════════════════════════');
    console.log(`✅ SEEDING COMPLETE: ${totalPatterns} patterns stored`);
    console.log('═══════════════════════════════════════');
}

// Run
seedMemory().then(() => {
    console.log('🌱 Spiral Memory seeded successfully.');
    process.exit(0);
}).catch(e => {
    console.error('❌ Seeding failed:', e);
    process.exit(1);
});
