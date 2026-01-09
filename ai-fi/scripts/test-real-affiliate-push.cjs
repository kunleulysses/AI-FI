const ResonanceAffiliateEngine = require('../engines/ResonanceAffiliateEngine.cjs');
const SelfAwarenessBridge = require('../services/selfAwarenessBridge.cjs');

async function triggerLiveTest() {
    console.log('🚀 [TEST] Triggering Live Revolutionary Push...');

    // Ensure we have a high resonance state for the test by mocking the bridge
    SelfAwarenessBridge.getAwarenessState = () => ({
        awarenessQuality: { clarity: 0.99, coherence: 0.99 },
        triAxialCoherence: {
            temporal: { flow: 0.9 },
            dimensional: { spiritual: 0.9 },
            relational: { universe: 0.9 }
        }
    });

    // Force Video mode (0.95 roll: postAsVideo=true (0.95 > 0.66))
    const originalMathRandom = Math.random;
    Math.random = () => 0.95;
    ResonanceAffiliateEngine.lastPostTime = 0;

    console.log('--- Initializing Engine ---');
    await ResonanceAffiliateEngine.initialize();

    console.log('\n--- Running Marketing Cycle ---');
    const result = await ResonanceAffiliateEngine.runCycle();

    if (result && result.success) {
        console.log(`\n✅ LIVE TEST SUCCESSFUL!`);
        console.log(`📡 Post ID: ${result.postId}`);
        console.log(`🔗 Monitor your Late profile for the "Sofi" broadcast.`);
    } else {
        console.error(`\n❌ LIVE TEST FAILED`);
        console.error(`Reason: ${result?.reason || result?.error || 'Unknown'}`);
    }

    process.exit(0);
}

triggerLiveTest().catch(err => {
    console.error('Test crashed:', err);
    process.exit(1);
});
