/**
 * Resonance Amplifier Bridge - AI-Fi Integration
 * 
 * Amplifies confidence when multiple signals align.
 * Creates resonance networks between different AI-Fi bridges.
 * 
 * USE CASES:
 * - Boost decision confidence when multiple diagnostics agree
 * - Create harmonic alignment between bridge outputs
 * - Detect resonance patterns that indicate high-confidence decisions
 */

const { EventEmitter } = require('events');

class ResonanceAmplifierBridge extends EventEmitter {
    constructor() {
        super();
        this.name = 'ResonanceAmplifierBridge';
        this.goldenRatio = 1.618033988749895;
        this.initialized = false;

        // Resonance configuration
        this.resonanceThresholds = {
            weak: 0.3,
            moderate: 0.5,
            strong: 0.7,
            harmonic: 0.85
        };

        // Active resonance networks
        this.activeAmplifications = new Map();
        this.resonanceHistory = [];
        this.maxHistorySize = 50;

        // Bridge signal cache for correlation
        this.signalCache = new Map();
        this.signalCacheTTL = 60000; // 1 minute TTL
    }

    async initialize() {
        if (this.initialized) return this;

        console.log(`[${this.name}] Initializing resonance amplifier...`);
        this.initialized = true;
        this.emit('initialized');

        return this;
    }

    /**
     * Register a signal from a bridge for correlation
     * @param {string} bridgeName - Source bridge
     * @param {string} signalType - Type of signal (confidence, recommendation, alert)
     * @param {Object} signalData - Signal payload
     */
    registerSignal(bridgeName, signalType, signalData) {
        const signal = {
            bridge: bridgeName,
            type: signalType,
            data: signalData,
            timestamp: Date.now(),
            strength: signalData.confidence || signalData.strength || signalData.value || 0.5
        };

        // Store in cache
        const key = `${bridgeName}:${signalType}`;
        this.signalCache.set(key, signal);

        // Clean old signals
        this.cleanExpiredSignals();

        // Check for resonance opportunities
        const resonance = this.detectResonance();
        if (resonance.detected) {
            this.emit('resonance:detected', resonance);
        }

        return signal;
    }

    /**
     * Detect resonance across cached signals
     */
    detectResonance() {
        const signals = Array.from(this.signalCache.values())
            .filter(s => Date.now() - s.timestamp < this.signalCacheTTL);

        if (signals.length < 2) {
            return { detected: false, reason: 'insufficient_signals' };
        }

        // Calculate signal correlations
        const correlations = [];
        for (let i = 0; i < signals.length; i++) {
            for (let j = i + 1; j < signals.length; j++) {
                const correlation = this.calculateCorrelation(signals[i], signals[j]);
                if (correlation.strength > this.resonanceThresholds.weak) {
                    correlations.push(correlation);
                }
            }
        }

        if (correlations.length === 0) {
            return { detected: false, reason: 'no_correlations' };
        }

        // Calculate overall resonance
        const avgStrength = correlations.reduce((sum, c) => sum + c.strength, 0) / correlations.length;
        const maxStrength = Math.max(...correlations.map(c => c.strength));

        // Apply golden ratio amplification for harmonic patterns
        const harmonicBoost = avgStrength >= this.resonanceThresholds.strong
            ? (avgStrength - this.resonanceThresholds.strong) * this.goldenRatio
            : 0;

        const resonanceLevel = Math.min(1, avgStrength + harmonicBoost);

        return {
            detected: resonanceLevel > this.resonanceThresholds.weak,
            resonanceLevel: Math.round(resonanceLevel * 100) / 100,
            classification: this.classifyResonance(resonanceLevel),
            signals: signals.length,
            correlations: correlations.length,
            strongestCorrelation: correlations.reduce((max, c) => c.strength > max.strength ? c : max, correlations[0]),
            amplificationFactor: 1 + harmonicBoost,
            timestamp: new Date().toISOString()
        };
    }

    /**
     * Calculate correlation between two signals
     */
    calculateCorrelation(signal1, signal2) {
        // Type correlation - same type signals resonate more
        const typeMatch = signal1.type === signal2.type ? 0.3 : 0;

        // Temporal correlation - closer in time = stronger correlation
        const timeDiff = Math.abs(signal1.timestamp - signal2.timestamp);
        const temporalCorrelation = Math.max(0, 1 - (timeDiff / this.signalCacheTTL));

        // Strength alignment - similar strengths resonate
        const strengthDiff = Math.abs(signal1.strength - signal2.strength);
        const strengthAlignment = 1 - strengthDiff;

        // Combined correlation
        const correlation = (typeMatch + temporalCorrelation * 0.4 + strengthAlignment * 0.3);

        return {
            signals: [signal1.bridge, signal2.bridge],
            types: [signal1.type, signal2.type],
            strength: Math.round(correlation * 100) / 100,
            components: {
                typeMatch,
                temporal: Math.round(temporalCorrelation * 100) / 100,
                strengthAlignment: Math.round(strengthAlignment * 100) / 100
            }
        };
    }

