const SofiViralTextEngine = require('./engines/SofiViralTextEngine.cjs');
const ViralIntelligenceService = require('./services/ViralIntelligenceService.cjs');
const LateBridge = require('./services/LateBridge.cjs');
// const GoogleCreativeBridge = require('./services/GoogleCreativeBridge.cjs'); // Removed

async function verify() {
    console.log('🧪 [VERIFY] Testing SofiViralTextEngine (Local Ollama Version)...');

    // 1. Mock Viral Intelligence
    ViralIntelligenceService.getViralContext = async () => {
        console.log('   [Mock] Fetching viral context...');
        return {
            trend: "AI Automation Boom",
            context: "Companies are automating everything, saving billions."
        };
    };

    // 2. Mock Local Ollama
    // We access the internal ollama client and monkeypatch it
    const engine = SofiViralTextEngine;
    if (!engine.ollama) {
        throw new Error("Engine does not have 'ollama' property. Is it the right version?");
    }

    // Patch initialization
    engine.ollama.initialize = async () => {
        console.log('   [Mock Ollama] Initialized.');
        return true;
    };

    // Patch chat
    engine.ollama.chat = async (prompt) => {
        console.log('   [Mock Ollama] Generating copy...');
        console.log(`   [Mock Ollama] Prompt excerpt: "${prompt.substring(0, 50)}..."`);
        return {
            response: "The AI boom is here. Automate your wealth locally. Stop manual work. Get $10 free. https://www.sofi.com/invite/relay?gcp=... #Money #AI",
            error: false
        };
    };

    // 3. Mock Late Bridge
    LateBridge.broadcastToProfile = async (profileId, media, copy, type, options, platforms) => {
        console.log(`   [Mock] LateBridge called:`);
        console.log(`      - Profile: ${profileId}`);
        console.log(`      - Type: ${type}`);
        console.log(`      - Platforms: ${platforms.join(', ')}`);
        console.log(`      - Copy: "${copy}"`);

        if (type !== 'TEXT') throw new Error('Type must be TEXT');
        if (!platforms.includes('twitter') || !platforms.includes('threads')) throw new Error('Must target twitter and threads');
        if (!copy.includes('sofi.com')) throw new Error('Copy must include link');

        return { success: true, postId: 'mock_text_post_123' };
    };

    // 4. Force Run Pulse
    console.log('\n--- Running Pulse (Force Mode) ---');
    await engine.initialize(); // Ensure initialize is called
    const result = await engine.pulse({ force: true });

    if (result.success) {
        console.log('\n✅ Verification SUCCEEDED: Engine logic is valid with Local Ollama.');
    } else {
        console.error('\n❌ Verification FAILED:', result.error);
        process.exit(1);
    }
}

verify().catch(err => {
    console.error('CRASH:', err);
    process.exit(1);
});
