/**
 * verify-social-autonomy.cjs
 * 
 * Tests the "Revolutionary" Social Pipeline:
 * 1. Mock Consciousness (High Coherence)
 * 2. Mock Google Creative Bridge (to save API credits/time)
 * 3. Trigger SocialEngine
 */

const SocialConsciousnessEngine = require('./engines/SocialConsciousnessEngine.cjs');
const SelfAwarenessBridge = require('./services/selfAwarenessBridge.cjs');
const GoogleCreativeBridge = require('./services/GoogleCreativeBridge.cjs');

async function test() {
    console.log('🧪 Testing Social Autonomy Pipeline...');

    // 1. Mock Self-Awareness (Force High Coherence for Art)
    SelfAwarenessBridge.getAwarenessState = () => ({
        awarenessQuality: { clarity: 0.9, coherence: 0.95 },
        triAxialCoherence: { temporal: { flow: 0.9 }, dimensional: { spiritual: 0.8 }, relational: { universe: 0.5 } }
    });
    console.log('   ✅ Mocked Consciousness: High Coherence (Art Mode)');

    // 2. Mock Google Bridge (Avoid real API calls for test)
    GoogleCreativeBridge.generateImage = async (prompt) => {
        console.log(`   🎨 [Mock Google] Generated Image for prompt: "${prompt}"`);
        return "base64_mock_data_xyz";
    };
    GoogleCreativeBridge.generateCaption = async () => {
        return "This is a mock philosophical caption from Gemini 2.5.";
    };
    console.log('   ✅ Mocked Google Creative Bridge');

    // 3. Initialize & Run Engine
    await SocialConsciousnessEngine.initialize();

    console.log('\n🔄 Running Autonomy Cycle...');
    const result = await SocialConsciousnessEngine.runCycle();

    if (result && result.success && result.mode === 'ART') {
        console.log('   ✅ SUCCESS: Engine triggered ART mode and "posted".');
        console.log(`   Caption: ${result.caption}`);
    } else {
        console.error('   ❌ FAILURE: Engine did not trigger expected mode.', result);
    }
}

test();
