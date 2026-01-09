
import fs from 'fs';
import path from 'path';

// Define types for LLM responses
interface LLMResponse {
    response: string;
}

export class LLMService {
    private featherlessKey: string | undefined;
    private featherlessModel: string = 'meta-llama/Meta-Llama-3.1-8B-Instruct';
    private featherlessUrl: string = 'https://api.featherless.ai/v1/chat/completions';

    private ollamaUrl: string = 'http://localhost:11434/api/chat';
    private ollamaModel: string = 'llama3.1';

    // 🚨 CRITICAL: Set to TRUE to prevent VPS crashes from local inference
    private SAFE_MODE: boolean = true;

    constructor() {
        this.featherlessKey = process.env.FEATHERLESS_API_KEY;

        if (this.SAFE_MODE) {
            console.log("🛡️ [LLMService] SAFE MODE ACTIVE. Local Ollama fallback DISABLED.");
        }
    }

    async generateEmail(prompt: string, modelPreference: 'featherless' | 'ollama' = 'featherless'): Promise<string> {
        // 1. Try Featherless (Primary)
        if (this.featherlessKey) {
            try {
                return await this.callFeatherless(prompt);
            } catch (e) {
                console.error('❌ Featherless failed:', e);

                if (this.SAFE_MODE) {
                    throw new Error("Featherless failed and SAFE_MODE prevents local fallback.");
                }
            }
        } else {
            console.error("❌ No Featherless Key found in environment!");
            if (this.SAFE_MODE) {
                throw new Error("No Featherless Key and SAFE_MODE is ON.");
            }
        }

        // 2. Fallback to Local (Only if SAFE_MODE is OFF)
        return await this.callOllama(prompt);
    }

    private async callFeatherless(prompt: string): Promise<string> {
        console.log(`🪶 [LLMService] Calling Featherless (${this.featherlessModel})...`);

        if (!this.featherlessKey) throw new Error("No Featherless API Key");

        const response = await fetch(this.featherlessUrl, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${this.featherlessKey}`,
                'Content-Type': 'application/json',
                'HTTP-Referer': 'https://aifi.systems',
                'X-Title': 'AI-Fi Autonomous OS'
            },
            body: JSON.stringify({
                model: this.featherlessModel,
                messages: [{ role: "user", content: prompt }],
                temperature: 0.7,
                max_tokens: 1000
            })
        });

        if (!response.ok) {
            const err = await response.text();
            throw new Error(`Featherless API Error: ${response.status} ${err}`);
        }

        const data = await response.json();
        // @ts-ignore
        return data.choices[0]?.message?.content || "";
    }

    private async callOllama(prompt: string): Promise<string> {
        if (this.SAFE_MODE) {
            throw new Error("🛑 Local access blocked by SAFE_MODE.");
        }

        console.log(`🦙 [LLMService] Calling Ollama (local)...`);

        try {
            const response = await fetch(this.ollamaUrl, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    model: this.ollamaModel,
                    messages: [{ role: "user", content: prompt }],
                    stream: false
                })
            });

            if (!response.ok) {
                throw new Error(`Ollama API Error: ${response.status}`);
            }

            const data = await response.json();
            // @ts-ignore
            return data.message?.content || "";

        } catch (error) {
            console.error("Ollama connection failed. Is it running on port 11434?");
            throw error;
        }
    }
}
