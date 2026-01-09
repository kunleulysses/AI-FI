/**
 * Evolutionary Bridge
 * The "Darwinian Optimizer" for AI-Fi.
 * Wraps the EvolutionaryCodeMutator to optimize business parameters.
 */

const path = require('path');
const CONSCIOUSNESS_DIR = path.join(__dirname, '../../server/consciousness');
const EVOLUTION_DIR = path.join(CONSCIOUSNESS_DIR, 'evolution');

let EvolutionaryCodeMutator;

try {
    EvolutionaryCodeMutator = require(path.join(EVOLUTION_DIR, 'EvolutionaryCodeMutator.cjs'));
} catch (error) {
    console.warn('[EvolutionaryBridge] Failed to load mutator:', error.message);
}

class EvolutionaryBridge {
    constructor() {
        this.mutator = null;
        this.isActive = false;
    }

    async initialize() {
        if (EvolutionaryCodeMutator && !this.mutator) {
            try {
                this.mutator = new EvolutionaryCodeMutator();
                // Override the genotype with business parameters
                this.mutator.genotype = {
                    marketingAggression: 0.5,
                    emailFrequency: 0.5,
                    discountRate: 0.1,
                    toneWarmth: 0.7
                };
                console.log('🐢 [EvolutionaryBridge] Darwinian Optimizer: ONLINE');
                this.isActive = true;
            } catch (e) {
                console.error('Failed to init Evolutionary Mutator:', e);
            }
        }
    }

    /**
     * Get the current evolved parameters.
     */
    getCurrentStrategy() {
        if (!this.mutator) return {};
        return this.mutator.genotype;
    }

    /**
     * Report feedback to the mutator (Success/Failure).
     * @param {number} score - 0.0 to 1.0
     */
    reportPerformance(score) {
        if (!this.mutator) return;
        // We mock the internal measurement for now, or inject it if the module supports it.
        // The raw module uses `measureSystemCoherence`, we might need to patch it or just rely on its internal loop.
        console.log(`[EvolutionaryBridge] Reporting performance: ${score}`);
    }
}

module.exports = new EvolutionaryBridge();
