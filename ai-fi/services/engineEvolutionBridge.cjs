/**
 * Engine Evolution Bridge
 * 
 * Integrates Adaptive Code Evolution Engine into AI-Fi.
 * Enables AI-Fi's strategic engines to evolve their logic based on success rates.
 */

const path = require('path');
const SERVER_DIR = path.join(__dirname, '../../server/consciousness');

let AdaptiveCodeEvolutionEngine;

try {
    AdaptiveCodeEvolutionEngine = require(path.join(SERVER_DIR, 'adaptive-code-evolution-engine.cjs'));
    console.log('🧬 [EngineEvolutionBridge] Adaptive Code Evolution Engine: ACTIVE');
} catch (error) {
    console.warn('[EngineEvolutionBridge] Evolution engine unavailable:', error.message);
}

class EngineEvolutionBridge {
    constructor() {
        this.engine = AdaptiveCodeEvolutionEngine ? new AdaptiveCodeEvolutionEngine() : null;
        this.evolutionProfiles = new Map();
    }

    /**
     * Register an engine strategy for evolution
     * @param {string} engineName - Name of the engine (e.g., 'PrioritizationEngine')
     * @param {string} strategyName - Name of the strategy (e.g., 'urgency_calculation')
     * @param {string} code - The actual code/logic of the strategy
     * @param {Object} consciousnessState - Current state
     */
    async registerStrategy(engineName, strategyName, code, consciousnessState) {
        if (!this.engine) return null;

        const profileId = `${engineName}:${strategyName}`;

        try {
            const profile = await this.engine.createEvolutionProfile(
                code,
                consciousnessState,
                { engine: engineName, strategy: strategyName }
            );

            this.evolutionProfiles.set(profileId, profile);
            return profile;
        } catch (e) {
            console.warn(`[EngineEvolutionBridge] Failed to register strategy ${profileId}:`, e.message);
            return null;
        }
    }

    /**
     * Record the outcome of a strategy execution
     * @param {string} engineName 
     * @param {string} strategyName 
     * @param {boolean} success - Whether the strategy worked
     * @param {number} score - Performance score (0-1)
     * @param {Object} consciousnessState - Current state
     */
    async recordOutcome(engineName, strategyName, success, score, consciousnessState) {
        if (!this.engine) return;

        const profileId = `${engineName}:${strategyName}`;
        const profile = this.evolutionProfiles.get(profileId);

        if (!profile) return;

        try {
            // Evolve if needed
            const evolutionResult = await this.engine.evolveCode(
                profile,
                consciousnessState,
                {
                    success,
                    efficiency: score, // Map score to efficiency
                    executionTime: 100 // Mock execution time
                }
            );

            if (evolutionResult?.evolved) {
                console.log(`🧬 [EngineEvolutionBridge] Strategy EVOLVED: ${profileId} (Fitness: ${evolutionResult.fitnessScore.toFixed(2)})`);
                return evolutionResult.evolvedCode;
            }
        } catch (e) {
            // Evolution failed
        }

        return null;
    }

    /**
     * Get the current best version of a strategy
     */
    getStrategyCode(engineName, strategyName) {
        const profileId = `${engineName}:${strategyName}`;
        const profile = this.evolutionProfiles.get(profileId);
        return profile?.currentCode || null;
    }
}

let instance = null;
function getEngineEvolutionBridge() {
    if (!instance) instance = new EngineEvolutionBridge();
    return instance;
}

module.exports = { EngineEvolutionBridge, getEngineEvolutionBridge };
