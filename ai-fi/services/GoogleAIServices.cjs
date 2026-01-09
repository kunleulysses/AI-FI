/**
 * GoogleAIServices.cjs
 * 
 * Unified access to all activated Google Cloud AI APIs for AI-Fi.
 * Consolidates: Natural Language, Vision, Document AI, Translate, Speech.
 */

class GoogleAIServices {
    constructor() {
        this.name = 'GoogleAIServices';
        this.isInitialized = false;

        // Lazy-loaded clients
        this.languageClient = null;
        this.visionClient = null;
        this.translateClient = null;
        this.speechClient = null;
    }

    async initialize() {
        if (this.isInitialized) return { success: true };

        const loadedServices = [];
        const failedServices = [];

        // Natural Language API
        try {
            const language = require('@google-cloud/language');
            this.languageClient = new language.LanguageServiceClient();
            loadedServices.push('Natural Language');
            console.log('📝 [NeuralCore] Natural Language API: LOADED');
        } catch (e) {
            failedServices.push({ service: 'Natural Language', error: e.message });
        }

        // Vision API
        try {
            const vision = require('@google-cloud/vision');
            this.visionClient = new vision.ImageAnnotatorClient();
            loadedServices.push('Vision');
            console.log('👁️ [NeuralCore] Vision API: LOADED');
        } catch (e) {
            failedServices.push({ service: 'Vision', error: e.message });
        }

        // Translate API
        try {
            const { Translate } = require('@google-cloud/translate').v2;
            this.translateClient = new Translate();
            loadedServices.push('Translate');
            console.log('🌐 [NeuralCore] Translate API: LOADED');
        } catch (e) {
            failedServices.push({ service: 'Translate', error: e.message });
        }

        // Speech (via GoogleSpeechClient)
        try {
            const { getGoogleSpeechClient } = require('./GoogleSpeechClient.cjs');
            this.speechClient = await getGoogleSpeechClient();
            loadedServices.push('Speech (STT/TTS)');
            console.log('🎙️ [NeuralCore] Speech Services: LOADED');
        } catch (e) {
            failedServices.push({ service: 'Speech', error: e.message });
        }

        // Generative AI (Gemini)
        try {
            const { GoogleGenerativeAI } = require('@google/generative-ai');
            // Prefer GOOGLE_API_KEY, fallback to others or hardcoded for demo if safe (usually invalid)
            const apiKey = process.env.GOOGLE_API_KEY || process.env.GEMINI_API_KEY;

            if (apiKey) {
                this.genAI = new GoogleGenerativeAI(apiKey);
                loadedServices.push('Generative AI (Gemini)');
                console.log('🧠 [NeuralCore] Hyper-Intelligence: LOADED');
            } else {
                // throw new Error('No GOOGLE_API_KEY found');
                console.log('⚠️ [NeuralCore] Hyper-Intelligence skipped (No API Key)');
            }
        } catch (e) {
            failedServices.push({ service: 'Generative AI', error: e.message });
        }

        this.isInitialized = true;
        console.log(`✅ [NeuralCore] Initialized ${loadedServices.length}/${loadedServices.length + failedServices.length} services`);

        return {
            success: true,
            loaded: loadedServices,
            failed: failedServices
        };
    }

    // ============ NATURAL LANGUAGE API ============

    /**
     * Analyze sentiment of text
     */
    async analyzeSentiment(text) {
        if (!this.languageClient) {
            return { success: false, error: 'Natural Language not initialized' };
        }

        const document = {
            content: text,
            type: 'PLAIN_TEXT',
        };

        try {
            const [result] = await this.languageClient.analyzeSentiment({ document });
            return {
                success: true,
                sentiment: {
                    score: result.documentSentiment.score, // -1 (negative) to 1 (positive)
                    magnitude: result.documentSentiment.magnitude,
                    label: this.getSentimentLabel(result.documentSentiment.score)
                },
                sentences: result.sentences.map(s => ({
                    text: s.text.content,
                    score: s.sentiment.score,
                    magnitude: s.sentiment.magnitude
                }))
            };
        } catch (e) {
            return { success: false, error: e.message };
        }
    }

    getSentimentLabel(score) {
        if (score >= 0.25) return 'positive';
        if (score <= -0.25) return 'negative';
        return 'neutral';
    }

    /**
     * Extract entities from text
     */
    async extractEntities(text) {
        if (!this.languageClient) {
            return { success: false, error: 'Natural Language not initialized' };
        }

        const document = {
            content: text,
            type: 'PLAIN_TEXT',
        };

        try {
            const [result] = await this.languageClient.analyzeEntities({ document });
            return {
                success: true,
                entities: result.entities.map(e => ({
                    name: e.name,
                    type: e.type,
                    salience: e.salience, // Importance 0-1
                    metadata: e.metadata
                }))
            };
        } catch (e) {
            return { success: false, error: e.message };
        }
    }

