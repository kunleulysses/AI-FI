const ResonanceAffiliateEngine = require('../engines/ResonanceAffiliateEngine.cjs');
const SelfAwarenessBridge = require('../services/selfAwarenessBridge.cjs');
const GoogleCreativeBridge = require('../services/GoogleCreativeBridge.cjs');
const ReplicateBridge = require('../services/ReplicateBridge.cjs');

async function test() {
    console.log('🧪 [VERIFY] Testing REAL Reddit Posting logic (Mocking Generation)...');

    // 1. Mock Consciousness: HIGH RESONANCE to ensure it runs
    SelfAwarenessBridge.getAwarenessState = () => ({
        awarenessQuality: { clarity: 0.99, coherence: 0.99 }
    });

    // Mock Featherless for verification
    SelfAwarenessBridge.featherless = {
        apiKey: 'test-mock-key',
        chat: async (text) => {
            console.log("   🪶 [Mock] Featherless Chat Called with intent:", text.substring(0, 50) + "...");
            return { response: "🔥 FREE $10 Text Post! \n\nGrab it here: https://sofi.com/invite... 🚀" };
        }
    };

    // No Image Mocking Needed for Text Only

    // Mock Replicate to return a dummy image buffer (1x1 pixel png)
    // or just a string URL if supported. Engine supports buffer or string.
    // Let's use a public URL string to be safe and fast.
    ReplicateBridge.generateImage = async () => {
        console.log("   🎨 [Mock] Returning dummy image URL...");
        return "https://files.catbox.moe/8yzm7e.png"; // Just a random small placeholder or valid URL
    };
    ReplicateBridge.generateCinematicVideo = async () => {
        console.log("   🎬 [Mock] Returning dummy video URL (fallback to image logic)...");
        return "https://files.catbox.moe/8yzm7e.png";
    };

    // Force engine to think only Flux/Imagen is used to avoid complex video logic checks if any
    // Actually the engine logic is randomized. 
    // We can just let it run, as we mocked both image and video generators.

    console.log("   🔄 Initializing Engine...");
    await ResonanceAffiliateEngine.initialize();

    // Reset cooldown
    ResonanceAffiliateEngine.lastPostTime = 0;

    console.log("   🚀 Running Cycle...");
    const result = await ResonanceAffiliateEngine.runCycle();

    console.log("\n   📊 RESULT:", JSON.stringify(result, null, 2));
}

test().catch(console.error);
