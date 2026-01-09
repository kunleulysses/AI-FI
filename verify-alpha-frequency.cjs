const scalper = require('./ai-fi/strategies/AlphaFrequencyScalper.cjs');
const FlashReactionEngine = require('./ai-fi/engines/FlashReactionEngine.cjs');
const MarketIntelligenceGrid = require('./ai-fi/engines/MarketIntelligenceGrid.cjs');

async function testAlpha() {
    console.log('🧪 Starting ALPHA-FREQUENCY Pipeline Test...');

    // 1. Test Forex Data Ingestion
    console.log('\n📡 Testing Forex Data...');
    const forexTargets = ['EURUSD', 'GBPUSD', 'USDJPY'];
    const forexData = await Promise.all(forexTargets.map(t => MarketIntelligenceGrid.detectHyperDivergence(t)));

    forexData.forEach(d => {
        const status = d.signalStrength > 0 ? '✅' : '⚠️';
        console.log(`${status} ${d.symbol}: Signal ${d.signalStrength}% | Action: ${d.recommendation?.action}`);
    });

    // 2. Test Flash Pre-Cache
    console.log('\n⚡ Testing Flash Reaction Engine (Hot Cache)...');
    await FlashReactionEngine.initialize();

    console.log('⏳ Waiting for cache warm-up (5s)...');
    await new Promise(r => setTimeout(r, 6000));

    const readyTrades = FlashReactionEngine.getReadyTrades();
    console.log(`📡 Ready Trades in Cache: ${readyTrades.length}`);
    readyTrades.forEach(t => {
        console.log(`🎯 [READY] ${t.symbol}: Confidence ${(t.confidence * 100).toFixed(1)}%`);
    });

    // 3. Test Scalp Detection Pulse
    console.log('\n🦅 Testing Scalper Pulse (Paper Mode)...');
    // Mocking executeScalp to prevent ANY real orders even in paper mode test
    const originalExecute = scalper.executeScalp;
    scalper.executeScalp = async (opp) => {
        console.log(`📈 [SIMULATION] Scalper Pulse detected trade for ${opp.symbol} @ ${(opp.confidence * 100).toFixed(1)}% confidence`);
        return { success: true };
    };

    await scalper.pulse();

    console.log('\n🏁 Alpha-Frequency Test Complete.');
    process.exit(0);
}

testAlpha().catch(e => {
    console.error('❌ Test Failed:', e);
    process.exit(1);
});
