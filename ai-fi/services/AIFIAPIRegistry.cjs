/**
 * AIFIAPIRegistry.cjs
 * 
 * Unified registry of all APIs available to AI-Fi.
 * CONTEXT-AWARE: Loads appropriate APIs based on client's Sigil DNA / industry vertical.
 * 
 * AI-Fi serves 1000s of companies across dozens of verticals.
 * Each client gets access to vertical-specific APIs based on their profile.
 */

class AIFIAPIRegistry {
    constructor() {
        this.name = 'AIFIAPIRegistry';
        this.services = {};
        this.verticalConfig = null;
        this.activeClient = null;
        this.isInitialized = false;
    }

    async initialize() {
        if (this.isInitialized) return { success: true };

        const loadedServices = [];
        const failedServices = [];

        // 1. Industry Verticals (REQUIRED - loads first)
        try {
            const { getIndustryVerticals } = require('./IndustryVerticals.cjs');
            this.services.verticals = getIndustryVerticals();
            loadedServices.push('IndustryVerticals');
        } catch (e) {
            failedServices.push({ service: 'IndustryVerticals', error: e.message });
        }

        // 2. Google AI Services (Universal - works for all verticals)
        try {
            const { getGoogleAIServices } = require('./GoogleAIServices.cjs');
            this.services.googleAI = await getGoogleAIServices();
            loadedServices.push('GoogleAIServices');
        } catch (e) {
            failedServices.push({ service: 'GoogleAIServices', error: e.message });
        }

        // 3. Google Speech (Universal)
        try {
            const { getGoogleSpeechClient } = require('./GoogleSpeechClient.cjs');
            this.services.speech = await getGoogleSpeechClient();
            loadedServices.push('GoogleSpeech');
        } catch (e) {
            failedServices.push({ service: 'GoogleSpeech', error: e.message });
        }

        // 4. Free Public APIs (Universal)
        try {
            const { getFreePublicAPIs } = require('./FreePublicAPIs.cjs');
            this.services.publicAPIs = getFreePublicAPIs();
            loadedServices.push('FreePublicAPIs');
        } catch (e) {
            failedServices.push({ service: 'FreePublicAPIs', error: e.message });
        }

        // 5. Client Registry
        try {
            const { getClientRegistry } = require('./ClientRegistry.cjs');
            this.services.clients = getClientRegistry();
            loadedServices.push('ClientRegistry');
        } catch (e) {
            failedServices.push({ service: 'ClientRegistry', error: e.message });
        }

        // 6. Vertical-Specific APIs (loaded on-demand based on client)
        this.verticalAPIs = {
            // Cannabis
            openTHC: null, // Loaded when cannabis client is active

            // Add more vertical-specific APIs here as needed
        };

        this.isInitialized = true;
        console.log(`🔌 [APIRegistry] Initialized ${loadedServices.length} universal services`);

        return {
            success: true,
            loaded: loadedServices,
            failed: failedServices
        };
    }

    // ============================================
    // CLIENT CONTEXT MANAGEMENT
    // ============================================

    /**
     * Set active client and load vertical-specific APIs
     */
    async setActiveClient(clientId) {
        if (!this.services.clients) {
            return { success: false, error: 'ClientRegistry not loaded' };
        }

        const client = await this.services.clients.getClient(clientId);
        if (!client) {
            return { success: false, error: 'Client not found' };
        }

        this.activeClient = client;

        // Detect vertical from client profile
        const verticalKey = this.services.verticals?.detectVertical(client) || 'general';
        this.verticalConfig = this.services.verticals?.getVerticalConfig(verticalKey);

        // Load vertical-specific APIs
        await this.loadVerticalAPIs(verticalKey);

        console.log(`🔌 [APIRegistry] Active client: ${client.name} (${verticalKey})`);

        return {
            success: true,
            client: client.name,
            vertical: verticalKey,
            features: this.verticalConfig?.features || {}
        };
    }

    /**
     * Load APIs specific to a vertical
     */
    async loadVerticalAPIs(verticalKey) {
        // Cannabis-specific
        if (verticalKey === 'cannabis' && !this.verticalAPIs.openTHC) {
            try {
                const { getOpenTHCClient } = require('./OpenTHCClient.cjs');
                this.verticalAPIs.openTHC = getOpenTHCClient();
                console.log('🌿 [APIRegistry] Loaded OpenTHC for cannabis vertical');
            } catch (e) {
                console.warn('[APIRegistry] Failed to load OpenTHC:', e.message);
            }
        }

        // Add more vertical-specific loading here
        // if (verticalKey === 'healthcare') { ... }
        // if (verticalKey === 'real_estate') { ... }
    }

    /**
     * Get the active client
     */
    getActiveClient() {
        return this.activeClient;
    }

    /**
     * Get vertical configuration for active client
     */
    getActiveVertical() {
        return this.verticalConfig;
    }

    // ============================================
    // UNIVERSAL APIs (All Verticals)
    // ============================================

