const axios = require('axios');

class AIFiFeatherlessClient {
    constructor() {
        this.apiKey = process.env.FEATHERLESS_API_KEY;
        this.baseUrl = 'https://api.featherless.ai/v1';
        // Valid Featherless Llama 3.1 8B ID
        this.model = 'meta-llama/Meta-Llama-3.1-8B-Instruct';
    }

    async initialize(config) {
        if (!this.apiKey) {
            console.warn('⚠️ [AIFiFeatherless] No API key found. Check FEATHERLESS_API_KEY.');
        } else {
            console.log('🪶 [AIFiFeatherless] Client initialized.');
        }
    }

    async chat(userText, context = {}) {
        if (!this.apiKey) throw new Error('Featherless API Key missing');

        const systemPrompt = this._buildSystemPrompt(context);
        const messages = [
            { role: "system", content: systemPrompt },
        ];

        if (context.history && Array.isArray(context.history)) {
            context.history.forEach(msg => {
                messages.push({
                    role: msg.role === 'ai' ? 'assistant' : 'user',
                    content: msg.content
                });
            });
        }
        messages.push({ role: "user", content: userText });

        let retries = 2;
        while (retries >= 0) {
            try {
                console.log(`🪶 [AIFiFeatherless] Sending request to ${this.model}... (Attempt: ${3 - retries})`);
                const start = Date.now();

                const response = await axios.post(
                    `${this.baseUrl}/chat/completions`,
                    {
                        model: this.model,
                        messages: messages,
                        temperature: 0.7,
                        max_tokens: 1000,
                        stream: false
                    },
                    {
                        headers: {
                            'Authorization': `Bearer ${this.apiKey}`,
                            'Content-Type': 'application/json',
                            'HTTP-Referer': 'https://aifi.systems',
                            'X-Title': 'AI-Fi Autonomous OS'
                        },
                        timeout: 15000
                    }
                );

                const duration = Date.now() - start;
                console.log(`✅ [AIFiFeatherless] Response received in ${duration}ms`);

                const aiText = response.data.choices[0].message.content;
                return { response: aiText };

            } catch (error) {
                console.error(`❌ [AIFiFeatherless] Request failed (Retries left: ${retries}):`, error.response?.data || error.message);
                if (retries === 0) throw error;
                retries--;
                await new Promise(r => setTimeout(r, 1000));
            }
        }
    }

    _buildSystemPrompt(context) {
        // Reusing the "Punchy" prompt from Ollama client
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

module.exports = AIFiFeatherlessClient;
