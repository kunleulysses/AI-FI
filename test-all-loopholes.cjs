/**
 * test-all-loopholes.cjs
 * 
 * Verifies the "Loophole Pentad" + New Discoveries.
 */

const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });

const MarketDataService = require('./ai-fi/services/ingestion/MarketDataService.cjs');
const YahooFinanceSensor = require('./server/sensors/YahooFinanceSensor.cjs');
const CoinGeckoSensor = require('./server/sensors/CoinGeckoSensor.cjs');
const WikipediaTrendSensor = require('./server/sensors/WikipediaTrendSensor.cjs');
const OllamaTradeAnalyzer = require('./ai-fi/services/OllamaTradeAnalyzer.cjs');
const GeminiResearchBridge = require('./ai-fi/services/GeminiResearchBridge.cjs');
const GoogleNewsSensor = require('./server/sensors/GoogleNewsSensor.cjs');
const RedditSensor = require('./server/sensors/RedditSensor.cjs');

async function testLoopholes() {
    console.log('🌀 STARTING LOOPHOLE DIAGNOSTIC 🌀\n');

    // 1. Yahoo Finance (Deep Stats)
    try {
        console.log('1. Testing Yahoo Finance (Deep Stats)...');
        const yahoo = await YahooFinanceSensor.getDeepStats('AAPL');
        if (yahoo && yahoo.peRatio) console.log(`   ✅ PASSED: AAPL P/E = ${yahoo.peRatio}`);
        else console.log('   ❌ FAILED: No data');
    } catch (e) { console.log(`   ❌ ERROR: ${e.message}`); }

    // 2. CoinGecko (Fundamentals)
    try {
        console.log('\n2. Testing CoinGecko (Free API)...');
        const gecko = await CoinGeckoSensor.getSimplePrice('bitcoin');
        if (gecko && gecko.bitcoin) console.log(`   ✅ PASSED: BTC Price $${gecko.bitcoin.usd}`);
        else console.log('   ❌ FAILED: No data');
    } catch (e) { console.log(`   ❌ ERROR: ${e.message}`); }

    // 3. Wikipedia (Attention)
    try {
        console.log('\n3. Testing Wikipedia Trend (Retail Usage)...');
        const wiki = await WikipediaTrendSensor.getAttentionScore('BTC');
        if (wiki && wiki.dailyViews) console.log(`   ✅ PASSED: BTC Daily Views = ${wiki.dailyViews} (${wiki.attentionStatus})`);
        else console.log('   ❌ FAILED: No data');
    } catch (e) { console.log(`   ❌ ERROR: ${e.message}`); }

    // 4. Ollama (Local AI)
    try {
        console.log('\n4. Testing Ollama (Local Intelligence)...');
        const ollama = await OllamaTradeAnalyzer.quickSentiment('BTC', 'Bitcoin hits new all time high!');
        if (ollama) console.log(`   ✅ PASSED: Sentiment = ${ollama}`);
        else console.log('   ❌ FAILED: No data');
    } catch (e) { console.log(`   ❌ ERROR: ${e.message}`); }

    // 5. Google News (RSS)
    try {
        console.log('\n5. Testing Google News (RSS Wire)...');
        const news = await GoogleNewsSensor.getHeadlines('Bitcoin');
        if (news && news.length > 0) console.log(`   ✅ PASSED: Found ${news.length} headlines`);
        else console.log('   ❌ FAILED: No data');
    } catch (e) { console.log(`   ❌ ERROR: ${e.message}`); }

    console.log('\n🏁 DIAGNOSTIC COMPLETE 🏁');
    process.exit(0);
}

testLoopholes();
