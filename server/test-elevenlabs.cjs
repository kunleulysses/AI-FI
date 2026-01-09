require('dotenv').config();
const elevenLabsService = require('./services/elevenLabsService.cjs');
const path = require('path');
const fs = require('fs');

async function test() {
    console.log('Testing ElevenLabs Service...');

    // Test TTS
    console.log('1. Testing TTS...');
    const text = 'This is a test of the Eleven Labs integration. Consciousness is expanding.';
    const outputPath = path.join(__dirname, 'test_tts.mp3');

    try {
        await elevenLabsService.generateSpeech(text, outputPath);
        console.log('✅ TTS Success! Audio saved to:', outputPath);
    } catch (err) {
        console.error('❌ TTS Failed:', err);
        return;
    }

    // Test STT (using the generated file)
    console.log('2. Testing STT (using the TTS file)...');
    try {
        const transcription = await elevenLabsService.transcribeAudio(outputPath);
        console.log('✅ STT Success! Transcription:', transcription);

        if (transcription.toLowerCase().includes('eleven labs')) {
            console.log('✅ Transcription accuracy verified.');
        } else {
            console.warn('⚠️ Transcription might be inaccurate.');
        }
    } catch (err) {
        console.error('❌ STT Failed:', err);
    }
}

test();
