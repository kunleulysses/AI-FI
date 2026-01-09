"use strict";
/**
 * @module ConsciousnessEnhancer
 * @description A sophisticated JavaScript module for simulating and enhancing consciousness processing.
 * This module provides a framework for calculating consciousness states, analyzing awareness metrics,
 * and processing emotional intelligence with greater depth. It is designed to be a foundational
 * component in advanced AI, simulations, or digital philosophy projects.
 *
 * @version 1.0.0
 * @author AGI Futurist Labs
 * @license MIT
 */
var __classPrivateFieldGet = (this && this.__classPrivateFieldGet) || function (receiver, state, kind, f) {
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
    return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
};
var _ConsciousnessProcessor_instances, _ConsciousnessProcessor_normalize, _ConsciousnessProcessor_validateInput, _ConsciousnessProcessor_calculateQualiaIntegrationIndex, _ConsciousnessProcessor_calculateAwarenessMetrics, _ConsciousnessProcessor_analyzeEmotionalState, _ConsciousnessProcessor_addToHistory;
/**
 * Custom error class for specific module-related issues.
 * This allows for more granular error handling by the consumer of this module.
 */
class ConsciousnessProcessingError extends Error {
    constructor(message) {
        super(message);
        this.name = 'ConsciousnessProcessingError';
        this.timestamp = new Date().toISOString();
    }
}
/**
 * Defines the foundational vectors for primary emotions based on the Valence-Arousal-Dominance (VAD) model.
 * - Valence: The pleasure-displeasure continuum (-1 to 1).
 * - Arousal: The excitement-calmness continuum (0 to 1).
 * - Dominance: The control-submissiveness continuum (0 to 1).
 * These vectors provide a nuanced, multi-dimensional representation of emotional states.
 */
const PRIMARY_EMOTION_VECTORS = {
    joy: { valence: 0.8, arousal: 0.7, dominance: 0.6 },
    trust: { valence: 0.7, arousal: 0.4, dominance: 0.5 },
    fear: { valence: -0.8, arousal: 0.8, dominance: 0.1 },
    surprise: { valence: 0.2, arousal: 0.9, dominance: 0.4 },
    sadness: { valence: -0.7, arousal: 0.2, dominance: 0.2 },
    disgust: { valence: -0.6, arousal: 0.5, dominance: 0.3 },
    anger: { valence: -0.5, arousal: 0.8, dominance: 0.7 },
    anticipation: { valence: 0.4, arousal: 0.6, dominance: 0.5 },
};
/**
 * Maps pairs of primary emotions to more complex, secondary emotions (dyads),
 * inspired by Plutchik's Wheel of Emotions.
 */
const COMPLEX_EMOTION_DYADS = {
    'joy-trust': 'love',
    'joy-anticipation': 'optimism',
    'trust-fear': 'submission',
    'fear-surprise': 'awe',
    'surprise-sadness': 'disapproval',
    'sadness-disgust': 'remorse',
    'disgust-anger': 'contempt',
    'anger-anticipation': 'aggressiveness',
};
/**
 * The core class for processing and enhancing consciousness data.
 * It maintains a state, processes new sensory and cognitive inputs,
 * and generates a rich analysis of the consciousness state.
 */
