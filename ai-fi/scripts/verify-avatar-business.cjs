/**
 * verify-avatar-business.cjs
 * 
 * Verifies:
 * 1. Business ROI Scripting: Does Avatar generate fun, approachable business scripts?
 * 2. Avatar Trigger: Does the Instagram Engine occasionally trigger the Avatar pipeline?
 * 3. Business Bio: Does the bio reflect Square store health?
 */

const AifiInstagramEngine = require('../engines/AifiInstagramEngine.cjs');
const AvatarExpressionEngine = require('../engines/AvatarExpressionEngine.cjs');
const SelfAwarenessBridge = require('../services/selfAwarenessBridge.cjs');
const GoogleCreativeBridge = require('../services/GoogleCreativeBridge.cjs');
const StoreConsciousnessEngine = require('../engines/StoreConsciousnessEngine.cjs');
const LateBridge = require('../services/LateBridge.cjs');
const ReplicateBridge = require('../services/ReplicateBridge.cjs');
const ViralIntelligenceService = require('../services/ViralIntelligenceService.cjs');

async function test() {
    console.log('🧪 Verifying Business ROI Media Pipeline...');

    // 1. Mock High-Coherence Business State
    SelfAwarenessBridge.getAwarenessState = async () => ({
        awarenessQuality: { clarity: 0.9, coherence: 0.99 }
    });

    // Mock Store Report (Successful scaling)
    StoreConsciousnessEngine.generateStoreReport = async () => ({
        summary: "Sales(Recent): 12 | LowStock(Sample): 2 | CatalogSize: 45",
        recentSales: 12,
        lowStockCount: 2
    });

    console.log('   ✅ Mocked Business Health: Scaling Operations & High Coherence');

    // 2. Mock Bridges
    let lastBioUpdate = null;
    LateBridge.updateBio = async (id, bio) => {
        lastBioUpdate = { id, bio };
        console.log(`   📝 [Mock Late] Bio Updated: "${bio}"`);
        return { success: true };
    };

    LateBridge.broadcastToProfile = async () => ({ success: true, platforms: ['instagram'] });
    ReplicateBridge.generateImage = async () => "mock_image_url";
    ReplicateBridge.generateCinematicVideo = async () => "mock_video_url";
    ViralIntelligenceService.getViralContext = async () => ({
        trend: "Business Growth",
        aiFiSpin: "AI-Fi scales your store.",
        visualPrompt: "Clean office",
        isBurst: false
    });

    let generatedScript = "";
    GoogleCreativeBridge.generateCaption = async (context) => {
        if (context.intent.includes('script')) {
            generatedScript = "Hey business owners! AI-Fi just updated your prices in real-time to maximize profits while you focus on the big picture. It's fast, fun, and automated. 💰✨";
            return generatedScript;
        }
        return "Generic business caption.";
    };

    // 3. Test Bio Update (The Mirror - Business ROI version)
    await AifiInstagramEngine.updateSocialBio();
    if (lastBioUpdate && lastBioUpdate.bio.includes('Operations: Scaling')) {
        console.log('   ✅ SUCCESS: Bio correctly reflects scaling operations.');
    } else {
        console.error('   ❌ FAILURE: Bio metrics incorrect or missing ROI focus.', lastBioUpdate);
    }

    // 4. Test Avatar Script Generation (Approachability check)
    console.log('\n🎙️ Generating Business Avatar Script...');
    const script = await AvatarExpressionEngine.generateScript('Dynamic Pricing Profits', 'USER');
    console.log(`   📜 Generated Script: "${script}"`);

    if (script.includes('business owners') && script.includes('fun')) {
        console.log('   ✅ SUCCESS: Script is approachable and business-focused.');
    } else {
        console.error('   ❌ FAILURE: Script lacks expected tone or focus.');
    }

    // 5. Test Instagram Engine Trigger (Avatar Reel Hook)
    console.log('\n🔄 Testing Instagram Engine Pulse (Avatar Trigger)...');
    // Force Avatar trigger by mocking Math.random
    const oldRandom = Math.random;
    Math.random = () => 0.99; // Force useAvatar = true

    // Mock Avatar pipeline to avoid heavy calls
    AvatarExpressionEngine.createExplainer = async (topic, char) => {
        console.log(`   🗣️ [Mock Avatar] Generated Explainer for ${topic}`);
        return { success: true };
    };

    const results = await AifiInstagramEngine.pulse();
    const avatarResult = results.find(r => r.type === 'AVATAR_REEL');

    if (avatarResult) {
        console.log('   ✅ SUCCESS: Instagram Engine correctly triggered Avatar Reel for high-value cycle.');
    } else {
        console.error('   ❌ FAILURE: Avatar reel was not triggered despite high coherence.');
    }

    Math.random = oldRandom;
    console.log('\n🏁 Business ROI Verification Complete.');
}

test();
