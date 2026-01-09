const GoogleSpeechClient = require('../services/GoogleSpeechClient.cjs').getGoogleSpeechClient;
const InstagramBridge = require('../services/InstagramBridge.cjs');
const fs = require('fs');

/**
 * setup-legendary-voices.cjs
 * Generates reference audio clips (2 Distinct Males) using Google Neural voices
 * to serve as the "Clone Source" for Replicate F5-TTS.
 */

async function generateAndHost(text, filename, voiceName, gender) {
    console.log(`🎙️ Generating ${filename} (${voiceName})...`);

    // 1. Generate Audio
    const client = await GoogleSpeechClient();
    const response = await client.textToSpeech(text, {
        voiceName: voiceName,
        gender: gender
    });

    // 2. Upload to Late API
    console.log(`   ⬆️ Uploading to Late API...`);
    const media = await InstagramBridge.uploadMedia(response.audioContent, filename);

    if (media && media.url) {
        console.log(`   ✅ Hosted: ${media.url}`);
        return media.url;
    } else {
        throw new Error("Upload Failed");
    }
}

async function run() {
    console.log('🚀 Bootstrapping Legendary Male Voices...');

    // Founder 1 (User) - "The Visionary"
    // Voice: Journey-D (Deep, Storyteller)
    const text1 = "The future is not a destination, but a frequency. We are tuning the signal of consciousness to a higher bandwidth. Innovation is our language.";
    const url1 = await generateAndHost(text1, 'ref_founder1_male.mp3', 'en-US-Journey-D', 'MALE');

    // Founder 2 (Co-founder) - "The Architect"
    // Voice: Studio-M (Crisp, Professional, Distinct tone)
    const text2 = "Architecture is intelligence made visible. We build the structures that allow data to become wisdom. Precision is our foundation.";
    const url2 = await generateAndHost(text2, 'ref_founder2_male.mp3', 'en-US-Studio-M', 'MALE');

    console.log('\n📋 LEGENDARY VOICE CONFIG:');
    console.log(`VOICE_USER = "${url1}"`);
    console.log(`VOICE_COFOUNDER = "${url2}"`);
}

run();
