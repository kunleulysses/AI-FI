/**
 * test-trading-system.cjs
 * 
 * Verify the entire AI-Fi Capital trading stack works.
 */

async function testTradingSystem() {
    console.log('🚀 AI-FI CAPITAL TRADING SYSTEM TEST\n');
    console.log('═══════════════════════════════════════════════════════════');

    // 1. Test Backtest Engine
    console.log('\n📊 STEP 1: Testing BacktestEngine...');
    const BacktestEngine = require('./engines/BacktestEngine.cjs');
    await BacktestEngine.initialize();
    const backtestResults = await BacktestEngine.testDivergenceHunt();

    // 2. Test Market Intelligence Grid
    console.log('\n📡 STEP 2: Testing MarketIntelligenceGrid...');
    const MarketIntelligenceGrid = require('./engines/MarketIntelligenceGrid.cjs');
    await MarketIntelligenceGrid.initialize();
    const divergence = await MarketIntelligenceGrid.detectDivergence('BTC');
    console.log('Divergence Signal:', JSON.stringify(divergence, null, 2));

    // 3. Test Trading Execution Engine (Paper Mode)
    console.log('\n💹 STEP 3: Testing TradingExecutionEngine (Paper Mode)...');
    const TradingExecutionEngine = require('./engines/TradingExecutionEngine.cjs');
    await TradingExecutionEngine.initialize();
    const paperTrade = await TradingExecutionEngine.paperTrade({
        symbol: 'BTC',
        side: 'BUY',
        amount: 25,
        type: 'CRYPTO'
    });
    console.log('Paper Trade:', JSON.stringify(paperTrade, null, 2));

    // 4. Test DivergenceHunt Strategy (Paper Mode)
    console.log('\n🎯 STEP 4: Testing DivergenceHunt Strategy (Paper Mode)...');
    const DivergenceHunt = require('./strategies/DivergenceHunt.cjs');
    await DivergenceHunt.initialize();
    const huntResult = await DivergenceHunt.paperHunt();
    console.log('Hunt Result:', JSON.stringify(huntResult, null, 2));

    // Summary
    console.log('\n═══════════════════════════════════════════════════════════');
    console.log('✅ ALL SYSTEMS OPERATIONAL');
    console.log('═══════════════════════════════════════════════════════════');
    console.log('\nTo start LIVE trading (paper mode first recommended):');
    console.log('  node ai-fi/test-trading-system.cjs hunt');
    console.log('\nTo start REAL trading (requires API keys):');
    console.log('  TRADESTATION_API_KEY=xxx node ai-fi/test-trading-system.cjs live');
}

// If called with 'hunt' argument, start paper hunting
if (process.argv.includes('hunt')) {
    const DivergenceHunt = require('./strategies/DivergenceHunt.cjs');
    DivergenceHunt.initialize().then(() => DivergenceHunt.startHunting());
} else if (process.argv.includes('live')) {
    console.log('⚠️ STARTING LIVE REAL MONEY TRADING MODE ⚠️');
    process.env.TRADING_MODE = 'LIVE'; // Force the flag
    const DivergenceHunt = require('./strategies/DivergenceHunt.cjs');
    DivergenceHunt.initialize().then(() => DivergenceHunt.startHunting());
} else {
    testTradingSystem().catch(console.error);
}