    /**
     * Classify text into categories
     */
    async classifyText(text) {
        if (!this.languageClient) {
            return { success: false, error: 'Natural Language not initialized' };
        }

        // Minimum 20 words required
        if (text.split(' ').length < 20) {
            return { success: false, error: 'Text must be at least 20 words for classification' };
        }

        const document = {
            content: text,
            type: 'PLAIN_TEXT',
        };

        try {
            const [result] = await this.languageClient.classifyText({ document });
            return {
                success: true,
                categories: result.categories.map(c => ({
                    name: c.name,
                    confidence: c.confidence
                }))
            };
        } catch (e) {
            return { success: false, error: e.message };
        }
    }

    // ============ VISION API ============

    /**
     * Analyze image for labels, objects, text
     */
    async analyzeImage(imagePath) {
        if (!this.visionClient) {
            return { success: false, error: 'Vision not initialized' };
        }

        try {
            const [result] = await this.visionClient.annotateImage({
                image: { source: { filename: imagePath } },
                features: [
                    { type: 'LABEL_DETECTION', maxResults: 10 },
                    { type: 'OBJECT_LOCALIZATION', maxResults: 10 },
                    { type: 'TEXT_DETECTION' },
                    { type: 'SAFE_SEARCH_DETECTION' }
                ]
            });

            return {
                success: true,
                labels: result.labelAnnotations?.map(l => ({
                    description: l.description,
                    score: l.score
                })) || [],
                objects: result.localizedObjectAnnotations?.map(o => ({
                    name: o.name,
                    confidence: o.score
                })) || [],
                text: result.textAnnotations?.[0]?.description || null,
                safeSearch: result.safeSearchAnnotation
            };
        } catch (e) {
            return { success: false, error: e.message };
        }
    }

    /**
     * Analyze image from URL
     */
    async analyzeImageUrl(imageUrl) {
        if (!this.visionClient) {
            return { success: false, error: 'Vision not initialized' };
        }

        try {
            const [result] = await this.visionClient.annotateImage({
                image: { source: { imageUri: imageUrl } },
                features: [
                    { type: 'LABEL_DETECTION', maxResults: 10 },
                    { type: 'TEXT_DETECTION' }
                ]
            });

            return {
                success: true,
                labels: result.labelAnnotations?.map(l => ({
                    description: l.description,
                    score: l.score
                })) || [],
                text: result.textAnnotations?.[0]?.description || null
            };
        } catch (e) {
            return { success: false, error: e.message };
        }
    }

    // ============ TRANSLATE API ============

    /**
     * Translate text
     */
    async translate(text, targetLanguage = 'es') {
        if (!this.translateClient) {
            return { success: false, error: 'Translate not initialized' };
        }

        try {
            const [translation] = await this.translateClient.translate(text, targetLanguage);
            return {
                success: true,
                original: text,
                translated: translation,
                targetLanguage
            };
        } catch (e) {
            return { success: false, error: e.message };
        }
    }

    /**
     * Detect language
     */
    async detectLanguage(text) {
        if (!this.translateClient) {
            return { success: false, error: 'Translate not initialized' };
        }

        try {
            const [detections] = await this.translateClient.detect(text);
            const detection = Array.isArray(detections) ? detections[0] : detections;
            return {
                success: true,
                language: detection.language,
                confidence: detection.confidence
            };
        } catch (e) {
            return { success: false, error: e.message };
        }
    }

    // ============ SPEECH SERVICES ============

    /**
     * Speech-to-Text (proxy to GoogleSpeechClient)
     */
    async speechToText(audioBuffer, options = {}) {
        if (!this.speechClient) {
            return { success: false, error: 'Speech not initialized' };
        }
        return this.speechClient.speechToText(audioBuffer, options);
    }

    /**
     * Text-to-Speech (proxy to GoogleSpeechClient)
     */
    async textToSpeech(text, options = {}) {
        if (!this.speechClient) {
            return { success: false, error: 'Speech not initialized' };
        }
        return this.speechClient.textToSpeech(text, options);
    }

    // ============ GENERATIVE AI (GEMINI) ============

    /**
     * Generate text with Gemini
     */
    async generateText(prompt, modelName = 'gemini-1.5-pro') {
        if (!this.genAI) {
            return { success: false, error: 'Gemini not initialized (Missing API Key?)' };
        }

        try {
            // User confirmed gemini-2.5-pro IS the valid code. Trusting input.
            const targetModel = modelName;

            const model = this.genAI.getGenerativeModel({ model: targetModel });
            const result = await model.generateContent(prompt);
            const response = await result.response;
            const text = response.text();

            return {
                success: true,
                text: text,
                model: targetModel
            };
        } catch (e) {
            return { success: false, error: e.message };
        }
    }

    // ============ STATUS ============

    getStatus() {
        return {
            name: this.name,
            initialized: this.isInitialized,
            services: {
                naturalLanguage: !!this.languageClient,
                vision: !!this.visionClient,
                translate: !!this.translateClient,
                speech: !!this.speechClient,
                genAI: !!this.genAI
            },
            replacesElevenLabs: true,
            totalServicesActive: [
                this.languageClient,
                this.visionClient,
                this.translateClient,
                this.speechClient,
                this.genAI
            ].filter(Boolean).length
        };
    }
}

// Singleton
let instance = null;
async function getGoogleAIServices() {
    if (!instance) {
        instance = new GoogleAIServices();
        await instance.initialize();
    }
    return instance;
}

module.exports = { GoogleAIServices, getGoogleAIServices };
