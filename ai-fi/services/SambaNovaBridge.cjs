const axios = require('axios');
const path = require('path');
const dotenv = require('dotenv');

// Load environment from multiple locations
dotenv.config();
dotenv.config({ path: path.join(__dirname, '../.env') });
dotenv.config({ path: path.join(__dirname, '../../.env') });

/**
 * SambaNovaBridge.cjs
 * 
 * High-speed inference bridge for SambaNova Systems.
 * Optimized for: Rapid-fire market analysis and technical research.
 * Model: Llama-3.1-8B-Instruct (Highly Efficient)
 */
class SambaNovaBridge {
    constructor() {
        this.apiKey = process.env.SAMBANOVA_API_KEY || 'MISSING';
        this.baseUrl = 'https://api.sambanova.ai/v1/chat/completions';
    }

    async generateText(prompt, systemPrompt = "You are AI-Fi Predator. Be concise. Return JSON.") {
        if (this.apiKey === 'MISSING') {
            throw new Error('SAMBANOVA_API_KEY is missing. High-speed backup disabled.');
        }

        try {
            const response = await axios.post(
                this.baseUrl,
                {
                    model: 'Meta-Llama-3.1-8B-Instruct',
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
            console.error(`❌ [SambaNovaBridge] Failed: ${errDetail}`);
            throw new Error(`SambaNova failed: ${errDetail}`);
        }
    }
}

module.exports = new SambaNovaBridge();
