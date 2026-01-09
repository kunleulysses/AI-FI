/**
 * GoogleSpeechClient.cjs
 * 
 * Unified Google Cloud Speech services for AI-Fi.
 * Replaces ElevenLabs with Google Speech-to-Text and Text-to-Speech.
 */

const path = require('path');

// Lazy-load Google clients
let SpeechClient = null;
let TextToSpeechClient = null;

class GoogleSpeechClient {
    constructor() {
        this.name = 'GoogleSpeechClient';
        this.isInitialized = false;
        this.speechClient = null;
        this.ttsClient = null;

        // Voice configuration
        this.defaultVoice = {
            languageCode: 'en-US',
            name: 'en-US-Neural2-J', // High quality male voice
            ssmlGender: 'MALE'
        };

        this.audioConfig = {
            audioEncoding: 'MP3',
            speakingRate: 1.0,
            pitch: 0.0,
            volumeGainDb: 0.0
        };
    }

    async initialize() {
        if (this.isInitialized) return { success: true };

        try {
            // Load Speech-to-Text
            const speech = require('@google-cloud/speech');
            SpeechClient = speech.SpeechClient;
            this.speechClient = new SpeechClient();
            console.log('🎙️ [NeuralCore] Speech-to-Text: LOADED');

            // Load Text-to-Speech
            const textToSpeech = require('@google-cloud/text-to-speech');
            TextToSpeechClient = textToSpeech.TextToSpeechClient;
            this.ttsClient = new TextToSpeechClient();
            console.log('🔊 [NeuralCore] Text-to-Speech: LOADED');

            this.isInitialized = true;
            return { success: true };
        } catch (e) {
            console.error('[NeuralCore] Initialization failed:', e.message);
            return { success: false, error: e.message };
        }
    }

    /**
     * Speech-to-Text: Convert audio to text
     * @param {Buffer} audioBuffer - Audio data (WAV, FLAC, MP3, etc.)
     * @param {Object} options - Recognition options
     */
    async speechToText(audioBuffer, options = {}) {
        if (!this.speechClient) {
            await this.initialize();
        }

        const encoding = options.encoding || 'WEBM_OPUS';
        const sampleRateHertz = options.sampleRate || 48000;
        const languageCode = options.languageCode || 'en-US';

        const request = {
            audio: {
                content: audioBuffer.toString('base64')
            },
            config: {
                encoding,
                sampleRateHertz,
                languageCode,
                enableAutomaticPunctuation: true,
                model: options.model || 'latest_long', // Best accuracy
                useEnhanced: true
            }
        };

        try {
            const [response] = await this.speechClient.recognize(request);
            const transcription = response.results
                .map(result => result.alternatives[0].transcript)
                .join('\n');

            return {
                success: true,
                text: transcription,
                confidence: response.results[0]?.alternatives[0]?.confidence || 0,
                results: response.results
            };
        } catch (e) {
            console.error('[NeuralCore] STT failed:', e.message);
            return { success: false, error: e.message };
        }
    }

    /**
     * Speech-to-Text Streaming: Real-time transcription
     * @param {Stream} audioStream - Audio input stream
     * @param {Function} onResult - Callback for partial/final results
     */
    createStreamingRecognition(options = {}) {
        if (!this.speechClient) {
            throw new Error('NeuralCore Speech not initialized');
        }

        const request = {
            config: {
                encoding: options.encoding || 'WEBM_OPUS',
                sampleRateHertz: options.sampleRate || 48000,
                languageCode: options.languageCode || 'en-US',
                enableAutomaticPunctuation: true,
                model: 'latest_long'
            },
            interimResults: options.interimResults !== false
        };

        const recognizeStream = this.speechClient
            .streamingRecognize(request)
            .on('error', console.error)
            .on('data', data => {
                if (options.onData) {
                    options.onData({
                        transcript: data.results[0]?.alternatives[0]?.transcript || '',
                        isFinal: data.results[0]?.isFinal || false,
                        confidence: data.results[0]?.alternatives[0]?.confidence || 0
                    });
                }
            });

        return recognizeStream;
    }

    /**
     * Text-to-Speech: Convert text to audio
     * @param {string} text - Text to synthesize
     * @param {Object} options - Voice options
     */
    async textToSpeech(text, options = {}) {
        if (!this.ttsClient) {
            await this.initialize();
        }

        const voice = {
            languageCode: options.languageCode || this.defaultVoice.languageCode,
            name: options.voiceName || this.defaultVoice.name,
            ssmlGender: options.gender || this.defaultVoice.ssmlGender
        };

        const audioConfig = {
            audioEncoding: options.encoding || this.audioConfig.audioEncoding,
            speakingRate: options.speakingRate || this.audioConfig.speakingRate,
            pitch: options.pitch || this.audioConfig.pitch,
            volumeGainDb: options.volumeGainDb || this.audioConfig.volumeGainDb
        };

        // Check if input is SSML
        const input = text.startsWith('<speak>')
            ? { ssml: text }
            : { text };

        const request = { input, voice, audioConfig };

        try {
            const [response] = await this.ttsClient.synthesizeSpeech(request);

            return {
                success: true,
                audioContent: response.audioContent,
                format: audioConfig.audioEncoding,
                voice: voice.name
            };
        } catch (e) {
            console.error('[NeuralCore] TTS failed:', e.message);
            return { success: false, error: e.message };
        }
    }

    /**
     * List available voices
     */
    async listVoices(languageCode = 'en-US') {
        if (!this.ttsClient) {
            await this.initialize();
        }

        try {
            const [response] = await this.ttsClient.listVoices({ languageCode });
            return {
                success: true,
                voices: response.voices.map(v => ({
                    name: v.name,
                    languageCode: v.languageCodes[0],
                    gender: v.ssmlGender,
                    natural: v.name.includes('Neural2') || v.name.includes('Studio')
                }))
            };
        } catch (e) {
            return { success: false, error: e.message };
        }
    }

    /**
     * Set default voice for TTS
     */
    setVoice(voiceName, languageCode = 'en-US', gender = 'MALE') {
        this.defaultVoice = {
            languageCode,
            name: voiceName,
            ssmlGender: gender
        };
        console.log(`🔊 [NeuralCore] Default voice set to: ${voiceName}`);
    }

    /**
     * Get status
     */
    getStatus() {
        return {
            name: this.name,
            initialized: this.isInitialized,
            stt: !!this.speechClient,
            tts: !!this.ttsClient,
            defaultVoice: this.defaultVoice.name,
            replacesElevenLabs: true
        };
    }
}

// Singleton
let instance = null;
async function getGoogleSpeechClient() {
    if (!instance) {
        instance = new GoogleSpeechClient();
        await instance.initialize();
    }
    return instance;
}

module.exports = { GoogleSpeechClient, getGoogleSpeechClient };
