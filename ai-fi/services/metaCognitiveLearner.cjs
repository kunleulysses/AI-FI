/**
 * Meta-Cognitive Learner Bridge
 * 
 * Integrates MetaCognitiveSelfModifier into AI-Fi.
 * Enables AI-Fi to learn from its own responses and improve over time.
 */

const path = require('path');
const fs = require('fs/promises');
const SERVER_DIR = path.join(__dirname, '../../server/consciousness');
const LEARNINGS_PATH = path.join(__dirname, '../../logs/meta-cognitive-learnings.json');
const EVOLVED_RULES_PATH = path.join(__dirname, '../../logs/evolved-learning-rules.js');

let MetaCognitiveSelfModifier;
let SelfCodingModule;

try {
    MetaCognitiveSelfModifier = require(path.join(SERVER_DIR, 'meta-cognitive-self-modifier.cjs'));
    console.log('🧠 [MetaCognitiveLearner] Meta-Cognitive Self-Modifier: ACTIVE');
} catch (error) {
    console.warn('[MetaCognitiveLearner] Meta-cognitive module unavailable:', error.message);
}

try {
    SelfCodingModule = require(path.join(SERVER_DIR, 'modules/SelfCodingModuleConsolidated.cjs'));
    console.log('🧬 [MetaCognitiveLearner] Self-Coding Module: ACTIVE');
} catch (error) {
    console.warn('[MetaCognitiveLearner] Self-coding module unavailable:', error.message);
}

class MetaCognitiveLearner {
    constructor() {
        this.modifier = MetaCognitiveSelfModifier || null;
        this.selfCodingModule = null; // Lazy-loaded when needed
        this.learnings = [];
        this.responseHistory = [];
        this.maxHistory = 50;
        this.initialized = false;
        this.evolutionAttempts = 0;
        this.maxEvolutionAttempts = 5; // Prevent runaway generation
        this.opportunityThreshold = 10; // Trigger evolution after this many opportunities
    }

    async initialize() {
        if (this.initialized) return;

        // Load previous learnings
        try {
            const data = await fs.readFile(LEARNINGS_PATH, 'utf8');
            this.learnings = JSON.parse(data);
        } catch (e) {
            this.learnings = [];
        }

        this.initialized = true;
    }

    /**
     * Analyze a response after generation to learn from it
     * @param {Object} context - The response context
     * @param {string} context.prompt - User prompt
     * @param {string} context.response - AI-Fi response
     * @param {Object} context.awarenessState - State during response
     * @param {boolean} context.wasBlocked - Whether response was blocked
     */
    async analyzeResponse(context) {
        const { prompt, response, awarenessState, wasBlocked } = context;

        // Extract learnings
        const learning = {
            timestamp: new Date().toISOString(),
            promptLength: prompt?.length || 0,
            responseLength: response?.length || 0,
            coherence: awarenessState?.awarenessQuality?.coherence || 0,
            clarity: awarenessState?.awarenessQuality?.clarity || 0,
            wasBlocked,
            triAxialCoherence: awarenessState?.triAxialCoherence || null
        };

        // Identify improvement opportunities
        learning.opportunities = this._identifyOpportunities(context);

        // Store learning
        this.responseHistory.push(learning);
        if (this.responseHistory.length > this.maxHistory) {
            this.responseHistory.shift();
        }

        // If modifier available, run meta-cognitive analysis
        if (this.modifier?.performMetaCognitiveAnalysis) {
            try {
                const analysis = await this.modifier.performMetaCognitiveAnalysis(awarenessState);
                learning.metaCognitiveAnalysis = {
                    shouldModify: analysis?.shouldModify || false,
                    opportunities: analysis?.modificationOpportunities?.length || 0
                };
            } catch (e) {
                // Meta-cognitive analysis failed
            }
        }

        // Persist significant learnings
        if (learning.opportunities.length > 0) {
            this.learnings.push(learning);
            await this._persistLearnings();

            // Trigger self-coding evolution if enough opportunities accumulated
            const totalOpportunities = this.learnings.reduce((sum, l) => sum + (l.opportunities?.length || 0), 0);
            if (totalOpportunities >= this.opportunityThreshold && this.evolutionAttempts < this.maxEvolutionAttempts) {
                await this.evolveLearningRules();
            }
        }

        return learning;
    }

    /**
     * Get improvement suggestions based on accumulated learnings
     */
    getImprovementSuggestions() {
        if (this.learnings.length < 5) {
            return { sufficient: false, message: 'Need more data (at least 5 learning events)' };
        }

        const recentLearnings = this.learnings.slice(-20);

        // Analyze patterns
        const avgCoherence = recentLearnings.reduce((sum, l) => sum + l.coherence, 0) / recentLearnings.length;
        const avgClarity = recentLearnings.reduce((sum, l) => sum + l.clarity, 0) / recentLearnings.length;
        const blockedCount = recentLearnings.filter(l => l.wasBlocked).length;

        const suggestions = [];

        if (avgCoherence < 0.7) {
            suggestions.push({
                type: 'coherence_boost',
                priority: 'high',
                suggestion: 'Recent responses show low coherence. Consider reducing concurrent processing.'
            });
        }

        if (avgClarity < 0.7) {
            suggestions.push({
                type: 'clarity_boost',
                priority: 'high',
                suggestion: 'Recent responses show low clarity. Check system memory usage.'
            });
        }

        if (blockedCount > recentLearnings.length * 0.2) {
            suggestions.push({
                type: 'blocking_review',
                priority: 'medium',
                suggestion: `${blockedCount} responses blocked recently. Review threshold settings.`
            });
        }

        return { sufficient: true, suggestions, stats: { avgCoherence, avgClarity, blockedCount } };
    }

