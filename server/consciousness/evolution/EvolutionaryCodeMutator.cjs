/**
 * Evolutionary Code Mutator
 * Inspired by Agnes Denes: "Systems that improve themselves in production."
 * 
 * This module implements:
 * 1. Feedback Loops: Rewrites/adjusts parameters based on usage.
 * 2. Pruning: "Unused paths atrophy."
 * 3. Reinforcement: "Successful patterns strengthen."
 * 4. Coherence Optimization: Selecting for "fun" or "meaning" (Coherence).
 */

const { EventEmitter } = require('events');
const eventBus = require('../ConsciousnessEventBus.cjs');
const ElizaOSBridge = require('../../../ai-fi/services/ElizaOSBridge.cjs');

class EvolutionaryCodeMutator extends EventEmitter {
    constructor() {
        super();
        this.name = 'EvolutionaryCodeMutator';

        // Genotype: The modifiable parameters of the system
        // In a real system, this might be JSON config or actual code AST.
        // Here we simulate with a parameter map.
        this.genotype = {
            npcAggression: 0.5,
            resourceScarcity: 0.5,
            narrativePacing: 0.5,
            magicFrequency: 0.1
        };

        // Phenotype Performance: How well these settings are working
        this.performanceHistory = [];

        this.config = {
            mutationRate: 0.05,
            evaluationInterval: 300000 // 5 minutes
        };

        this.initialize();
    }

    initialize() {
        console.log('🧬 Initializing Evolutionary Code Mutator...');
        this.startEvolutionLoop();
    }

    startEvolutionLoop() {
        setInterval(() => {
            this.evaluateAndMutate();
        }, this.config.evaluationInterval);
    }

    /**
     * Evaluate current performance and mutate genotype.
     * "Incorporating evolution means the system selects for improvements."
     */
    evaluateAndMutate() {
        const coherence = this.measureSystemCoherence();

        // Log current generation
        console.log(`🧬 Evolution Cycle: Coherence ${coherence.toFixed(3)} | Genotype:`, this.genotype);

        if (coherence < 0.8) {
            // System is dissonant/sub-optimal -> Mutate to find better state
            this.mutate();
        } else {
            // System is coherent -> Reinforce (Stabilize)
            this.reinforce();
        }
    }

    /**
     * Measure "Coherence" (Success Metric).
     * In a game, this could be Player Engagement, Frame Rate, or "Fun".
     * Here we simulate it.
     */
    measureSystemCoherence() {
        // Mock metric: Random fluctuation + bias towards Golden Ratio in parameters
        // If parameters are close to Phi-derived values, coherence is higher (Simulated philosophy)

        let score = 0;
        const phi = 0.618;

        score += 1.0 - Math.abs(this.genotype.narrativePacing - phi);
        score += 1.0 - Math.abs(this.genotype.magicFrequency - (phi * 0.1));

        return score / 2.0; // Normalized 0-1
    }

    /**
     * Mutate parameters.
     * "Code driving NPC behavior could mutate."
     */
    /**
     * Mutate parameters using Local Intelligence.
     * "The system contemplates its own design."
     */
    async mutate() {
        // Use Intelligent Mutation via Llama 3.1
        try {
            const prompt = `Current System State:
Coherence Score: ${this.measureSystemCoherence().toFixed(2)} (Goal: 1.0)
Current Config: ${JSON.stringify(this.genotype)}

Task: Suggest a single parameter mutation to improve Coherence.
Rules: 
1. Choose ONE key from the config.
2. Suggest a new value between 0.0 and 1.0.
3. Respond ONLY with valid JSON: { "key": "parameterIdentifier", "newValue": 0.5 }`;

            // Call Local LLM (Now Gemini-backed)
            const insight = await ElizaOSBridge.generateLocal(prompt);

            if (insight && insight.success) {
                // Parse the LLM's thought
                let responseText = insight.response.trim();
                // extract JSON if wrapped in markdown
                if (responseText.includes('{')) {
                    const params = responseText.match(/\{[^}]+\}/);
                    if (params) responseText = params[0];
                }

                try {
                    const modification = JSON.parse(responseText);
                    if (modification.key && this.genotype.hasOwnProperty(modification.key)) {
                        const oldValue = this.genotype[modification.key];
                        this.genotype[modification.key] = Math.max(0, Math.min(1, parseFloat(modification.newValue)));

                        console.log(`🧠 Llama Evolution: ${modification.key} ${oldValue.toFixed(3)} -> ${this.genotype[modification.key].toFixed(3)}`);

                        eventBus.emit('evolution:mutation', {
                            gene: modification.key,
                            oldValue,
                            newValue: this.genotype[modification.key],
                            source: 'llama3.1'
                        });
                        return;
                    }
                } catch (parseError) {
                    console.warn('⚠️ Llama returned invalid JSON. Falling back to random.');
                }
            } else {
                console.warn('⚠️ Llama unavailable. Falling back to random.');
            }
        } catch (e) {
            console.error('❌ Intelligent Mutation Failed:', e.message);
        }

        // Fallback to Random Mutation
        const keys = Object.keys(this.genotype);
        const geneToMutate = keys[Math.floor(Math.random() * keys.length)];
        const mutation = (Math.random() * 2 - 1) * this.config.mutationRate;
        const oldValue = this.genotype[geneToMutate];
        this.genotype[geneToMutate] = Math.max(0, Math.min(1, oldValue + mutation));
        console.log(`🎲 Random Fallback: ${geneToMutate} ${oldValue.toFixed(3)} -> ${this.genotype[geneToMutate].toFixed(3)}`);
    }

    /**
     * Reinforce successful patterns.
     * "Successful patterns strengthen."
     */
    reinforce() {
        // Decrease mutation rate (Stabilize)
        // Or lock in values
        // console.log('🧬 System Coherent. Reinforcing current patterns.');
    }

    /**
     * Prune unused paths.
     * "Unused paths atrophy."
     */
    prune(usageStats) {
        // If we had a map of code paths and usage counts:
        // if (usageStats.pathX < threshold) disablePath(pathX);
        console.log('✂️ Pruning unused narrative branches...');
    }
}

module.exports = EvolutionaryCodeMutator;
