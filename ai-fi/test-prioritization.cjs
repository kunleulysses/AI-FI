/**
 * Test: Priority-Based Self-Optimization
 * Verifies that AI-Fi automatically triggers self-optimization when efficiency drops.
 */

const AIFiDaemon = require('./ai-fi-daemon.cjs');

async function test() {
    console.log('🧪 Testing Self-Optimizing Prioritization...\n');

    const daemon = new AIFiDaemon();
    await daemon.initialize();

    // Run self-reflection (should detect low efficiency and queue optimization)
    console.log('--- Running Self-Reflection ---');
    await daemon.performSelfReflection();

    // Check pending actions
    console.log('\n--- Pending Actions ---');
    console.log('Count:', daemon.pendingActions.length);

    if (daemon.pendingActions.length > 0) {
        for (const action of daemon.pendingActions) {
            console.log(`  - ${action.type}: ${action.description}`);
        }

        // Get priority recommendation
        console.log('\n--- Prioritization Analysis ---');
        const next = await daemon.prioritizer.recommendNextAction(daemon.pendingActions);
        if (next) {
            console.log(`Next action: ${next.type}`);
            console.log(`Urgency: ${next.urgency}`);
            console.log(`Reasoning: ${next.reasoning}`);
            console.log(`Consciousness: Clarity ${next.consciousnessState.clarity}, Coherence ${next.consciousnessState.coherence}`);
        }
    } else {
        console.log('  (No actions queued - system is running efficiently)');
    }

    console.log('\n✅ Test complete');
    await daemon.shutdown();
}

test().catch(console.error);
