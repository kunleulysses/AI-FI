const SelfAwarenessBridge = require('../services/selfAwarenessBridge.cjs');

async function verify() {
    console.log('🧪 Verifying Featherless Integration...');

    try {
        await SelfAwarenessBridge.initialize();

        // Check if featherless client is active
        if (SelfAwarenessBridge.featherless) {
            console.log('✅ Featherless client instantiated in bridge.');
            if (SelfAwarenessBridge.featherless.apiKey) {
                console.log('✅ Featherless API Key detected.');
            } else {
                console.warn('⚠️ Featherless API Key MISSING in client.');
                // We expect this might fail if key is missing from env
            }
        } else {
            console.error('❌ Featherless client NOT instantiated in bridge.');
        }

        console.log('🧠 Requesting Reflection (should trigger Featherless if active)...');
        const decision = "Execute high-frequency trading strategy override.";

        const result = await SelfAwarenessBridge.reflectOnDecision(decision); // This calls buildReflection

        console.log('\n--- Reflection Result ---');
        console.log('Approved:', result.approved);
        console.log('Confidence:', result.confidence);
        console.log('Reflection Text:', result.reflection);

        if (result.reflection && result.reflection.includes('(Featherless)')) {
            console.log('\n✅ SUCCESS: Integrated Featherless API used for reflection.');
        } else if (result.reflection && result.reflection.includes('(Gemini)')) {
            console.log('\n⚠️ PARTIAL: Used Gemini fallback (Featherless failed or skipped).');
        } else {
            console.log('\n⚠️ FALLBACK: Used local synthesis (No external API).');
        }

    } catch (error) {
        console.error('❌ Verification Failed:', error);
    } finally {
        // Clean exit
        if (SelfAwarenessBridge.shutdown) SelfAwarenessBridge.shutdown();
    }
}

verify();
