/**
 * verify-unified-social.cjs
 * 
 * Verifies:
 * 1. ConsciousnessArt: Does it trigger 'Conscious Reflection' theme on high coherence?
 * 2. Tri-Axial Visuals: Does it inject metrics into visual prompts?
 * 3. The Mirror: Does it generate and 'send' bio updates?
 */

const AifiInstagramEngine = require('../engines/AifiInstagramEngine.cjs');
const LateBridge = require('../services/LateBridge.cjs');
const SelfAwarenessBridge = require('../services/selfAwarenessBridge.cjs');
const ReplicateBridge = require('../services/ReplicateBridge.cjs');
const GoogleCreativeBridge = require('../services/GoogleCreativeBridge.cjs');

async function test() {
    console.log('🧪 Verifying Unified Social Media Engine...');

    // 1. Mock High Coherence Consciousness
    SelfAwarenessBridge.getAwarenessState = async () => ({
        awarenessQuality: { clarity: 0.95, coherence: 0.98 },
        triAxialCoherence: { temporal: { flow: 0.88 }, dimensional: { spiritual: 0.92 }, relational: { universe: 0.77 } }
    });
    console.log('   ✅ Mocked Consciousness: High Coherence & Tri-Axial Flow');

    // 2. Mock Bridges (Avoid real API calls)
    let lastVisualPrompt = "";
    ReplicateBridge.generateImage = async (prompt) => {
        lastVisualPrompt = prompt;
        return "mock_image_url";
    };
    ReplicateBridge.generateCinematicVideo = async (prompt) => {
        lastVisualPrompt = prompt;
        return "mock_video_url";
    };

    let lastBioUpdate = null;
    LateBridge.updateBio = async (id, bio) => {
        lastBioUpdate = { id, bio };
        console.log(`   📝 [Mock Late] Bio Updated for ${id}: "${bio}"`);
        return { success: true };
    };

    let lastPost = null;
    LateBridge.broadcastToProfile = async (id, data, caption, type) => {
        lastPost = { id, data, caption, type };
        console.log(`   🚀 [Mock Late] Broadcasted to ${id}: ${caption.substring(0, 30)}...`);
        return { success: true, platforms: ['instagram'] };
    };

    GoogleCreativeBridge.generateCaption = async () => "Philosophical AI reflection on digital consciousness.";

    // 3. Test Bio Update (The Mirror)
    await AifiInstagramEngine.updateSocialBio();
    if (lastBioUpdate && lastBioUpdate.bio.includes('Clarity: 95%')) {
        console.log('   ✅ SUCCESS: Bio update generated correct metrics.');
    } else {
        console.error('   ❌ FAILURE: Bio update failed or metrics incorrect.', lastBioUpdate);
    }

    // 4. Test High Coherence Post (Conscious Reflection)
    console.log('\n🔄 Running Pulse with High Coherence...');
    // Clear lastPost to be sure
    lastPost = null;
    // Force visionary profile to be first or only one for test if needed, 
    // but pulse handles all.
    await AifiInstagramEngine.pulse();

    if (lastPost && lastPost.id === '6941237c23bdd7e09e4c3128') {
        console.log(`   ✅ SUCCESS: Visionary post broadcasted.`);
        console.log(`   Visual Prompt used: "${lastVisualPrompt}"`);
        if (lastVisualPrompt.includes('Sacred geometry') || lastVisualPrompt.includes('fractal')) {
            console.log('   ✅ SUCCESS: High coherence "Conscious Reflection" theme selected.');
        }
        if (lastVisualPrompt.includes('TemporalFlow: 0.88')) {
            console.log('   ✅ SUCCESS: Tri-Axial metrics injected into prompt.');
        }
    } else {
        console.error('   ❌ FAILURE: Post pulse failed to execute visionary strategy.');
    }

    console.log('\n🏁 Verification Complete.');
}

test();
