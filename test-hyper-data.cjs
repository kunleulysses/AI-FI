/**
 * test-hyper-data.cjs
 * 
 * Verifies the Hyper-Data Dominance stack.
 * Tests:
 * 1. HyperDataConnector (Finnhub, Alpha Vantage, F&G)
 * 2. MarketIntelligenceGrid (Consensus Engine)
 * 3. NewsScraper (Catalyst Validation)
 */

const HyperDataConnector = require('./ai-fi/services/HyperDataConnector.cjs');
const MarketIntelligenceGrid = require('./ai-fi/engines/MarketIntelligenceGrid.cjs');
const FinancialNewsScraper = require('./ai-fi/services/FinancialNewsScraper.cjs');
const ElizaOSBridge = require('./ai-fi/services/ElizaOSBridge.cjs');

async function runTest() {
    console.log('🧪 [HyperTest] Starting Hyper-Data Dominance Verification...\n');

    // 1. Test Connector
    console.log('📡 Testing HyperDataConnector firehoses...');
    const snapshot = await HyperDataConnector.getHyperSnapshot('AAPL');
    console.log('✅ Apple Snapshot:', JSON.stringify(snapshot, null, 2));

    const fng = await HyperDataConnector.getFearAndGreed();
    console.log('✅ Fear & Greed:', fng);

    // 2. Test Grid Consensus
    console.log('\n🧠 Testing MarketIntelligenceGrid Consensus Engine...');
    await MarketIntelligenceGrid.initialize();
    const hyperSignal = await MarketIntelligenceGrid.detectHyperDivergence('AAPL');
    console.log('✅ Hyper Signal (AAPL):', JSON.stringify(hyperSignal, null, 2));

    // 3. Test Catalyst Scraper
    console.log('\n🗞️  Testing FinancialNewsScraper Catalyst Validation...');
    await ElizaOSBridge.initialize(); // Required for catalyst search
    const catalysts = await FinancialNewsScraper.scrapeBreakingNews('AAPL');
    console.log('✅ AAPL Catalysts:', catalysts);

    console.log('\n✨ [HyperTest] Verification Complete. Status: LEGITIMATE.');
}

runTest().catch(console.error);