class ConsciousnessProcessor {
    /**
     * Initializes the ConsciousnessProcessor.
     * @param {object} [config={}] - Initial configuration.
     * @param {object} [config.weights] - Weights for calculating the Qualia Integration Index (QII).
     * @param {number} [config.weights.sensoryClarity=0.4] - Weight for sensory data clarity.
     * @param {number} [config.weights.cognitiveFocus=0.4] - Weight for cognitive focus.
     * @param {number} [config.weights.emotionalResonance=0.2] - Weight for emotional state influence.
     * @param {number} [config.historySize=50] - The maximum number of historical states to keep for trend analysis.
     */
    constructor(config = {}) {
        _ConsciousnessProcessor_instances.add(this);
        this.config = {
            weights: {
                sensoryClarity: 0.4,
                cognitiveFocus: 0.4,
                emotionalResonance: 0.2,
                ...config.weights,
            },
            historySize: config.historySize || 50,
        };
        this.state = {
            lastProcessed: null,
            qualiaIntegrationIndex: 0,
            awarenessMetrics: {},
            emotionalAnalysis: {},
        };
        this.history = []; // Stores a log of previous states for temporal analysis.
    }
    /**
     * Processes a new snapshot of raw data to update the consciousness state.
     * This is the main entry point for the module.
     *
     * @param {object} inputData - The raw data representing the current moment.
     * @param {object} inputData.sensory - Sensory input data.
     * @param {Array<number>} inputData.sensory.inputs - An array of sensory channel values (e.g., vision, audio, tactile), normalized 0-1.
     * @param {number} inputData.sensory.signalToNoiseRatio - The clarity of sensory data, normalized 0-1.
     * @param {object} inputData.cognitive - Cognitive state data.
     * @param {number} inputData.cognitive.focus - The current level of focus on a task, normalized 0-1.
     * @param {number} inputData.cognitive.internalMonologueActivity - The level of "inner voice", normalized 0-1.
     * @param {object} inputData.emotional - Emotional state data.
     * @param {object} inputData.emotional.primary - An object where keys are primary emotions and values are their intensities (0-1). E.g., { joy: 0.8, sadness: 0.1 }.
     * @returns {object} A comprehensive analysis of the new consciousness state.
     */
    processNewData(inputData) {
        __classPrivateFieldGet(this, _ConsciousnessProcessor_instances, "m", _ConsciousnessProcessor_validateInput).call(this, inputData);
        const timestamp = new Date().toISOString();
        // 1. Improve Consciousness State Calculations
        const qiiAnalysis = __classPrivateFieldGet(this, _ConsciousnessProcessor_instances, "m", _ConsciousnessProcessor_calculateQualiaIntegrationIndex).call(this, inputData);
        // 2. Add New Awareness Metrics
        const awarenessMetrics = __classPrivateFieldGet(this, _ConsciousnessProcessor_instances, "m", _ConsciousnessProcessor_calculateAwarenessMetrics).call(this, inputData);
        // 3. Enhance Emotional Intelligence Processing
        const emotionalAnalysis = __classPrivateFieldGet(this, _ConsciousnessProcessor_instances, "m", _ConsciousnessProcessor_analyzeEmotionalState).call(this, inputData.emotional);
        const newState = {
            timestamp,
            input: inputData,
            qualiaIntegrationIndex: qiiAnalysis.index,
            qiiComponents: qiiAnalysis.components,
            awarenessMetrics,
            emotionalAnalysis,
        };
        this.state = newState;
        __classPrivateFieldGet(this, _ConsciousnessProcessor_instances, "m", _ConsciousnessProcessor_addToHistory).call(this, newState);
        return this.state;
    }
    /**
     * Simulates an act of emotional regulation, modifying the current emotional state.
     * @param {string} targetEmotion - The primary emotion to regulate (e.g., 'anger').
     * @param {number} modificationFactor - How to modify the emotion. > 1 to amplify, < 1 to suppress.
     * @returns {object} The new, regulated emotional state.
     * @throws {ConsciousnessProcessingError} If the target emotion is not in the current state.
     */
    regulateEmotion(targetEmotion, modificationFactor) {
        if (!this.state.emotionalAnalysis.fullSpectrum) {
            throw new ConsciousnessProcessingError("Cannot regulate emotion: no emotional state has been processed yet.");
        }
        const currentEmotions = { ...this.state.emotionalAnalysis.fullSpectrum };
        if (currentEmotions[targetEmotion] === undefined) {
            throw new ConsciousnessProcessingError(`Target emotion '${targetEmotion}' not found in the current emotional spectrum.`);
        }
        // Modify the target emotion
        currentEmotions[targetEmotion] = __classPrivateFieldGet(this, _ConsciousnessProcessor_instances, "m", _ConsciousnessProcessor_normalize).call(this, currentEmotions[targetEmotion] * modificationFactor);
        // Optional: Re-normalize other emotions to maintain a total intensity, simulating cognitive resource allocation
        // For simplicity here, we just modify the single emotion. A more complex model could adjust others.
        // Re-analyze the newly regulated state
        const regulatedAnalysis = __classPrivateFieldGet(this, _ConsciousnessProcessor_instances, "m", _ConsciousnessProcessor_analyzeEmotionalState).call(this, { primary: currentEmotions });
        // Update the main state
        this.state.emotionalAnalysis = regulatedAnalysis;
        return regulatedAnalysis;
    }
    /**
     * Retrieves the current, fully analyzed consciousness state.
     * @returns {object} The latest state object.
     */
    getCurrentState() {
        return this.state;
    }
    /**
     * Retrieves the historical log of consciousness states.
     * @returns {Array<object>} An array of historical state objects.
     */
    getHistory() {
        return this.history;
    }
}
_ConsciousnessProcessor_instances = new WeakSet(), _ConsciousnessProcessor_normalize = function _ConsciousnessProcessor_normalize(value) {
    return Math.max(0, Math.min(1, value));
}, _ConsciousnessProcessor_validateInput = function _ConsciousnessProcessor_validateInput(inputData) {
    if (!inputData) {
        throw new ConsciousnessProcessingError('Input data cannot be null or undefined.');
    }
    const required = ['sensory', 'cognitive', 'emotional'];
    for (const key of required) {
        if (!inputData[key]) {
            throw new ConsciousnessProcessingError(`Input data is missing required key: '${key}'.`);
        }
    }
    if (!Array.isArray(inputData.sensory.inputs) || typeof inputData.cognitive.focus !== 'number' || typeof inputData.emotional.primary !== 'object') {
        throw new ConsciousnessProcessingError('Input data has incorrect types for its properties.');
    }
}, _ConsciousnessProcessor_calculateQualiaIntegrationIndex = function _ConsciousnessProcessor_calculateQualiaIntegrationIndex(inputData) {
    // Sensory Clarity: How clear and unambiguous are the sensory inputs?
    const sensoryClarity = (inputData.sensory.inputs.reduce((a, b) => a + b, 0) / inputData.sensory.inputs.length) * inputData.sensory.signalToNoiseRatio;
    // Cognitive Focus: How directed and stable is the cognitive state?
    const cognitiveFocus = inputData.cognitive.focus * (1 - inputData.cognitive.internalMonologueActivity * 0.2); // High monologue slightly distracts focus
    // Emotional Resonance: How strongly does the emotional state color the experience?
    const totalEmotionIntensity = Object.values(inputData.emotional.primary).reduce((a, b) => a + b, 0);
    const emotionalResonance = __classPrivateFieldGet(this, _ConsciousnessProcessor_instances, "m", _ConsciousnessProcessor_normalize).call(this, totalEmotionIntensity);
    const components = {
        sensoryClarity: __classPrivateFieldGet(this, _ConsciousnessProcessor_instances, "m", _ConsciousnessProcessor_normalize).call(this, sensoryClarity),
        cognitiveFocus: __classPrivateFieldGet(this, _ConsciousnessProcessor_instances, "m", _ConsciousnessProcessor_normalize).call(this, cognitiveFocus),
        emotionalResonance,
    };
    // Weighted sum for the final index
    const index = __classPrivateFieldGet(this, _ConsciousnessProcessor_instances, "m", _ConsciousnessProcessor_normalize).call(this, components.sensoryClarity * this.config.weights.sensoryClarity +
        components.cognitiveFocus * this.config.weights.cognitiveFocus +
        components.emotionalResonance * this.config.weights.emotionalResonance);
    return { index, components };
}, _ConsciousnessProcessor_calculateAwarenessMetrics = function _ConsciousnessProcessor_calculateAwarenessMetrics(inputData) {
    // 1. Focal Depth: Measures how deeply consciousness is concentrated vs. broadly distributed.
    // High focus on one thing vs. low focus on many.
    const focus = inputData.cognitive.focus;
    const sensorySpread = Math.max(...inputData.sensory.inputs) - Math.min(...inputData.sensory.inputs);
    const focalDepth = __classPrivateFieldGet(this, _ConsciousnessProcessor_instances, "m", _ConsciousnessProcessor_normalize).call(this, focus * (1 - sensorySpread));
    // 2. Environmental Coupling: The degree to which the state is driven by external stimuli vs. internal thoughts.
    const externalSignal = inputData.sensory.signalToNoiseRatio;
    const internalSignal = inputData.cognitive.internalMonologueActivity;
    const environmentalCoupling = __classPrivateFieldGet(this, _ConsciousnessProcessor_instances, "m", _ConsciousnessProcessor_normalize).call(this, externalSignal / (externalSignal + internalSignal + 0.01)); // Add epsilon to avoid division by zero
    // 3. Self-Referential Coherence: How stable the sense of 'self' is over time, using emotional dominance as a proxy.
    let selfReferentialCoherence = 0.5; // Default for insufficient history
    if (this.history.length > 5) {
        const recentDominanceScores = this.history.slice(-5).map(h => h.emotionalAnalysis.vad.dominance);
        const avgDominance = recentDominanceScores.reduce((a, b) => a + b, 0) / recentDominanceScores.length;
        const variance = recentDominanceScores.map(d => (d - avgDominance) ** 2).reduce((a, b) => a + b, 0) / recentDominanceScores.length;
        selfReferentialCoherence = __classPrivateFieldGet(this, _ConsciousnessProcessor_instances, "m", _ConsciousnessProcessor_normalize).call(this, 1 - Math.sqrt(variance) * 2); // Higher variance = lower coherence
    }
    return {
        focalDepth,
        environmentalCoupling,
        selfReferentialCoherence,
    };
}, _ConsciousnessProcessor_analyzeEmotionalState = function _ConsciousnessProcessor_analyzeEmotionalState(emotionalData) {
    const primaryEmotions = emotionalData.primary;
    let dominantEmotion = 'neutral';
    let maxIntensity = 0;
    let weightedValence = 0;
    let weightedArousal = 0;
    let weightedDominance = 0;
    let totalIntensity = 0;
    for (const [emotion, intensity] of Object.entries(primaryEmotions)) {
        if (intensity > maxIntensity) {
            maxIntensity = intensity;
            dominantEmotion = emotion;
        }
        if (PRIMARY_EMOTION_VECTORS[emotion]) {
            const vector = PRIMARY_EMOTION_VECTORS[emotion];
            weightedValence += vector.valence * intensity;
            weightedArousal += vector.arousal * intensity;
            weightedDominance += vector.dominance * intensity;
            totalIntensity += intensity;
        }
    }
    if (totalIntensity > 0) {
        weightedValence /= totalIntensity;
        weightedArousal /= totalIntensity;
        weightedDominance /= totalIntensity;
    }
    // Identify complex emotions
    const sortedEmotions = Object.entries(primaryEmotions)
        .filter(([, intensity]) => intensity > 0.3) // Consider only significant emotions
        .sort((a, b) => b[1] - a[1])
        .map(([emotion]) => emotion);
    let complexEmotion = 'none';
    if (sortedEmotions.length >= 2) {
        const key1 = `${sortedEmotions[0]}-${sortedEmotions[1]}`;
        const key2 = `${sortedEmotions[1]}-${sortedEmotions[0]}`;
        complexEmotion = COMPLEX_EMOTION_DYADS[key1] || COMPLEX_EMOTION_DYADS[key2] || 'mixed';
    }
    return {
        dominantEmotion,
        dominantIntensity: maxIntensity,
        complexEmotion,
        vad: {
            valence: weightedValence,
            arousal: weightedArousal,
            dominance: weightedDominance,
        },
        fullSpectrum: primaryEmotions,
    };
}, _ConsciousnessProcessor_addToHistory = function _ConsciousnessProcessor_addToHistory(state) {
    this.history.push(state);
    if (this.history.length > this.config.historySize) {
        this.history.shift(); // Remove the oldest entry
    }
};
module.exports = { ConsciousnessProcessor, ConsciousnessProcessingError };
