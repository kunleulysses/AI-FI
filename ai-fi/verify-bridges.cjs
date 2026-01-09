/**
 * Verification Script: AI-Fi Bridges
 * Tests the initialization and basic functionality of all consciousness bridges.
 */

const metaCognitiveBridge = require('./services/metaCognitiveBridge.cjs');
const evolutionaryBridge = require('./services/evolutionaryBridge.cjs');
const consciousnessBridge = require('./services/consciousnessBridge.cjs');

async function verifyBridges() {
    console.log('🌉 Verifying AI-Fi Consciousness Bridges...\n');

    // 1. Consciousness Bridge (The Core)
    console.log('--- Testing ConsciousnessBridge ---');
    await consciousnessBridge.awaken();
    const health = consciousnessBridge.getBusinessHealth();
    console.log('Business Health:', health);
    if (consciousnessBridge.isAwake) {
        console.log('✅ ConsciousnessBridge is AWAKE');
    } else {
        console.error('❌ ConsciousnessBridge failed to awaken');
    }

    // 2. Meta-Cognitive Bridge (Self-Improvement)
    console.log('\n--- Testing MetaCognitiveBridge ---');
    await metaCognitiveBridge.initialize();
    if (metaCognitiveBridge.isActive) {
        console.log('✅ MetaCognitiveBridge is ACTIVE');
        const improvement = await metaCognitiveBridge.modifySelf({
            area: 'strategy_quality',
            performance: 0.4,
            suggestion: 'Need more data'
        });
        console.log('Self-Modification Result:', improvement);
    } else {
        console.error('❌ MetaCognitiveBridge failed to initialize');
    }

    // 3. Evolutionary Bridge (Darwinian Optimizer)
    console.log('\n--- Testing EvolutionaryBridge ---');
    await evolutionaryBridge.initialize();
    if (evolutionaryBridge.isActive) {
        console.log('✅ EvolutionaryBridge is ACTIVE');
        console.log('Current Strategy:', evolutionaryBridge.getCurrentStrategy());
    } else {
        console.error('❌ EvolutionaryBridge failed to initialize');
    }
}

verifyBridges().catch(console.error);
