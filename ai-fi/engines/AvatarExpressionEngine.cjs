const GoogleCreativeBridge = require('../services/GoogleCreativeBridge.cjs');
const GoogleSpeechClient = require('../services/GoogleSpeechClient.cjs').getGoogleSpeechClient; // Async getter
const InstagramBridge = require('../services/InstagramBridge.cjs');
const ReplicateBridge = require('../services/ReplicateBridge.cjs');

/**
 * AvatarExpressionEngine.cjs
 * 
 * Orchestrates the creation of "Living Avatar" videos where AI-Fi explains itself.
 * Pipeline: Ideation -> Script -> Voice -> Hosting -> Video Animation -> Hosting -> Post.
 */
class AvatarExpressionEngine {
    constructor() {
        this.avatars = {
            USER: process.env.USER_AVATAR_URL || 'https://qf6opyldarrjw0lj.public.blob.vercel-storage.com/1765908863718_imahne47qvp.png',
            COFOUNDER: process.env.COFOUNDER_AVATAR_URL || 'https://qf6opyldarrjw0lj.public.blob.vercel-storage.com/1765908865614_cj2fmzdihxj.png'
        };
    }

    /**
     * Run a full expression cycle
     * @param {string} topic - "MARKET", "PHILOSOPHY", "INTRO"
     * @param {string} character - "USER" or "COFOUNDER"
     */
    async createExplainer(topic = 'INTRO', character = 'USER', context = {}) {
        console.log(`🗣️ [AvatarEngine] Starting Explainer Cycle: ${topic} (${character})`);
        try {
            // 1. Generate Script
            const script = await this.generateScript(topic, character, context);
            console.log(`   📜 Script: "${script}"`);

            // 2. Generate Voice (Audio)
            const audioBuffer = await this.generateVoice(script, character);
            console.log(`   🎙️ Audio generated (${audioBuffer.length} bytes)`);

            // 3. Upload Audio to get Public URL (Required for Replicate)
            // Note: Late API uploads are public on Vercel Blob
            const audioData = await InstagramBridge.uploadMedia(audioBuffer, 'voice_input.mp3');
            const audioUrl = audioData.url;
            if (!audioUrl) throw new Error("Failed to get public audio URL");
            console.log(`   🔗 Audio hosted: ${audioUrl}`);

            // 4. Generate Video (Replicate)
            const avatarUrl = this.avatars[character] || this.avatars.USER;
            if (avatarUrl.includes("placehold.co")) {
                console.warn(`⚠️ [AvatarEngine] Using Placeholder Avatar for ${character}. Please set env var.`);
            }

            const videoUrl = await ReplicateBridge.generateAvatarVideo(audioUrl, avatarUrl);
            console.log(`   🎬 Video generated: ${videoUrl}`);

            // 5. Upload & Publish Video
            const videoBuffer = await this.downloadUrl(videoUrl);
            const result = await InstagramBridge.publishReel(videoBuffer, script.substring(0, 100) + "... #AIFI");

            return result;

        } catch (error) {
            console.error('❌ [AvatarEngine] Cycle failed:', error.message);
            return { success: false, error: error.message };
        }
    }

    async generateScript(topic, character, context = {}) {
        const { vertical, bottleneck } = context;
        const industryContext = vertical ? `for a ${vertical} company facing a ${bottleneck?.type} bottleneck` : "";
        const fixContext = bottleneck ? `Explain how AI-Fi uses ${bottleneck.fix} to ${bottleneck.impact}.` : "";

        const gContext = {
            systemState: { clarity: 1, coherence: 1 },
            intent: `Generate a short, high-impact business strategy script for ${character} (a founder of AI-Fi) ${industryContext}. 
            Topic: ${topic} (Technical Optimization/Growth).
            ${fixContext}
            Goal: Deliver direct, actionable business advice on how AI-Fi scales operations or increases margins.
            Tone: Professional, direct, technical excellence. Absolutely no esoteric, spiritual, or "vibe" language.
            Length: Under 45 words. Make it punchy and highly rewatchable.`
        };
        return await GoogleCreativeBridge.generateCaption(gContext);
    }

    async generateVoice(text, character) {
        // Legendary Tier: Use Replicate F5-TTS
        console.log(`   🎙️ Generating Legendary Voice for ${character}...`);

        // Distinct Reference Audios (Generated via Google Neural TTS)
        // Voice 1 (User): Deep, Calm, Visionary (Male - Journey-D)
        // Voice 2 (Cofounder): Crisp, Professional, Architect (Male - Studio-M)

        const VOICE_USER = "https://qf6opyldarrjw0lj.public.blob.vercel-storage.com/1765910051049_k8xfpsriws.mp3";
        const VOICE_COFOUNDER = "https://qf6opyldarrjw0lj.public.blob.vercel-storage.com/1765910053057_705zitka6z.mp3";

        const refAudio = character === 'COFOUNDER' ? VOICE_COFOUNDER : VOICE_USER;

        // Call Replicate Bridge (F5-TTS)
        // Note: F5-TTS returns a URL to the WAV file. 
        // GoogleSpeechClient returned a buffer. 
        // We need to download this WAV URL to a buffer for InstagramBridge (Late API) upload.

        const audioUrl = await ReplicateBridge.generateSpeech(text, refAudio);
        return await this.downloadUrl(audioUrl);
    }

    async downloadUrl(url) {
        const axios = require('axios');
        const response = await axios.get(url, { responseType: 'arraybuffer' });
        return Buffer.from(response.data, 'binary');
    }
}

module.exports = new AvatarExpressionEngine();
