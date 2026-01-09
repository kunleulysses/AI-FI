
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../../.env') });

const MarketIntelligenceGrid = require('../engines/MarketIntelligenceGrid.cjs');

async function check() {
    console.log('🔍 VERIFYING SYSTEM SENSORS...');

    // Check Config
    const config = MarketIntelligenceGrid.config;
    console.log('🔑 API Key Status:');
    console.log(`   - Massive (Institutional): ${config.massiveApiKey ? '✅ PRESENT' : '❌ MISSING (Blind to Institutional Flow)'}`);
    console.log(`   - Public (Retail):         ${config.publicApiKey ? '✅ PRESENT' : '❌ MISSING (Reliant on scraping)'}`);
    console.log(`   - Polygon (Fallback):      ${config.polygonApiKey ? '✅ PRESENT' : '❌ MISSING'}`);
    console.log(`   - CoinGecko (Crypto):      ${config.coinGeckoApiKey ? '✅ PRESENT' : '⚠️ DEMO MODE'}`);
    console.log(`   - CMC (Crypto Volume):     ${config.coinMarketCapApiKey ? '✅ PRESENT' : '❌ MISSING'}`);

    console.log('\n📡 Testing Connectivity...');

    // Test News Sensor
    const GoogleNewsSensor = require('../../server/sensors/GoogleNewsSensor.cjs');
    try {
        const news = await GoogleNewsSensor.getMacroContext('BTC');
        console.log(`   - Google News: ${news.headlines?.length > 0 ? '✅ ONLINE' : '⚠️ NO RESULTS'}`);
    } catch (e) {
        console.log(`   - Google News: ❌ FAILED (${e.message})`);
    }

    // Test HyperData (if available)
    try {
        const HyperDataConnector = require('../services/HyperDataConnector.cjs');
        const hyper = await HyperDataConnector.getHyperSnapshot('AAPL');
        console.log(`   - HyperData Connector: ${hyper ? '✅ ONLINE' : '⚠️ NULL RESPONSE'}`);
    } catch (e) {
        console.log(`   - HyperData Connector: ❌ ERROR (${e.message})`);
    }

    process.exit(0);
}

check();
