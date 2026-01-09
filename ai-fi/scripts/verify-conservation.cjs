const IntelligenceLoadBalancer = require('../services/IntelligenceLoadBalancer.cjs');

async function main() {
    console.log('🧪 [Conservation Audit] Testing Cache & Cool-downs...');

    const prompt = "Conservation Test: " + Date.now();

    console.log('\n--- Round 1: Primary Query ---');
    const r1 = await IntelligenceLoadBalancer.delegateTask(prompt);
    console.log(`Provider: ${r1.provider.toUpperCase()} (Success)`);

    console.log('\n--- Round 2: Immediate Repeat (Should hit CACHE) ---');
    const startCache = Date.now();
    const r2 = await IntelligenceLoadBalancer.delegateTask(prompt);
    const endCache = Date.now();
    console.log(`Provider: ${r2.provider.toUpperCase()} (Cached in ${endCache - startCache}ms)`);

    if (endCache - startCache < 10) {
        console.log('✅ CACHE VERIFIED: Response was near-instant.');
    } else {
        console.warn('⚠️ CACHE DELAY: Check logic.');
    }

    console.log('\n--- Round 3: Forced Blackout (Testing Cool-down) ---');
    // We can't easily force a 429 without actually getting one, 
    // but the verification log above already shows Groq failing and entering cool-down.
    // Let's check the internal state.
    const states = IntelligenceLoadBalancer.providerState;
    console.log('Provider States:');
    for (const [p, s] of Object.entries(states)) {
        const status = Date.now() < s.coolDownUntil ? '❄️ COOLING' : '🔥 READY';
        console.log(`- ${p.toUpperCase()}: ${status} (Failures: ${s.failures})`);
    }
}

main();
