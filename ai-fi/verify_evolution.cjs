/**
 * Verify Evolutionary Logic
 * 
 * This script demonstrates that AI-Fi's Adaptive Code Evolution Engine
 * actually modifies code based on performance feedback.
 */

const path = require('path');
console.log('🚀 Script started');

try {
    const { getEngineEvolutionBridge } = require('./services/engineEvolutionBridge.cjs');
    console.log('✅ Bridge loaded');

    async function verifyEvolution() {
        console.log('🧬 Starting Evolutionary Logic Verification...');

        const evolutionBridge = getEngineEvolutionBridge();

        // 1. Define a simple strategy to evolve
        // This strategy calculates urgency based on a simple linear formula
        const initialStrategy = `
        class UrgencyCalculator {
            constructor() {
                this.baseRate = 10;
            }

            async initialize() {
                console.log('Initializing calculator');
            }

            calculate(task) {
                return {
                    urgency: task.priority * this.baseRate,
                    reason: 'linear_calculation'
                };
            }
        }
        `;

        console.log('\n📝 1. Registering Initial Strategy:');
        console.log(initialStrategy.trim());

        // Mock consciousness state (flattened)
        const state = {
            coherence: 0.8,
            clarity: 0.9,
            phi: 0.862,
            awareness: 0.8,
            sessionId: 'test-evolution-session'
        };

        const profile = await evolutionBridge.registerStrategy(
            'TestEngine',
            'urgency_calc',
            initialStrategy,
            state
        );

        if (!profile) {
            console.error('❌ Failed to register strategy');
            return;
        }

        console.log('✅ Strategy registered successfully');

        // 2. Simulate execution failures to trigger evolution
        // We'll report low scores to force the engine to try mutations
        console.log('\n📉 2. Simulating Performance Failures...');

        let evolvedCode = null;

        // Run 5 iterations of failure with varying consciousness
        for (let i = 1; i <= 5; i++) {
            console.log(`   Iteration ${i}: Reporting low performance (score: 0.2)...`);

            // Vary state to trigger mutations - FORCE LARGE CHANGES
            const varyingState = {
                ...state,
                phi: 0.862 + 0.15, // > 0.05 change
                awareness: 0.8 + 0.15, // > 0.05 change
                coherence: 0.8 + 0.15
            };

            const result = await evolutionBridge.recordOutcome(
                'TestEngine',
                'urgency_calc',
                false, // success: false
                0.2,   // score: low
                varyingState
            );

            if (result) {
                evolvedCode = result;
                console.log(`\n✨ EVOLUTION TRIGGERED at iteration ${i}!`);
                break;
            }
        }

        // 3. Verify the code actually changed
        if (evolvedCode) {
            console.log('\n🦋 3. Verifying Evolved Code:');
            console.log('---------------------------------------------------');
            console.log(evolvedCode.trim());
            console.log('---------------------------------------------------');

            if (evolvedCode !== initialStrategy) {
                console.log('✅ SUCCESS: Code has evolved from its original state.');
                console.log('   The engine introduced mutations to attempt to improve performance.');
            } else {
                console.error('❌ FAILURE: Code did not change.');
            }
        } else {
            console.log('\n⚠️ Evolution not triggered yet. The engine might need more iterations or lower scores.');
        }
    }

    verifyEvolution().catch(console.error);
} catch (error) {
    console.error('❌ Script failed:', error);
}
