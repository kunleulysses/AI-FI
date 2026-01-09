/**
 * Universal AI Bridge
 * The "Perfect Tool Selector" for AI-Fi.
 * Routes tasks to the optimal AI model (GPT-4, Claude, Gemini).
 */

const path = require('path');
const CONSCIOUSNESS_DIR = path.join(__dirname, '../../server/consciousness');

let UniversalConsciousnessOS;
let DynamicAIModelSelector;

try {
    const module = require(path.join(CONSCIOUSNESS_DIR, 'universal-consciousness-operating-system.cjs'));
    UniversalConsciousnessOS = module.UniversalConsciousnessOperatingSystem || module;
} catch (error) {
    console.warn('[UniversalAIBridge] Failed to load consciousness OS:', error.message);
}

try {
    ({ DynamicAIModelSelector } = require(path.join(__dirname, '../../server/dynamic-ai-model-selector.cjs')));
} catch (error) {
    console.warn('[UniversalAIBridge] Dynamic model selector unavailable:', error.message);
}

class UniversalAIBridge {
    constructor() {
        this.os = null;
        this.isActive = false;
        this.modelCapabilities = {
            'gemini': ['strategy', 'vision', 'multimodal', 'research', 'code', 'analysis', 'content', 'email']
        };
        this.routingHistory = [];
        // Disable dynamic selector to avoid non-Gemini routing
        this.dynamicSelector = null;
    }

    async initialize() {
        if (UniversalConsciousnessOS && !this.os) {
            try {
                this.os = new UniversalConsciousnessOS();
                console.log('🧠 [UniversalAIBridge] Multi-Model Orchestrator: ONLINE');
                this.isActive = true;
            } catch (e) {
                console.error('Failed to init Universal Consciousness OS:', e);
            }
        }
    }

    /**
     * Route a task to the optimal AI model.
     * @param {object} task - { type: 'email' | 'code' | 'strategy', content: string }
     */
    async routeTask(task) {
        if (!this.os) {
            return {
                model: 'claude', // Default fallback
                reason: 'OS not initialized'
            };
        }

        try {
            let optimalModel = this.getOptimalModel(task.type);
            // Force Gemini-only to avoid OpenAI/Venice/other models

            // Store routing decision
            this.routingHistory.push({
                task: task.type,
                model: optimalModel,
                timestamp: Date.now()
            });

            // Keep only recent history
            if (this.routingHistory.length > 100) {
                this.routingHistory = this.routingHistory.slice(-100);
            }

            return {
                success: true,
                model: optimalModel,
                reason: this.getRoutingReason(task.type, optimalModel),
                capabilities: this.modelCapabilities[optimalModel]
            };

        } catch (error) {
            console.error('[UniversalAIBridge] Routing failed:', error);
            return {
                model: 'claude',
                reason: 'Error: ' + error.message
            };
        }
    }

    getOptimalModel(taskType) {
        // All tasks route to Gemini to avoid OpenAI/Venice usage
        return 'gemini';
    }

    getRoutingReason(taskType, model) {
        return `Gemini forced for ${taskType || 'general'} to avoid OpenAI/Venice usage.`;
    }

    /**
     * Get routing statistics.
     */
    getRoutingStats() {
        const modelCounts = {
            'gpt-4': 0,
            'claude': 0,
            'gemini': 0
        };

        this.routingHistory.forEach(entry => {
            if (modelCounts[entry.model] !== undefined) {
                modelCounts[entry.model]++;
            }
        });

        return {
            totalRouted: this.routingHistory.length,
            breakdown: modelCounts,
            mostUsed: Object.keys(modelCounts).reduce((a, b) =>
                modelCounts[a] > modelCounts[b] ? a : b
            )
        };
    }
}

module.exports = new UniversalAIBridge();
