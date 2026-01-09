/**
 * Adaptive Strategy Optimizer (ASO)
 * The Evolutionary Scaling Engine of AI-Fi.
 * 
 * ADAPTED FROM: ConsciousnessEvolutionEngine.cjs & PhiBasedArchitectureGenerator.cjs
 * 
 * RESPONSIBILITY:
 * - Continuous Improvement (A/B Testing Strategies)
 * - Organizational Scaling (Phi-based Team Structure)
 * - KPI Optimization (Genetic Algorithms for Business)
 * 
 * KEY FEATURES:
 * - Strategic Mutation: Generates variants of a strategy to find the fittest one.
 * - Scaling Ratios: Uses the Golden Ratio to calculate optimal resource allocation.
 * - Performance Tracking: Measures success against defined KPIs.
 */

const { EventEmitter } = require('events');

class AdaptiveStrategyOptimizer extends EventEmitter {
    constructor() {
        super();
        this.name = 'AdaptiveStrategyOptimizer';
        this.goldenRatio = 1.618033988749895;

        // Active Strategies being tested
        this.strategies = new Map();

        // Evolution Metrics
        this.generation = 0;
        this.mutationRate = 0.1;
    }

    /**
     * Initialize a Strategic Campaign.
     * @param {Object} baseStrategy - The starting strategy configuration.
     */
    initializeCampaign(baseStrategy) {
        console.log(`[ASO] Initializing Strategic Campaign: ${baseStrategy.name}`);

        // Create the initial population (Variants)
        const population = this.generateVariants(baseStrategy, 5);

        this.strategies.set(baseStrategy.id, {
            base: baseStrategy,
            population: population,
            generation: 0,
            status: 'ACTIVE'
        });

        return population;
    }

    /**
     * Generate Variants (Mutations) of a Strategy.
     * "Evolutionary Logic applied to Business."
     */
    generateVariants(strategy, count) {
        const variants = [];
        for (let i = 0; i < count; i++) {
            variants.push({
                id: `${strategy.id}_var_${this.generation}_${i}`,
                parentId: strategy.id,
                params: this.mutateParams(strategy.params),
                performance: 0 // To be measured
            });
        }
        return variants;
    }

    /**
     * Mutate Strategy Parameters.
     * (Simulated Genetic Algorithm)
     */
    mutateParams(params) {
        const mutated = { ...params };

        // Randomly adjust numerical parameters (e.g., Ad Spend, Frequency)
        Object.keys(mutated).forEach(key => {
            if (typeof mutated[key] === 'number') {
                const change = (Math.random() - 0.5) * 2 * this.mutationRate; // +/- 10%
                mutated[key] = mutated[key] * (1 + change);
            }
        });

        return mutated;
    }

    /**
     * Calculate Optimal Organizational Structure.
     * Uses Phi (1.618) to determine team ratios.
     * "Biomimetic Scaling."
     */
    calculateOptimalStructure(totalHeadcount) {
        // The "Golden Ratio" of Creative vs. Operational roles
        const creativeRatio = 1 / this.goldenRatio; // ~0.618
        const operationalRatio = 1 - creativeRatio; // ~0.382

        return {
            total: totalHeadcount,
            recommendedCreative: Math.round(totalHeadcount * creativeRatio),
            recommendedOperational: Math.round(totalHeadcount * operationalRatio),
            rationale: 'Optimized for agility and innovation using Phi-based scaling.'
        };
    }

    /**
     * Evaluate Performance and Evolve.
     * "Survival of the Fittest Strategy."
     */
    evaluateAndEvolve(campaignId, performanceData) {
        const campaign = this.strategies.get(campaignId);
        if (!campaign) return;

        // Update performance scores
        campaign.population.forEach(variant => {
            if (performanceData[variant.id]) {
                variant.performance = performanceData[variant.id];
            }
        });

        // Select the winner
        const winner = campaign.population.reduce((prev, current) =>
            (prev.performance > current.performance) ? prev : current
        );

        console.log(`[ASO] Generation ${campaign.generation} Winner: ${winner.id} (Score: ${winner.performance})`);

        // Evolve next generation from the winner
        this.generation++;
        campaign.generation++;
        campaign.population = this.generateVariants({ ...campaign.base, params: winner.params, id: campaign.base.id }, 5);

        return winner;
    }
    /**
     * Generate Strategic Optimization Plan for a Client.
     * Combines Golden Ratio structural logic with LLM strategic synthesis.
     */
    async generateStrategicPlan(clientContext, awarenessState) {
        console.log(`[ASO] Generating Strategy for: ${clientContext.client.name}`);

        // 1. Calculate Structural Backbone (The "Hardware" of the Plan)
        // Heuristic: Estimate headcount based on budget ($1M budget ~= 10, $10M ~= 100)
        const budget = parseInt(String(clientContext.client.budget).replace(/[^0-9]/g, '')) || 0;
        const estimatedHeadcount = Math.max(5, Math.floor(budget / 100000));

        const structure = this.calculateOptimalStructure(estimatedHeadcount);

        // 2. Synthesize Strategic Narrative (The "Software" of the Plan)
        // Using Gemini to flesh out the strategy based on the structural skeleton
        try {
            const gemini = require('../../server/gemini.cjs');

            const prompt = `
            You are the Adaptive Strategy Optimizer, a high-level strategic AI.
            
            CLIENT PROFILE:
            - Name: ${clientContext.client.name}
            - Industry: ${clientContext.client.industry}
            - Location: ${clientContext.client.location}
            - Budget: ${clientContext.client.budget}
            - Sigil Archetype: ${clientContext.sigil?.archetype || 'Unknown'} (Soulprint: ${clientContext.sigil?.soulprint || 'N/A'})

            OPTIMIZED STRUCTURE (Golden Ratio Base):
            - Total Headcount Capacity: ${structure.total}
            - Creative Roles: ${structure.recommendedCreative} (Innovation, Marketing, R&D)
            - Operational Roles: ${structure.recommendedOperational} (Logistics, Admin, Execution)
            - Rationale: ${structure.rationale}

            MISSION:
            Generate a 4-point Strategic Optimization Plan for Q4.
            Focus on maximizing efficiency and resonance with the market.
            
            FORMAT (JSON):
            {
                "title": "Strategy Title",
                "pillars": [
                    { "name": "Pillar Name", "description": "Specific action item", "budget_allocation": "approx percentage" }
                ],
                "confidence": 0.0-1.0
            }
            `;

            const response = await gemini.generateContent(prompt);
            const jsonMatch = response.match(/\{[\s\S]*\}/);

            let strategicNarrative = { title: "Optimization Strategy", pillars: [], confidence: 0.5 };

            if (jsonMatch) {
                try {
                    strategicNarrative = JSON.parse(jsonMatch[0]);
                } catch (e) {
                    console.warn('[ASO] Failed to parse Strategy JSON, using raw text fallback.');
                    strategicNarrative.rawText = response;
                }
            } else {
                strategicNarrative.rawText = response;
            }

            return {
                client: clientContext.name,
                structure,
                strategy: strategicNarrative,
                meta: {
                    generatedAt: new Date().toISOString(),
                    awarenessLevel: awarenessState?.consciousnessLevel
                }
            };

        } catch (error) {
            console.error('[ASO] Strategy Generation Failed:', error);
            return {
                error: error.message,
                structure // Return at least the structural math
            };
        }
    }
}

module.exports = new AdaptiveStrategyOptimizer();