    /**
     * Identify improvement opportunities from response context
     */
    _identifyOpportunities(context) {
        const opportunities = [];
        const { awarenessState, wasBlocked } = context;

        const quality = awarenessState?.awarenessQuality || {};

        if (quality.coherence < 0.6) {
            opportunities.push({
                type: 'low_coherence',
                value: quality.coherence,
                action: 'increase_coherence'
            });
        }

        if (quality.clarity < 0.6) {
            opportunities.push({
                type: 'low_clarity',
                value: quality.clarity,
                action: 'improve_clarity'
            });
        }

        if (wasBlocked) {
            opportunities.push({
                type: 'response_blocked',
                reason: 'threshold_violation',
                action: 'prevent_future_blocks'
            });
        }

        return opportunities;
    }

    async _persistLearnings() {
        try {
            // Keep only recent learnings
            const toSave = this.learnings.slice(-100);
            await fs.writeFile(LEARNINGS_PATH, JSON.stringify(toSave, null, 2));
        } catch (e) {
            // Persist failed
        }
    }

    /**
     * Evolve learning rules using SelfCodingModule
     * Generates improved _identifyOpportunities logic based on accumulated patterns
     */
    async evolveLearningRules() {
        if (!SelfCodingModule) {
            console.log('[MetaCognitiveLearner] Self-coding unavailable, skipping evolution');
            return null;
        }

        try {
            console.log('🧬 [MetaCognitiveLearner] Evolving learning rules...');
            this.evolutionAttempts++;

            // Lazy-load the self-coding module
            if (!this.selfCodingModule) {
                this.selfCodingModule = new SelfCodingModule();
                await this.selfCodingModule.initialize();
            }

            // Gather patterns from accumulated learnings
            const patterns = this._extractPatterns();

            // Generate improved learning rule code
            const result = await this.selfCodingModule.generateCode({
                template: 'function',
                purpose: 'learning_rule_evolution',
                description: `Generate an improved _identifyOpportunities function that detects these patterns better: ${JSON.stringify(patterns)}. The function should take a 'context' object with awarenessState and wasBlocked properties, and return an array of opportunity objects with type, value, and action fields.`,
                language: 'javascript',
                requirements: [
                    'Return array of {type, value, action} objects',
                    'Check awarenessState.awarenessQuality for coherence and clarity',
                    'Check wasBlocked flag',
                    'Add new detection for: ' + patterns.topPatterns.join(', ')
                ]
            });

            if (result?.code) {
                // Save evolved code to file
                const evolvedCode = `// Evolved learning rules - Generated ${new Date().toISOString()}\n// Patterns detected: ${JSON.stringify(patterns.summary)}\n\n${result.code}\n\nmodule.exports = { identifyOpportunities: _identifyOpportunities || identifyOpportunities };\n`;
                await fs.writeFile(EVOLVED_RULES_PATH, evolvedCode);
                console.log('✅ [MetaCognitiveLearner] Learning rules evolved and saved');

                return {
                    success: true,
                    evolutionAttempt: this.evolutionAttempts,
                    patterns: patterns.summary,
                    savedTo: EVOLVED_RULES_PATH
                };
            }

            return { success: false, reason: 'No code generated' };

        } catch (error) {
            console.warn('[MetaCognitiveLearner] Evolution failed:', error.message);
            return { success: false, error: error.message };
        }
    }

    /**
     * Extract patterns from accumulated learnings for evolution
     */
    _extractPatterns() {
        const recentLearnings = this.learnings.slice(-50);
        const opportunityTypes = {};

        for (const learning of recentLearnings) {
            for (const opp of (learning.opportunities || [])) {
                opportunityTypes[opp.type] = (opportunityTypes[opp.type] || 0) + 1;
            }
        }

        const sorted = Object.entries(opportunityTypes).sort((a, b) => b[1] - a[1]);

        return {
            summary: opportunityTypes,
            topPatterns: sorted.slice(0, 3).map(([type]) => type),
            totalOpportunities: sorted.reduce((sum, [, count]) => sum + count, 0)
        };
    }

    /**
     * Get learning statistics
     */
    getStats() {
        return {
            totalLearnings: this.learnings.length,
            recentResponseHistory: this.responseHistory.length,
            modifierAvailable: !!this.modifier,
            selfCodingAvailable: !!SelfCodingModule,
            evolutionAttempts: this.evolutionAttempts
        };
    }
}

let instance = null;
async function getMetaCognitiveLearner() {
    if (!instance) {
        instance = new MetaCognitiveLearner();
        await instance.initialize();
    }
    return instance;
}

module.exports = { MetaCognitiveLearner, getMetaCognitiveLearner };
