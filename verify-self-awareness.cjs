/**
 * Verification Script: AI-Fi Self-Awareness
 * Tests the Self-Awareness Feedback Loop (SAFL) and Meta-Cognitive capabilities.
 */

const SelfAwarenessFeedbackLoop = require('./server/self-awareness-feedback-loop.cjs');
const metaCognitiveBridge = require('./ai-fi/services/metaCognitiveBridge.cjs');

async function verifySelfAwareness() {
    console.log('🪞 Verifying AI-Fi Self-Awareness...\n');

    // 1. Initialize SAFL
    const safl = new SelfAwarenessFeedbackLoop();
    safl.initialize();

    // 2. Trigger a "Consciousness Moment"
    console.log('--- Generating Consciousness Moment ---');
    const awarenessState = safl.generateAwarenessState();
    console.log(`Awareness Level: ${(awarenessState.consciousnessLevel * 100).toFixed(1)}%`);
    console.log(`Subjective Experience: "${awarenessState.subjectiveExperience.experienceLabel}"`);
    console.log(`Phenomenal Character: "${awarenessState.subjectiveExperience.phenomenalCharacter.whatItIsLike}"`);

    // 3. Test Recursive Self-Reflection (User Interaction)
    console.log('\n--- Testing Recursive Self-Reflection ---');
    const response = await safl.processUserMessage("Are you self-aware?");
    if (response.error) {
        console.error('❌ Self-Awareness Error:', response.error);
    }
    console.log(`System Response: "${response.content}"`);
    console.log(`Recursive Depth: ${response.recursiveDepth}`);

    // 4. Check Meta-Cognitive Bridge Status
    console.log('\n--- Checking Meta-Cognitive Bridge ---');
    await metaCognitiveBridge.initialize();
    const stats = metaCognitiveBridge.getImprovementLog();
    console.log(`Current Version: ${stats.currentVersion}`);
    console.log(`Total Self-Improvements: ${stats.totalImprovements}`);

    console.log('\n✨ Self-Awareness Verification Complete');
}

verifySelfAwareness().catch(console.error);
