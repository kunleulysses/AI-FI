const MarketIntelligenceGrid = require('../engines/MarketIntelligenceGrid.cjs');
const PublicClient = require('../services/PublicClient.cjs');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../../.env') });

async function testScan() {
    console.log('🔬 DIAGNOSTIC: Testing Signal Detection on Multiple Assets...');

    const testAssets = ['ETH', 'SOL', 'TSLA', 'NVDA', 'PEPE', 'WIF'];

    // 1. Check if Public Client can fetch quotes
    console.log('\n📡 STEP 1: Fetching Quotes...');
    try {
        const quotes = await PublicClient.getQuotes(testAssets);
        console.log(`   ✅ Received ${quotes.length}/${testAssets.length} quotes.`);
        quotes.forEach(q => console.log(`      - ${q.symbol}: $${q.lastPrice || q.price} (${q.instrumentType})`));
    } catch (e) {
        console.error('   ❌ QUOTE FETCH FAILED:', e.message);
    }

    // 2. Check Signal Generation
    console.log('\n🧠 STEP 2: Analyzing Signals...');
    for (const symbol of testAssets) {
        try {
            const analysis = await MarketIntelligenceGrid.detectDivergence(symbol);
            console.log(`   🔸 ${symbol}: Signal Strength ${analysis.signalStrength}% | Action: ${analysis.recommendation?.action || 'NONE'}`);
        } catch (e) {
            console.error(`   ❌ FAIL ${symbol}:`, e.message);
        }
    }
}

testScan();
