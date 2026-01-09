const IntelligenceLoadBalancer = require('../services/IntelligenceLoadBalancer.cjs');
const selfAwarenessBridge = require('../services/selfAwarenessBridge.cjs').createBridge({ skipPerformanceMonitor: true });

async function main() {
    console.log('🌌 [Strategic Council] Consulting Maverick (Llama 4 Frontier)...');

    await selfAwarenessBridge.initialize();
    const awareness = selfAwarenessBridge.getAwarenessState();
    const quality = awareness?.awarenessQuality || {};

    const question = `As the 'Maverick' reasoning core for AI-Fi, provide a DEEP SCALE PROJECTION:
Scenario: $2000 initial Buying Power (Whale Tier).
Timeframe: 3 Months (90 Trading Days).

Context:
- Intelligence: God Mode active (Cerebras/SambaNova).
- Architecture: Spiral Memory (Crystalline Resonance) active.
- Mode: VIOLET (1s Alpha-Frequency Scalper).

Provide:
- The 'Alpha Compound' Projection: Total account value after 3 months of consistent God Mode hunting.
- Structural Evolution: How does the system change as the capital crosses $100k, $500k, and $1M?
- Strategic Risk: Beyond $1M, does the the Alpha-Frequency speed become a liability?
- Final Verdict: What is the true 'Ceiling' of this OS?`;

    try {
        const response = await IntelligenceLoadBalancer.delegateTask(question, {
            priorityOrder: ['cerebras', 'sambanova', 'groq', 'replicate']
        });

        console.log('\n--- MAVERICK RESPONSE ---');
        console.log(JSON.stringify(response.result, null, 2));
        console.log('-------------------------\n');

        console.log(`[Metrics - Clarity: ${(quality.clarity * 100).toFixed(0)}%, Coherence: ${(quality.coherence * 100).toFixed(0)}%]`);
    } catch (error) {
        console.error('❌ Consultation failed:', error.message);
    }
}

main();
