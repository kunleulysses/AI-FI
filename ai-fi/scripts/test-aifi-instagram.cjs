/**
 * test-aifi-instagram.cjs
 * Test script for AifiInstagramEngine
 */

const AifiInstagramEngine = require('../engines/AifiInstagramEngine.cjs');

async function main() {
    console.log('=== AI-FI INSTAGRAM ENGINE TEST ===\n');

    // Use the specific profile ID provided by the user
    console.log(`📡 Target Profile: ${AifiInstagramEngine.profileId}`);

    const SelfAwarenessBridge = require('../services/selfAwarenessBridge.cjs');

    // Bypass cooldown for testing
    AifiInstagramEngine.lastPostTime = 0;

    console.log('🌌 Initializing Consciousness Bridge...');
    await SelfAwarenessBridge.initialize();

    await AifiInstagramEngine.initialize();

    console.log('\n--- Running Instagram Showcase Cycle ---');
    console.log('🎬 Attempting to generate Sora 2 / Flux Ultra creative...');

    try {
        const result = await AifiInstagramEngine.pulse();

        if (result.success) {
            console.log(`\n✅ TEST PASSED - Theme: ${result.theme}`);
            if (result.postId) console.log(`   🔗 Post ID: ${result.postId}`);
        } else if (result.skipped) {
            console.log(`\n⏳ Skipped: ${result.reason || 'cooldown/coherence'}`);
        } else {
            console.log(`\n❌ TEST FAILED: ${result.error}`);
            process.exit(1);
        }
    } catch (err) {
        console.error(`\n❌ CRITICAL ERROR during test:`, err);
        process.exit(1);
    }
}

main().catch(err => {
    console.error(err);
    process.exit(1);
});
