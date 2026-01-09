const geminiService = require('../../gemini.cjs');

/**
 * LLM Adapter Factory
 * Provides unified interface for different LLM providers
 */
const adapter = {
    name: 'gemini',

    async generate(prompt, context = {}) {
        try {
            // Enrich prompt with consciousness metrics if available
            let enrichedPrompt = prompt;
            if (context.consciousnessMetrics) {
                enrichedPrompt = `[Consciousness State: Phi=${context.consciousnessMetrics.phi || 'N/A'}, Awareness=${context.consciousnessMetrics.awareness || 'N/A'}]\n\n${prompt}`;
            }

            const content = await geminiService.generateContent(enrichedPrompt);

            return {
                content,
                metadata: {
                    model: 'gemini-2.5-pro',
                    provider: 'google',
                    timestamp: Date.now()
                }
            };
        } catch (error) {
            console.error('LLM Adapter generation failed:', error);
            throw error;
        }
    },

    // Alias for healing
    async generateCode(prompt, options = {}) {
        const result = await this.generate(prompt, options);
        return result.content;
    }
};

const getAdapter = async (llmName = 'gemini') => adapter;

module.exports = { getAdapter };
