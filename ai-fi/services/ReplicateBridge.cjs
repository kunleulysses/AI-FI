const axios = require('axios');

/**
 * ReplicateBridge.cjs
 * 
 * Interface for Replicate API to access external GPU-heavy models 
 * (Kling, SadTalker, MiniMax) for Avatar Video Generation.
 */
class ReplicateBridge {
    constructor() {
        this.apiKey = process.env.REPLICATE_API_TOKEN || 'r8_2csszPEJtHl0JUMkXzLql4OINyA6Cht2g89Mt';
        this.baseUrl = 'https://api.replicate.com/v1';

        // Models configuration
        this.models = {
            // Cinematic Pipeline Models
            kling_pro: "kwaivgi/kling-v1.6-pro", // Image-to-Video (Cinematic)
            video_retalking: "cjwbw/video-retalking:d06283373c0993098553258837be70487053e144a99371dc69542a1ad90f3be03", // Lip Sync

            // Text / LLM (The "Alternative Brain" - Dec 2025 Frontier)
            llama_4_maverick: "meta/llama-4-maverick-instruct", // High-end reasoning MoE
            deepseek_v3_2: "deepseek/deepseek-v3.2-instruct",  // Sparse Attention elite
            llama_3_70b: "meta/meta-llama-3-70b-instruct",

            // Sora 2 for high-end video with synchronized audio
            sora_2: "openai/sora-2",
            // Switched to XTTS-v2 for reliable API access
            f5_tts: "lucataco/xtts-v2:684bc3855b37866c9c65add5043a9593a384e91274646bd839446c59d1df52b0",
            flux_pro: "black-forest-labs/flux-1.1-pro-ultra"
        };
    }

    /**
     * Generate an Avatar Video from Audio and Image
     * @param {string} audioUrl - Public URL of the speech audio
     * @param {string} avatarUrl - Public URL of the avatar image
     * @returns {Promise<string>} videoUrl
     */
    async generateAvatarVideo(audioUrl, avatarUrl) {
        if (this.apiKey === 'MISSING_KEY') {
            console.warn('⚠️ [ReplicateBridge] No API Token provided. Returning Mock URL.');
            await new Promise(r => setTimeout(r, 2000));
            return "https://mock-video-url.mp4";
        }

        console.log(`🎬 [ReplicateBridge] Starting prediction (SadTalker)...`);

        try {
            // 1. Start Prediction
            // Using a popular implementation of sadtalker or similar on Replicate
            // This is a generic implementation adaptable to specific model versions
            const startResponse = await axios.post(
                `${this.baseUrl}/predictions`,
                {
                    version: this.models.sadtalker,
                    // For now, using a standard "model" endpoint if available or falling back to version
                    // Better to use the owner/name format if creating prediction via that endpoint
                    input: {
                        source_image: avatarUrl,
                        driven_audio: audioUrl,
                        enhancer: "gfpgan"
                    }
                },
                {
                    headers: {
                        'Authorization': `Token ${this.apiKey}`,
                        'Content-Type': 'application/json'
                    }
                }
            );

            const prediction = startResponse.data;
            console.log(`   ⏳ Prediction started: ${prediction.id}`);

            // 2. Poll for completion
            let result = await this.pollPrediction(prediction.urls.get);

            if (result.status === 'succeeded') {
                console.log(`   ✅ Video Generated!`);
                return result.output; // Usually the video URL
            } else {
                throw new Error(`Prediction failed: ${result.status} - ${result.error}`);
            }

        } catch (error) {
            console.error('❌ [ReplicateBridge] Generation failed:', error.response?.data || error.message);
            throw error;
        }
    }

    /**
     * Poll a prediction URL until completion
     */
    async pollPrediction(url) {
        while (true) {
            const response = await axios.get(url, {
                headers: { 'Authorization': `Token ${this.apiKey}` }
            });

            const result = response.data;
            if (result.status === 'succeeded' || result.status === 'failed' || result.status === 'canceled') {
                return result;
            }

            // Wait 2 seconds before retry
            await new Promise(resolve => setTimeout(resolve, 2000));
        }
    }

    /**
     * Generate Expressive Speech (F5-TTS)
     * @param {string} text - Text to speak
     * @param {string} refAudioUrl - Optional reference audio for cloning (10-15s)
     * @returns {Promise<string>} audioUrl
     */
    async generateSpeech(text, refAudioUrl = null) {
        if (this.apiKey === 'MISSING_KEY') return "https://mock-audio-url.mp3";
        console.log(`🎙️ [ReplicateBridge] Generating Legendary Speech (XTTS-v2)...`);

        try {
            // XTTS-v2 Parameters:
            // text: string
            // speaker_wav: URL to reference audio
            // language: en
            const ref_audio = refAudioUrl || "https://replicate.delivery/pbxt/Jt79w0xsT64R1JsiJ0GPx29JqunH1G2l9v8m80Z3qZ3398D9/male.wav";

            const output = await this.runPrediction(this.models.f5_tts, {
                text: text,
                speaker_wav: ref_audio,
                language: 'en',
                cleanup_voice: true
            });
            console.log(`   ✅ Speech Generated: ${output}`);
            return output; // Returns URL
        } catch (error) {
            console.error('❌ [ReplicateBridge] Speech/XTTS failed:', error.message);
            throw error;
        }
    }

