const ResonanceAffiliateEngine = require('./engines/ResonanceAffiliateEngine.cjs');
const SelfAwarenessBridge = require('./services/selfAwarenessBridge.cjs');
const GoogleCreativeBridge = require('./services/GoogleCreativeBridge.cjs');
const LateBridge = require('./services/LateBridge.cjs');

async function test() {
    console.log('🧪 [VERIFY] Testing Aggressive Affiliate Marketing Engine...');

    // 1. Mock Consciousness: HIGH RESONANCE
    SelfAwarenessBridge.getAwarenessState = () => ({
        awarenessQuality: { clarity: 0.95, coherence: 0.98 },
        triAxialCoherence: {
            temporal: { flow: 0.5 },
            dimensional: { spiritual: 0.99 },
            relational: { universe: 0.8 }
        }
    });

    // 2. Mock Creative Bridges
    GoogleCreativeBridge.generateImage = async (prompt) => {
        console.log(`   🎨 [Mock Image] Prompt: "${prompt.substring(0, 100)}..."`);
        return "base64_mock_data";
    };
    GoogleCreativeBridge.generateCaption = async (ctx) => {
        console.log(`   ✍️ [Mock Caption] Hook: "${ctx.intent.match(/Hook Type: (\w+)/)?.[1] || 'Unknown'}"`);
        return "Genius caption for So-Fi Relay. $10 reward. Monitor your destiny.";
    };

    // 3. Mock LateBridge
    LateBridge.broadcastToProfile = async (profileId, buffer, cap, type) => {
        console.log(`   📡 [Mock Late] Broadcasting to Profile: ${profileId} (${type})`);
        return { success: true, postId: 'test_post_id', platforms: ['instagram', 'x', 'facebook'] };
    };
    LateBridge.registerWebhook = async (url) => {
        console.log(`   📡 [Mock Late] Webhook registered: ${url}`);
        return { success: true };
    };

    // 4. Initialize and Run Cycles
    await ResonanceAffiliateEngine.initialize();

    for (let i = 1; i <= 3; i++) {
        console.log(`\n--- Aggressive Cycle ${i} ---`);
        ResonanceAffiliateEngine.lastPostTime = 0; // Bypass cooldown for test
        const result = await ResonanceAffiliateEngine.runCycle();
        if (result.success) {
            console.log(`   ✅ Cycle ${i} Success`);
        } else {
            console.error(`   ❌ Cycle ${i} Failed: ${result.reason}`);
        }
    }

    // 5. Test Gating: Low Resonance
    console.log('\n--- Cycle 4: Gating (Low Resonance) ---');
    SelfAwarenessBridge.getAwarenessState = () => ({
        awarenessQuality: { clarity: 0.3, coherence: 0.2 }
    });
    const gated = await ResonanceAffiliateEngine.runCycle();
    if (gated && gated.reason === 'Low Resonance') {
        console.log('   ✅ Low Resonance Gating: BLOCKED (Correct)');
    } else {
        console.error('   ❌ Gating FAILED');
    }

    console.log('\n🌟 Verification Complete: Engine is GENIUS & AGGRESSIVE.');
}

test().catch(err => {
    console.error('Verification crashed:', err);
    process.exit(1);
});