    // --- AI/ML ---
    async analyzeSentiment(text) {
        return this.services.googleAI?.analyzeSentiment(text);
    }

    async extractEntities(text) {
        return this.services.googleAI?.extractEntities(text);
    }

    async analyzeImage(path) {
        return this.services.googleAI?.analyzeImage(path);
    }

    async translate(text, targetLang) {
        return this.services.googleAI?.translate(text, targetLang);
    }

    // --- Speech ---
    async speechToText(audio, options) {
        return this.services.speech?.speechToText(audio, options);
    }

    async textToSpeech(text, options) {
        return this.services.speech?.textToSpeech(text, options);
    }

    // --- Weather ---
    async getWeather(location, region) {
        return this.services.publicAPIs?.getWeatherByLocation(location, region);
    }

    // --- Currency ---
    async getExchangeRates(baseCurrency) {
        return this.services.publicAPIs?.getExchangeRates(baseCurrency);
    }

    // --- IP Location ---
    async getIPLocation(ip) {
        return this.services.publicAPIs?.getIPLocation(ip);
    }

    // --- Delivery Estimation ---
    async estimateDelivery(lat, lon, baseMinutes) {
        return this.services.publicAPIs?.estimateDeliveryTime(lat, lon, baseMinutes);
    }

    // ============================================
    // CONTEXT-AWARE APIs (Based on Client Vertical)
    // ============================================

    /**
     * Calculate tax based on client's industry and location
     */
    calculateTax(amount, state = 'CA') {
        const taxMethod = this.verticalConfig?.taxCalculation || 'standard_sales';
        return this.services.publicAPIs?.calculateTax(amount, taxMethod, state);
    }

    /**
     * Check if a feature is enabled for the current client
     */
    hasFeature(featureName) {
        return this.verticalConfig?.features?.[featureName] === true;
    }

    /**
     * Get compliance requirements for current client
     */
    getComplianceRequirements() {
        return this.verticalConfig?.compliance || [];
    }

    /**
     * Get required APIs for current client's vertical
     */
    getRequiredAPIs() {
        return this.verticalConfig?.apis || [];
    }

    // ============================================
    // VERTICAL-SPECIFIC APIs (Loaded On-Demand)
    // ============================================

    // --- Cannabis (only when cannabis client is active) ---
    createProduct(data) {
        if (!this.hasFeature('seedToSale')) {
            return { success: false, error: 'seedToSale feature not enabled for this client' };
        }
        return this.verticalAPIs.openTHC?.createProduct(data);
    }

    createLabResult(data) {
        if (!this.hasFeature('potencyTracking')) {
            return { success: false, error: 'potencyTracking feature not enabled for this client' };
        }
        return this.verticalAPIs.openTHC?.createLabResult(data);
    }

    parseCOA(text) {
        if (!this.hasFeature('coaParsing')) {
            return { success: false, error: 'coaParsing feature not enabled for this client' };
        }
        return this.verticalAPIs.openTHC?.parseCOAText(text);
    }

    // ============================================
    // CAPABILITY MANIFEST
    // ============================================

    getCapabilities() {
        const universalCapabilities = {
            aiML: {
                available: !!this.services.googleAI,
                universal: true,
                capabilities: ['analyzeSentiment', 'extractEntities', 'analyzeImage', 'translate']
            },
            speech: {
                available: !!this.services.speech,
                universal: true,
                capabilities: ['speechToText', 'textToSpeech']
            },
            weather: {
                available: !!this.services.publicAPIs,
                universal: true,
                capabilities: ['getWeather', 'estimateDelivery']
            },
            business: {
                available: !!this.services.publicAPIs,
                universal: true,
                capabilities: ['calculateTax', 'getExchangeRates', 'getIPLocation']
            }
        };

        // Add vertical-specific capabilities if client is active
        if (this.verticalConfig) {
            universalCapabilities.verticalSpecific = {
                vertical: this.verticalConfig.name,
                features: this.verticalConfig.features,
                compliance: this.verticalConfig.compliance,
                requiredAPIs: this.verticalConfig.apis
            };
        }

        return universalCapabilities;
    }

    getStatus() {
        const serviceCount = Object.keys(this.services).length;
        const verticalAPICount = Object.values(this.verticalAPIs).filter(Boolean).length;

        return {
            name: this.name,
            initialized: this.isInitialized,
            universalServicesLoaded: serviceCount,
            verticalAPIsLoaded: verticalAPICount,
            services: Object.keys(this.services),
            activeClient: this.activeClient?.name || null,
            activeVertical: this.verticalConfig?.name || null,
            capabilities: this.getCapabilities(),
            supportsMultiVertical: true,
            targetScale: '1000s of companies across dozens of verticals'
        };
    }
}

// Singleton
let instance = null;
async function getAPIRegistry() {
    if (!instance) {
        instance = new AIFIAPIRegistry();
        await instance.initialize();
    }
    return instance;
}

module.exports = { AIFIAPIRegistry, getAPIRegistry };
