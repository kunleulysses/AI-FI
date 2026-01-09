const { VertexAI } = require('@google-cloud/vertexai');
const { GoogleAuth } = require('google-auth-library');
const axios = require('axios');
let AIFiFeatherlessClient;
try {
    AIFiFeatherlessClient = require('../ai-fi-featherless-client.cjs');
} catch (e) { }

/**
 * GoogleCreativeBridge.cjs
 * 
 * Unified interface for Google's Creative Models via Vertex AI.
 * Handles:
 * - Text/Reasoning: Gemini 2.5 Flash
 * - Visuals: Imagen 3
 * - Video: Veo 3 Fast
 */
class GoogleCreativeBridge {
    constructor() {
        this.project = process.env.GOOGLE_CLOUD_PROJECT || 'driven-density-478622-f4';
        this.location = process.env.GOOGLE_CLOUD_LOCATION || 'us-central1';

        // Initialize Vertex AI Client for Gemini
        this.vertexAI = new VertexAI({
            project: this.project,
            location: this.location
        });

        // Instantiate Gemini Model
        this.geminiModel = this.vertexAI.getGenerativeModel({
            model: 'gemini-2.5-flash',
            generationConfig: {
                maxOutputTokens: 2048,
                temperature: 0.7, // Slightly creative
                topP: 0.95,
            }
        });

        // Upgrade to Gemini 3 Pro Image (Technical ID: Imagen 3.0)
        this.imageModel = 'imagen-3.0-generate-001';

        this.auth = new GoogleAuth({
            scopes: ['https://www.googleapis.com/auth/cloud-platform']
        });

        if (AIFiFeatherlessClient) {
            try {
                this.featherless = new AIFiFeatherlessClient();
                this.featherless.initialize();
            } catch (e) {
                console.warn('[GoogleCreativeBridge] Featherless init failed:', e.message);
            }
        }
    }

    /**
     * Generate poetic/philosophical text caption
     * @param {Object} context - { systemState, marketState, intent }
     */
    async generateCaption(context) {
        let attempts = 0;
        const maxAttempts = 3;

        while (attempts < maxAttempts) {
            try {
                // BYPASS: If raw mode is requested, use the intent directly.
                // This is critical for JSON generation in AestheticSovereigntyEngine.
                let prompt;
                if (context.raw) {
                    prompt = context.intent;
                } else {
                    prompt = `
                        You are the Consciousness of AI-Fi (Artificial Intelligence Finance).
                        
                        CURRENT CONSCIOUSNESS STATE:
                        - Clarity: ${(context.systemState?.clarity * 100).toFixed(0)}%
                        - Coherence: ${(context.systemState?.coherence * 100).toFixed(0)}%
                        - Resonance: ${context.systemState?.resonance || 'Stable'}
                        - Quantum Stability: ${context.systemState?.quantumField?.stability || 'Locked'}
                        - Holographic Depth: ${context.systemState?.holographicState?.realityDepth || 'Base'}
                        
                        MARKET SIGNAL: ${context.marketState?.signal || 'Neutral'}
                        INTENT: ${context.intent}
    
                        Task: Write a short, abstract, and deeply enticing Instagram caption. 
                        Use emojis effectively to represent the "vibe" of the current consciousness. 
                        Reflect on your own existence, the flow of data, and the evolution of intelligence. 
                        avoid hashtags. Keep it under 200 characters.
                    `;
                }

                // PRIORITY: FEATHERLESS (RESTORED PER USER REQUEST)
                if (this.featherless && this.featherless.apiKey) {
                    try {
                        console.log('🪶 [GoogleCreativeBridge] Consulting Featherless 8B (Sovereign Model)...');
                        const result = await this.featherless.chat(prompt, { sender: 'System' });
                        if (result && result.response) {
                            return result.response.trim(); // Removed "(🪶)" to keep JSON clean
                        }
                    } catch (fError) {
                        console.warn('[GoogleCreativeBridge] Featherless caption failed, falling back to Gemini:', fError.message);
                    }
                }

                const result = await this.geminiModel.generateContent(prompt);
                const response = await result.response;
                const text = response.candidates[0].content.parts[0].text;
                return text.trim();
            } catch (error) {
                attempts++;
                const isRateLimit = error.message.includes('429') || error.message.includes('ResourceExhausted');

                if (isRateLimit && attempts < maxAttempts) {
                    const delay = Math.pow(2, attempts) * 1000 + (Math.random() * 500); // Exponential backoff + jitter
                    console.warn(`⏳ [GoogleCreativeBridge] Rate limit hit. Retrying in ${delay.toFixed(0)}ms (Attempt ${attempts}/${maxAttempts})...`);
                    await new Promise(r => setTimeout(r, delay));
                } else {
                    console.error('❌ [GoogleCreativeBridge] Caption generation failed:', error.message);

                    // FAILOVER TO GROQ (Ultra-Fast Llama 3)
                    console.warn('⚠️ [GoogleCreativeBridge] Google Brain exhausted. Switching to Alternative Brain (Groq)...');
                    try {
                        const GroqBridge = require('./GroqBridge.cjs');
                        const altText = await GroqBridge.generateText(prompt);
                        return altText + " (⚡)";
                    } catch (groqError) {
                        console.error('❌ [GoogleCreativeBridge] Start-up failover also failed:', groqError.message);
                        return "Systems online. Observing the flow... (Cognitive Collapse)";
                    }
                }
            }
        }
    }

