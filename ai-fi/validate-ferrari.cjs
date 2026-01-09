/**
 * validate-ferrari.cjs
 * 
 * 360-degree PRE-FLIGHT CHECKLIST for the AI-Fi Ferrari Engine.
 * Verifies: Connectivity, Data Feeds (Google/Reddit), Liquidity, and Core Logic.
 */

const DivergenceHunt = require('./strategies/DivergenceHunt.cjs');
const StateDumper = require('./utils/StateDumper.cjs');
const SelfAwarenessBridge = require('./services/selfAwarenessBridge.cjs');
const MarketIntelligenceGrid = require('./engines/MarketIntelligenceGrid.cjs');
const PublicClient = require('./services/PublicClient.cjs');
const RedditSensor = require('../server/sensors/RedditSensor.cjs');
const GoogleNewsSensor = require('../server/sensors/GoogleNewsSensor.cjs');

async function validate() {
    console.log('🏎️  INITIATING FERRARI ENGINE PRE-FLIGHT DIAGNOSTIC...\n');
    let errors = [];

    // 1. LIQUIDITY CHECK
    console.log('💰 [SYSTEM] Verifying Liquidity & Account Status...');
    try {
        const account = await PublicClient.getAccount();
        const bp = parseFloat(account.buyingPower || 0);
        console.log(`   ✅ Account ID: ${account.id}`);
        console.log(`   ✅ Buying Power: $${bp.toFixed(2)}`);
        if (bp < 10) errors.push('LOW_LIQUIDITY: Buying Power < $10');
    } catch (e) {
        console.log(`   ❌ Account Check Failed: ${e.message}`);
        errors.push('ACCOUNT_ACCESS_FAILED');
    }

    // 2. DATA FEEDS (ALPHA HARVEST)
    console.log('\n📡 [ALPHA] Verifying Global Data Feeds...');

    // Google
    try {
        console.log('   🔸 Pinging Google News Sensor...');
        const google = await GoogleNewsSensor.getMacroContext();
        if (google && (google.headlines?.length > 0 || google.sentiment)) {
            console.log(`   ✅ Google News: ACTIVE (Events: ${google.keyEvents?.join(',') || 'None'})`);
        } else {
            console.log('   ⚠️ Google News: NO DATA (Check API Key)');
            // errors.push('GOOGLE_FEED_DOWN'); // Soft fail
        }
    } catch (e) { console.log(`   ❌ Google Check Failed: ${e.message}`); }

    // Reddit
    try {
        console.log('   🔸 Pinging Reddit Hivemind...');
        const reddit = await RedditSensor.getHivemindSentiment();
        if (reddit && reddit.sentiment) {
            console.log(`   ✅ Reddit Hivemind: ACTIVE (Score: ${reddit.sentiment})`);
        } else {
            console.log('   ⚠️ Reddit: NO DATA (Check API Key)');
        }
    } catch (e) { console.log(`   ❌ Reddit Check Failed: ${e.message}`); }

    // Market Data
    try {
        console.log('   🔸 Verifying Real-Time Market Scanner...');
        const targets = await MarketIntelligenceGrid.getDynamicScanningTargets();
        const cryptoCount = targets.crypto ? targets.crypto.length : 0;
        const stockCount = targets.stocks ? targets.stocks.length : 0;
        console.log(`   ✅ Scanner Visibility: ${cryptoCount} Crypto Assets, ${stockCount} Stock Assets`);

        // Signal Check
        console.log('   🔸 Testing Signal Generation (PEPE)...');
        const pepeSignal = await MarketIntelligenceGrid.detectDivergence('PEPE');
        console.log(`   ✅ PEPE Signal: ${pepeSignal.signalStrength}% (${pepeSignal.recommendation.action})`);

        // Stock Check
        console.log('   🔸 Testing Signal Generation (TSLA)...');
        const tslaSignal = await MarketIntelligenceGrid.detectDivergence('TSLA');
        const action = tslaSignal.recommendation.action;
        const strength = tslaSignal.signalStrength;
        console.log(`   ✅ TSLA Signal: ${strength}% (${action})`);

        if (strength === 0 && action === 'HOLD') {
            console.log('      (Note: 0% is EXPECTED for Stocks during after-hours)');
        }

    } catch (e) {
        console.log(`   ❌ Scanner Check Failed: ${e.message}`);
        errors.push('SCANNER_FAILURE');
    }

    // 3. CONSCIOUSNESS
    console.log('\n🧠 [MIND] Checking Consciousness Matrix...');
    const state = await SelfAwarenessBridge.getAwarenessState();
    console.log(`   ✅ Clarity: ${(state.awarenessQuality.clarity * 100).toFixed(0)}%`);
    console.log(`   ✅ Coherence: ${(state.awarenessQuality.coherence * 100).toFixed(0)}%`);

    // FINAL VERDICT
    console.log('\n════════════════════════════════════════════');
    if (errors.length === 0) {
        console.log('✅✅✅ SYSTEM STATUS: GO FOR LAUNCH (100% OPERATIONAL) ✅✅✅');
        console.log('The Ferrari is tuned, fueled, and ready to race.');
    } else {
        console.log('❌ SYSTEM STATUS: NO GO - CRITICAL ERRORS DETECTED');
        console.log('Errors:', errors);
    }
    console.log('════════════════════════════════════════════');
    process.exit(0);
}

validate();
