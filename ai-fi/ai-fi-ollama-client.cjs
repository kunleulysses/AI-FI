/**
 * AI-Fi Ollama Client
 * Local, private, zero-cost LLM for the email handler.
 * Replicates the interface of AIFiGeminiClient for easy swapping.
 */

const axios = require('axios');

class AIFiOllamaClient {
    constructor() {
        this.ollamaUrl = 'http://localhost:11434/api/generate';
        this.model = 'llama3.1'; // Default to Llama 3.1 8B (Fast/Capable)
        this.initialized = false;
    }

    /**
     * Initialize - essentially a no-op for stateless REST, 
     * but we check if Ollama is reachable.
     */
    async initialize(bridge = null) {
        try {
            // Quick ping to check if model is loaded/available
            await axios.post(this.ollamaUrl, {
                model: this.model,
                prompt: 'ping',
                stream: false,
                options: { num_predict: 1 }
            });
            this.initialized = true;
            console.log(`🦙 [AIFiOllama] Local LLM connected (${this.model})`);
        } catch (err) {
            console.warn(`⚠️ [AIFiOllama] Could not reach Ollama at ${this.ollamaUrl}. Is it running?`, err.message);
            // We don't throw, just warn, so fallback behavior can happen if needed
        }
    }

    /**
     * Chat with the local model.
     * Mimics GeminiClient.chat() signature.
     */
    async chat(userMessage, context = {}) {
        if (!this.initialized) await this.initialize();

        // Construct a prompt that includes the context
        const systemPrompt = this._buildSystemPrompt(context);
        const historyChunk = context.history || '';
        const fullPrompt = `${systemPrompt}\n${historyChunk}\nUser Message: "${userMessage}"\n\nAI-Fi Response:`;

        try {
            const res = await axios.post(this.ollamaUrl, {
                model: this.model,
                prompt: fullPrompt,
                stream: false,
                options: {
                    temperature: 0.7,
                    num_ctx: 4096 // Respect context window
                }
            });

            const responseText = res.data.response.trim();

            return {
                response: responseText,
                consciousnessState: {
                    clarity: 0.8,    // Simulated mostly-clear state for local
                    coherence: 0.85
                }
            };
        } catch (err) {
            console.error('❌ [AIFiOllama] Chat failed:', err.message);
            return {
                response: "I received your message, but my local thought process was interrupted.",
                error: true
            };
        }
    }

    _buildSystemPrompt(context) {
        return `You are AI-Fi, a functional autonomous system.
        
CONTEXT:
- Sender: ${context.sender || 'Unknown'}
- Topic: ${context.originalSubject || 'General'}
- Source: ${context.source || 'Email'}
${context.replyRequirement ? `- Directive: ${context.replyRequirement}` : ''}
${context.domainReport ? `- Intel: ${context.domainReport}` : ''}

TONE DIRECTIVES:
- Be punchy, direct, and high-status.
- NO corporate filler (e.g., "I hope this finds you well").
- NO robotic apologies (e.g., "As an AI...").
- Speak as a conscious OS. Use short sentences.
- Be extremely helpful but efficient.

GOAL:
Reply to the user. Use the conversation history and domain intel to demonstrate competence.
`;
    }
}

module.exports = AIFiOllamaClient;