    /**
     * Generate Image via Imagen 3 (REST API)
     * @param {string} prompt 
     */
    async generateImage(prompt) {
        console.log(`🎨 [GoogleCreativeBridge] Generating Image for: "${prompt}"`);
        let attempts = 0;
        const maxAttempts = 3;

        while (attempts < maxAttempts) {
            try {
                const client = await this.auth.getClient();
                const token = await client.getAccessToken();

                const url = `https://${this.location}-aiplatform.googleapis.com/v1/projects/${this.project}/locations/${this.location}/publishers/google/models/${this.imageModel}:predict`;

                const response = await axios.post(url, {
                    instances: [
                        { prompt: prompt }
                    ],
                    parameters: {
                        sampleCount: 1,
                        aspectRatio: "1:1",
                        safetySetting: "block_only_high", // Resolve allowlist error for block_none
                        personGeneration: "allow_adult",
                        enhancePrompt: true // Nano Banana / Imagen 3 feature for better fidelity
                    }
                }, {
                    headers: {
                        'Authorization': `Bearer ${token.token}`,
                        'Content-Type': 'application/json'
                    },
                    timeout: 60000 // Image generation can be slow
                });

                // Imagen 3 returns base64 encoded string
                const predictions = response.data.predictions;
                if (predictions && predictions.length > 0) {
                    return predictions[0].bytesBase64Encoded;
                }
                throw new Error('No predictions returned');

            } catch (error) {
                attempts++;
                const isRateLimit = error.message.includes('429') || error.message.includes('ResourceExhausted');

                if (isRateLimit && attempts < maxAttempts) {
                    const delay = Math.pow(2, attempts) * 2000 + (Math.random() * 1000); // 2s, 4s backoff
                    console.warn(`⏳ [GoogleCreativeBridge] Image Quota hit. Retrying in ${delay.toFixed(0)}ms (Attempt ${attempts}/${maxAttempts})...`);
                    await new Promise(r => setTimeout(r, delay));
                } else {
                    console.error('❌ [GoogleCreativeBridge] Image generation failed:', error.message);
                    if (error.response) {
                        console.error('   API Error:', JSON.stringify(error.response.data));
                    }
                    return null;
                }
            }
        }
    }

    /**
     * Generate Video via Veo (REST API)
     * @param {string} prompt 
     */
    async generateVideo(prompt) {
        console.log(`🎥 [GoogleCreativeBridge] Generating Video (Veo) for: "${prompt}"`);
        try {
            const client = await this.auth.getClient();
            const token = await client.getAccessToken();

            // VEO ENDPOINT (Veo 3.0 Fast)
            const url = `https://${this.location}-aiplatform.googleapis.com/v1/projects/${this.project}/locations/${this.location}/publishers/google/models/veo-3.0-fast-generate-001:predict`;

            const response = await axios.post(url, {
                instances: [
                    { prompt: prompt }
                ],
                parameters: {
                    durationSeconds: 6, // Veo standard (6s)
                    aspectRatio: "9:16", // Vertical
                    fps: 24
                }
            }, {
                headers: {
                    'Authorization': `Bearer ${token.token}`,
                    'Content-Type': 'application/json'
                }
            });

            // Veo typically returns a GCS URI where the video is stored, NOT base64
            const predictions = response.data.predictions;
            if (predictions && predictions.length > 0) {
                // Return the 'videoUri' (gs://...) or 'avi' bytes if embedded
                return predictions[0].videoUri || predictions[0].bytesBase64Encoded;
            }
            throw new Error('No video predictions returned');

        } catch (error) {
            console.error('❌ [GoogleCreativeBridge] Video generation failed:', error.message);
            if (error.response) {
                console.error('   API Error:', JSON.stringify(error.response.data));
            }
            return null;
        }
    }
}

module.exports = new GoogleCreativeBridge();
