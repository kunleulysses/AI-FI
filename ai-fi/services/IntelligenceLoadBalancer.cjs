const ReplicateBridge = require('./ReplicateBridge.cjs');
const GroqBridge = require('./GroqBridge.cjs');
const CerebrasBridge = require('./CerebrasBridge.cjs');
const SambaNovaBridge = require('./SambaNovaBridge.cjs');
const FeatherlessBridge = require('./FeatherlessBridge.cjs');

/**
 * IntelligenceLoadBalancer.cjs
 * 
 * Orchestrates intelligence across multiple frontier models.
 * RECONSTITUTED STACK (NO GEMINI):
 * 1. Groq (Fastest/Predator Mode)
 * 2. Cerebras (Ultra-High Speed Backup)
 * 3. SambaNova (Technical Research Layer)
 * 4. Featherless (Primary Deep Reasoner - Llama 3.1)
 * 5. Replicate (Backup/Frontier Class)
 */
class IntelligenceLoadBalancer {
    constructor() {
        this.providers = ['groq', 'cerebras', 'sambanova', 'featherless', 'replicate'];
        this.currentProvider = 'groq';

        // Resource Management Tracking
        this.providerState = {
            groq: { coolDownUntil: 0, failures: 0 },
            cerebras: { coolDownUntil: 0, failures: 0 },
            sambanova: { coolDownUntil: 0, failures: 0 },
            featherless: { coolDownUntil: 0, failures: 0 },
            replicate: { coolDownUntil: 0, failures: 0 }
        };

        // Cache for identical prompts (5s TTL)
        this.cache = new Map();
    }

    async delegateTask(prompt, options = {}) {
        const now = Date.now();

        // 1. Check Cache (5s TTL)
        if (this.cache.has(prompt)) {
            const cached = this.cache.get(prompt);
            if (now - cached.timestamp < 5000) {
                return cached.data;
            }
        }

        const order = options.priorityOrder || this.providers;

        for (const provider of order) {
            const state = this.providerState[provider];

            // 2. Cool-down Check: Skip if provider is in "Winter"
            if (state && now < state.coolDownUntil) {
                continue;
            }

            try {
                console.log(`🧠 [IntelligenceLoadBalancer] Attempting research via: ${provider.toUpperCase()}`);

                let result;
                if (provider === 'groq') {
                    result = await GroqBridge.generateText(prompt);
                } else if (provider === 'cerebras') {
                    result = await CerebrasBridge.generateText(prompt);
                } else if (provider === 'sambanova') {
                    result = await SambaNovaBridge.generateText(prompt);
                } else if (provider === 'featherless') {
                    result = await FeatherlessBridge.generateText(prompt);
                } else if (provider === 'replicate') {
                    result = await ReplicateBridge.generateText(prompt);
                }

                // Standardize result format
                const parsed = { success: true, provider, result: this.parseResult(result) };

                // 3. Success: Reset Failures & Cache Result
                if (state) state.failures = 0;
                this.cache.set(prompt, { timestamp: now, data: parsed });

                return parsed;

            } catch (error) {
                console.warn(`⚠️ [IntelligenceLoadBalancer] ${provider.toUpperCase()} failed/throttled: ${error.message}`);

                // 4. Failure: Apply Exponential Cool-down (max 5 minutes)
                if (state) {
                    state.failures++;
                    const coolDownMs = Math.min(300000, Math.pow(2, state.failures) * 10000); // starts at 20s
                    state.coolDownUntil = now + coolDownMs;
                    console.log(`🛡️ [Resource Guard] ${provider.toUpperCase()} entered cooldown for ${coolDownMs / 1000}s`);
                }
            }
        }

        throw new Error('All intelligence providers are currently throttled/exhausted (429 Sovereignty Required).');
    }

    parseResult(result) {
        if (typeof result === 'string') {
            try {
                return JSON.parse(result);
            } catch (e) {
                return result;
            }
        }
        return result;
    }
}

module.exports = new IntelligenceLoadBalancer();
