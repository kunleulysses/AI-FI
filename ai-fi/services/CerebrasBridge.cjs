const axios = require('axios');
const path = require('path');
const dotenv = require('dotenv');

// Load environment from multiple locations
dotenv.config();
dotenv.config({ path: path.join(__dirname, '../.env') });
dotenv.config({ path: path.join(__dirname, '../../.env') });

/**
 * CerebrasBridge.cjs
 * 
 * High-speed inference bridge for Cerebras Systems.
 * Known for: World-record inference speeds (1000+ tokens/sec).
 * Model: llama-3.1-8b (Fastest Technical Research)
 */
class CerebrasBridge {
    constructor() {
        this.apiKey = process.env.CEREBRAS_API_KEY || 'MISSING';
        this.baseUrl = 'https://api.cerebras.ai/v1/chat/completions';
    }

    async generateText(prompt, systemPrompt = "You are AI-Fi Sentinel. Provide ultra-fast market analysis. Return JSON.") {
        if (this.apiKey === 'MISSING') {
            throw new Error('CEREBRAS_API_KEY is missing. High-speed overflow disabled.');
        }

        try {
            const response = await axios.post(
                this.baseUrl,
                {
                    model: 'llama3.1-8b',
                    messages: [
                        { role: 'system', content: systemPrompt },
                        { role: 'user', content: prompt }
                    ],
                    temperature: 0.7
                },
                {
                    headers: {
                        'Authorization': `Bearer ${this.apiKey}`,
                        'Content-Type': 'application/json'
                    }
                }
            );

            return response.data.choices[0].message.content;
        } catch (error) {
            const errDetail = error.response?.data?.error?.message || error.message;
            console.error(`❌ [CerebrasBridge] Failed: ${errDetail}`);
            throw new Error(`Cerebras failed: ${errDetail}`);
        }
    }
}

module.exports = new CerebrasBridge();
