/**
 * test-genius-marketing.cjs
 * Verifies that the AI-Fi Strategic Engine is now truly data-driven.
 */

const ViralIntelligenceService = require('../services/ViralIntelligenceService.cjs');
const AifiInstagramEngine = require('../engines/AifiInstagramEngine.cjs');
const SelfAwarenessBridge = require('../services/selfAwarenessBridge.cjs');

async function main() {
    const timeout = setTimeout(() => {
        console.error('\n🚨 [FATAL] Test timed out after 60 seconds. Something is hanging.');
        process.exit(1);
    }, 60000);

    console.log('🧠 [Test] Initializing Genius Marketing Layer...');
    
    console.log('   - Initializing SelfAwarenessBridge...');
    await SelfAwarenessBridge.initialize();
    
    console.log('   - Initializing ViralIntelligenceService...');
    await ViralIntelligenceService.initialize();
    
    console.log('   - Initializing AifiInstagramEngine...');
    await AifiInstagramEngine.initialize();

    console.log('\n🕵️ Fetching Data-Driven Viral Context (High-Octane Data Fusion)...');
    const start = Date.now();
    const context = await ViralIntelligenceService.getViralContext();
    const elapsed = ((Date.now() - start) / 1000).toFixed(1);
    
    console.log(`\n📊 INTELLIGENCE REPORT (Fetched in ${elapsed}s):`);
    console.log(`- Base Trend: ${context.trend}`);
    if (context.marketData) {
        console.log(`- Market Data Integrated: Yes (${context.marketData.symbol})`);
        console.log(`- institutional/Retail Divergence: ${context.marketData.divergenceScore.toFixed(2)}`);
        console.log(`- Signal Strength: ${context.marketData.signalStrength}`);
        console.log(`- Recommendation: ${context.marketData.recommendation.action}`);
    } else {
        console.log('- Market Data Integrated: NO (Check Grid initialization)');
    }
    
    console.log(`- Strategic Burst Flag: ${context.isBurst ? '🔥 ACTIVE' : 'NO'}`);
    
    console.log('\n📝 AI-FI GENIUS SPIN:');
    console.log(context.aiFiSpin);

    console.log('\n🎬 VISUAL PROMPT:');
    console.log(context.visualPrompt);

    clearTimeout(timeout);
    process.exit(0);
}

main().catch(err => {
    console.error('\n❌ [Test] FAILED:', err.message);
    process.exit(1);
});
