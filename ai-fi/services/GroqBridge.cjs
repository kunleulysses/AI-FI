const path = require('path');
const dotenv = require('dotenv');

// Load environment from multiple locations
dotenv.config();
dotenv.config({ path: path.join(__dirname, '../.env') });
dotenv.config({ path: path.join(__dirname, '../../.env') });

/**
 * GroqBridge.cjs
 * 
 * High-speed inference bridge using Groq's LPU.
 * Best for: Instant trade validation (300+ tokens/sec).
 */
class GroqBridge {
    constructor() {
        this.apiKey = process.env.GROQ_API_KEY;
        this.baseUrl = 'https://api.groq.com/openai/v1/chat/completions';
        if (this.apiKey) {
            console.log(`📡 [GroqBridge] Key Loaded: ${this.apiKey.substring(0, 8)}...${this.apiKey.substring(this.apiKey.length - 4)}`);
        } else {
            console.warn('⚠️ [GroqBridge] GROQ_API_KEY not found in process.env');
        }
    }

    async generateText(prompt, systemPrompt = "You are AI-Fi Predator. Be concise. Return JSON. Real-time relevance only.") {
        const models = ['llama-3.1-8b-instant', 'mixtral-8x7b-32768', 'llama-3.3-70b-versatile'];
        let lastError = null;

        for (const model of models) {
            try {
                const response = await fetch(this.baseUrl, {
                    method: 'POST',
                    headers: {
                        'Authorization': `Bearer ${this.apiKey}`,
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        messages: [
                            { role: 'system', content: systemPrompt },
                            { role: 'user', content: prompt }
                        ],
                        model: model,
                        temperature: 0.7,
                        max_tokens: 1024
                    })
                });

                if (response.ok) {
                    const data = await response.json();
                    return data.choices[0].message.content;
                }

                const errText = await response.text();
                lastError = `Groq ${model} failed: ${errText}`;
            } catch (error) {
                lastError = error.message;
            }
        }

        throw new Error(`All Groq models exhausted: ${lastError}`);
    }
}

module.exports = new GroqBridge();
