const SE = require('./ai-fi/engines/ShadowPortfolioEngine.cjs');
const MIG = require('./ai-fi/engines/MarketIntelligenceGrid.cjs');

async function verify() {
    console.log('🧪 [Verification] Starting v6.0 Adaptive Risk Test...');

    // 1. SETUP
    await SE.initialize();
    SE.portfolio.positions.set('TEST_ASSET', {
        shares: 10,
        avgPrice: 100,
        peakPrice: 100,
        clustersSold: []
    });

    // MOCK getPrice to control the environment
    SE.getPrice = async (s) => (s === 'TEST_ASSET' ? SE._mockPrice : 0);

    // TEST 1: BULL_TREND (Loose Stop 8%)
    console.log('\n--- 🐂 TEST 1: BULL_TREND (Stop 8%) ---');
    MIG.getMarketRegime = () => 'BULL_TREND';
    SE._mockPrice = 96; // -4% drop
    await SE.evaluateRiskRules();
    // Expect: NO SALE (4% < 8%)

    // TEST 2: CHOP_RANGING (Tight Stop 3%)
    console.log('\n--- 🦀 TEST 2: CHOP_RANGING (Stop 3%) ---');
    MIG.getMarketRegime = () => 'CHOP_RANGING';
    SE._mockPrice = 96; // -4% drop
    await SE.evaluateRiskRules();
    // Expect: SALE TRIGGERED (4% > 3%)

    // TEST 3: CIRCUIT BREAKER (Panic)
    console.log('\n--- 🚨 TEST 3: CIRCUIT BREAKER (>10% Drawdown) ---');
    SE.portfolio.peakValue = 3000;
    SE.portfolio.currentValue = 2600; // ~13% Drop

    // Reset positions for cleanup check
    SE.portfolio.positions.set('TEST_ASSET_2', { shares: 10, avgPrice: 100 });

    await SE.evaluateRiskRules();
    // Expect: LIQUIDATION of TEST_ASSET_2

    process.exit(0);
}

verify();
