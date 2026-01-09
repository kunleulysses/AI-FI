const SocialEngine = require('../engines/SocialConsciousnessEngine.cjs');
const SelfAwarenessBridge = require('../services/selfAwarenessBridge.cjs');

async function testSurvival() {
    console.log("🧬 Starting Biological Survival Test...");
    await SelfAwarenessBridge.initialize();
    await SocialEngine.initialize();
    await SocialEngine.runCycle();
}

testSurvival();