    /**
     * Generate Legendary Image (Flux 1.1 Pro Ultra)
     * @param {string} prompt 
     */
    async generateImage(prompt) {
        if (this.apiKey === 'MISSING_KEY') return "https://mock-image.png";
        console.log(`🎨 [ReplicateBridge] Generating Legendary Image (Flux 1.1 Pro Ultra)...`);

        try {
            const output = await this.runPrediction(this.models.flux_pro, {
                prompt: prompt,
                aspect_ratio: "16:9",
                output_format: "png", // Instagram/Social compatibility
                safety_tolerance: 5,
                raw: false // Composition preference for marketing
            });
            console.log(`   ✅ Image Generated!`);
            return output;
        } catch (error) {
            console.error('❌ [ReplicateBridge] Flux failed:', error.message);
            throw error;
        }
    }

    /**
     * Generate Cinematic Video (Sora 2)
     * @param {string} prompt 
     * @param {string} imageUrl - Optional starting frame
     */
    async generateCinematicVideo(prompt, imageUrl = null) {
        if (this.apiKey === 'MISSING_KEY') return "https://mock-video-url.mp4";
        console.log(`🎬 [ReplicateBridge] Generating Cinematic Video (Sora 2)...`);

        try {
            // Sora 2 Input Schema:
            // prompt (string), seconds (integer), aspect_ratio (string), input_reference (uri)
            const input = {
                prompt,
                seconds: 4, // Must be 4, 8, or 12
                aspect_ratio: "landscape" // Must be "landscape" or "portrait"
            };
            if (imageUrl) input.input_reference = imageUrl;

            const output = await this.runPrediction(this.models.sora_2, input);
            console.log(`   ✅ Video Generated: ${output}`);
            return output;
        } catch (error) {
            console.error('❌ [ReplicateBridge] Sora failed:', error.message);
            throw error;
        }
    }

    /**
     * Generic Prediction Runner (Start + Poll)
     */
    async runPrediction(versionOrModel, input, retries = 3) {
        const isVersion = versionOrModel.length > 50; // Simple check
        const payload = isVersion ? { version: versionOrModel, input } : { input };
        const url = isVersion ? `${this.baseUrl}/predictions` : `${this.baseUrl}/models/${versionOrModel}/predictions`;

        try {
            const startRes = await axios.post(url, payload, {
                headers: { 'Authorization': `Token ${this.apiKey}`, 'Content-Type': 'application/json' }
            });

            const id = startRes.data.id;
            const getUrl = startRes.data.urls.get;

            const final = await this.pollPrediction(getUrl);
            if (final.status !== 'succeeded') {
                throw new Error(`Replicate prediction failed: ${final.status} - ID: ${id}`);
            }

            return final.output;
        } catch (error) {
            if (error.response && error.response.status === 429 && retries > 0) {
                const waitTime = (error.response.data?.retry_after || 10) * 1000;
                console.warn(`⚠️ [ReplicateBridge] Rate limited (429). Retrying in ${waitTime}ms...`);
                await new Promise(r => setTimeout(r, waitTime));
                return this.runPrediction(versionOrModel, input, retries - 1);
            }

            if (error.response) {
                console.error('❌ [ReplicateBridge] API Error Data:', JSON.stringify(error.response.data, null, 2));
            }
            throw error;
        }
    }

    /**
     * Generate Text via Replicate (Llama 3 / "GPT 5.2" Proxy)
     * @param {string} prompt 
     */
    async generateText(prompt) {
        if (this.apiKey === 'MISSING_KEY') return "Replicate brain offline.";
        console.log(`🧠 [ReplicateBridge] Thinking (Llama 4 Maverick - Elite Frontier)...`);

        try {
            const output = await this.runPrediction(this.models.llama_4_maverick, {
                prompt: prompt,
                max_tokens: 1024, // Maverick handled larger context/output better
                temperature: 0.70,
                system_prompt: "You are the 'Brilliant Scalper' core for AI-Fi, an elite 2025-standard autonomous intelligence. Analyze with fractal precision and institutional-grade reasoning. Be profound and concise."
            });

            // Llama on Replicate typically returns array of strings (tokens)
            const text = Array.isArray(output) ? output.join('') : output;
            console.log(`   ✅ Thought Generated.`);
            return text;
        } catch (error) {
            console.error('❌ [ReplicateBridge] Text generation failed:', error.message);
            throw error;
        }
    }
}

module.exports = new ReplicateBridge();