    /**
     * Classify resonance level
     */
    classifyResonance(level) {
        if (level >= this.resonanceThresholds.harmonic) return 'harmonic';
        if (level >= this.resonanceThresholds.strong) return 'strong';
        if (level >= this.resonanceThresholds.moderate) return 'moderate';
        if (level >= this.resonanceThresholds.weak) return 'weak';
        return 'none';
    }

    /**
     * Amplify a decision based on current resonance
     * @param {Object} decision - Decision to amplify
     * @returns {Object} Amplified decision with confidence boost
     */
    amplifyDecision(decision) {
        const resonance = this.detectResonance();

        const amplifiedDecision = {
            ...decision,
            originalConfidence: decision.confidence || 0.5,
            resonanceApplied: false,
            resonance: null
        };

        if (resonance.detected && resonance.resonanceLevel > this.resonanceThresholds.moderate) {
            const amplificationFactor = resonance.amplificationFactor;
            const boostedConfidence = Math.min(1, (decision.confidence || 0.5) * amplificationFactor);

            amplifiedDecision.confidence = Math.round(boostedConfidence * 100) / 100;
            amplifiedDecision.resonanceApplied = true;
            amplifiedDecision.resonance = {
                level: resonance.resonanceLevel,
                classification: resonance.classification,
                amplificationFactor,
                confidenceBoost: Math.round((boostedConfidence - amplifiedDecision.originalConfidence) * 100)
            };

            // Record amplification
            this.recordAmplification({
                decision,
                resonance,
                amplifiedConfidence: amplifiedDecision.confidence
            });

            this.emit('decision:amplified', amplifiedDecision);
        }

        return amplifiedDecision;
    }

    /**
     * Create a resonance network between specific bridges
     * @param {string[]} bridgeNames - Bridges to include in network
     * @returns {Object} Network status
     */
    createResonanceNetwork(bridgeNames) {
        const networkId = `network_${Date.now()}`;

        const signals = bridgeNames
            .map(name => {
                const matches = Array.from(this.signalCache.entries())
                    .filter(([key]) => key.startsWith(`${name}:`));
                return matches.map(([_, signal]) => signal);
            })
            .flat();

        const network = {
            id: networkId,
            bridges: bridgeNames,
            signals: signals.length,
            createdAt: new Date().toISOString(),
            active: true
        };

        if (signals.length >= 2) {
            const correlations = [];
            for (let i = 0; i < signals.length; i++) {
                for (let j = i + 1; j < signals.length; j++) {
                    correlations.push(this.calculateCorrelation(signals[i], signals[j]));
                }
            }

            const avgStrength = correlations.length > 0
                ? correlations.reduce((sum, c) => sum + c.strength, 0) / correlations.length
                : 0;

            network.resonanceStrength = Math.round(avgStrength * 100) / 100;
            network.correlations = correlations.length;
            network.classification = this.classifyResonance(avgStrength);
        } else {
            network.resonanceStrength = 0;
            network.correlations = 0;
            network.classification = 'insufficient_data';
        }

        this.activeAmplifications.set(networkId, network);

        return network;
    }

    /**
     * Record amplification in history
     */
    recordAmplification(amplification) {
        this.resonanceHistory.unshift({
            ...amplification,
            timestamp: new Date().toISOString()
        });

        if (this.resonanceHistory.length > this.maxHistorySize) {
            this.resonanceHistory.pop();
        }
    }

    /**
     * Clean expired signals from cache
     */
    cleanExpiredSignals() {
        const now = Date.now();
        for (const [key, signal] of this.signalCache) {
            if (now - signal.timestamp > this.signalCacheTTL) {
                this.signalCache.delete(key);
            }
        }
    }

    /**
     * Get status
     */
    getStatus() {
        const currentResonance = this.detectResonance();

        return {
            name: this.name,
            initialized: this.initialized,
            cachedSignals: this.signalCache.size,
            activeNetworks: this.activeAmplifications.size,
            historySize: this.resonanceHistory.length,
            currentResonance: currentResonance.detected ? {
                level: currentResonance.resonanceLevel,
                classification: currentResonance.classification,
                signals: currentResonance.signals
            } : null,
            thresholds: this.resonanceThresholds
        };
    }

    /**
     * Get resonance history
     */
    getHistory(limit = 10) {
        return this.resonanceHistory.slice(0, limit);
    }

    /**
     * Get cached signals for debugging
     */
    getSignals() {
        return Array.from(this.signalCache.values());
    }
}

// Singleton instance
const resonanceAmplifierBridge = new ResonanceAmplifierBridge();

module.exports = resonanceAmplifierBridge;
