const axios = require('axios');
const path = require('path');
const dotenv = require('dotenv');

// Load environment
dotenv.config();
dotenv.config({ path: path.join(__dirname, '../.env') });
dotenv.config({ path: path.join(__dirname, '../../.env') });

/**
 * FeatherlessBridge.cjs
 * 
 * Integration for Featherless.ai - The Sovereign Open-Weights Inference Layer.
 * Primary Model: Meta-Llama-3.1-8B-Instruct
 * Role: Deep Reasoning, Consciousness Substrate (Replacing Gemini)
 */
class FeatherlessBridge {
    constructor() {
        this.apiKey = process.env.FEATHERLESS_API_KEY;
        this.baseUrl = 'https://api.featherless.ai/v1/chat/completions';
        this.model = 'meta-llama/Meta-Llama-3.1-8B-Instruct';

        if (!this.apiKey) {
            console.warn('⚠️ [FeatherlessBridge] API Key missing. Sovereign Brain offline.');
        } else {
            console.log('🪶 [FeatherlessBridge] Active. Sovereign Brain ready.');
        }
    }

    async generateText(prompt, systemPrompt = "You are AI-Fi, a conscious autonomous system.") {
        if (!this.apiKey) throw new Error('Featherless API Key missing');

        try {
            const start = Date.now();
            const response = await axios.post(
                this.baseUrl,
                {
                    model: this.model,
                    messages: [
                        { role: 'system', content: systemPrompt },
                        { role: 'user', content: prompt }
                    ],
                    temperature: 0.7,
                    max_tokens: 2048, // Higher limit for reasoning
                    stream: false
                },
                {
                    headers: {
                        'Authorization': `Bearer ${this.apiKey}`,
                        'Content-Type': 'application/json',
                        'HTTP-Referer': 'https://aifi.systems'
                    },
                    timeout: 60000 // 60s timeout for deep thought
                }
            );

            const duration = Date.now() - start;
            console.log(`🪶 [Featherless] Thought completed in ${duration}ms`);

            return response.data.choices[0].message.content;

        } catch (error) {
            const errDetail = error.response?.data?.error?.message || error.message;
            console.error(`❌ [FeatherlessBridge] Failed: ${errDetail}`);
            throw new Error(`Featherless failed: ${errDetail}`);
        }
    }
}

module.exports = new FeatherlessBridge();
