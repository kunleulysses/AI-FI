"use strict";
/**
 * @module ConsciousnessEnhancer
 * @description A sophisticated JavaScript module for simulating and enhancing the processing of conscious experience.
 * This neuro-symbolic model integrates sensory, cognitive, and emotional data streams to compute
 * advanced metrics of awareness and emotional intelligence. It aims to provide a computational framework
 * for understanding and augmenting subjective states.
 *
 * @version 2.0.0
 * @author AGI Simulation Collective
 * @license MIT
 */
var __classPrivateFieldSet = (this && this.__classPrivateFieldSet) || function (receiver, state, value, kind, f) {
    if (kind === "m") throw new TypeError("Private method is not writable");
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a setter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
    return (kind === "a" ? f.call(receiver, value) : f ? f.value = value : state.set(receiver, value)), value;
};
var __classPrivateFieldGet = (this && this.__classPrivateFieldGet) || function (receiver, state, kind, f) {
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
    return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
};
var _ConsciousnessIntegrator_instances, _ConsciousnessIntegrator_state, _ConsciousnessIntegrator_config, _ConsciousnessIntegrator_validateInput, _ConsciousnessIntegrator_calculateEmotionalIntelligence, _ConsciousnessIntegrator_calculateAwarenessMetrics, _ConsciousnessIntegrator_calculateConsciousnessState, _ConsciousnessIntegrator_calculateCosineSimilarity;
/**
 * Defines the primary archetypal states of consciousness. These are calculated based on a
 * confluence of cognitive load, emotional valence, and sensory clarity.
 * @readonly
 * @enum {string}
 */
const ConsciousnessState = {
    /** A state of deep, effortless concentration and immersion. High clarity, positive valence, optimal load. */
    FLOW: 'Flow',
    /** A state of heightened, alert, and directed attention. High clarity, neutral valence, high load. */
    FOCUSED_ANALYTICAL: 'Focused Analytical',
    /** A state of restful, open, and non-judgmental awareness. High clarity, positive valence, low load. */
    MINDFUL_PRESENCE: 'Mindful Presence',
    /** A state of imaginative, non-linear, and associative thought. Low external clarity, variable valence, low load. */
    DREAMLIKE_REVERIE: 'Dreamlike Reverie',
    /** A state of cognitive fragmentation and competing attentional demands. Low clarity, negative valence, high load. */
    DISTRACTED_SCATTER: 'Distracted & Scattered',
    /** A state dominated by physiological stress responses. Low clarity, highly negative valence, extreme load. */
    ACUTE_STRESS: 'Acute Stress',
    /** A state of low arousal and minimal processing. */
    QUIESCENT: 'Quiescent',
};
module.exports.ConsciousnessState = ConsciousnessState;
/**
 * A comprehensive neuro-symbolic integrator for consciousness processing.
 * It takes moments of raw subjective data and synthesizes them into a rich,
 * high-dimensional representation of a conscious state.
 *
 * @example
 * const { ConsciousnessIntegrator  } = require('./consciousness.cjs');
 *
 * const consciousness = new ConsciousnessIntegrator({
 *   config: {
 *     emotionalRegulationFactor: 0.8, // High capacity for emotional regulation
 *   }
 * });
 *
 * const momentData = {
 *   sensoryInput: { visual: 0.9, auditory: 0.7, interoceptive: 0.8 },
 *   cognitiveLoad: 0.4, // Moderate load
 *   emotionalCues: { joy: 0.8, curiosity: 0.6 },
 *   externalContext: {
 *     socialComplexity: 0.2,
 *     environmentalThreat: 0.1,
 *   }
 * };
 *
 * const processedState = consciousness.process(momentData);
 * console.log(processedState.currentState); // e.g., 'Mindful Presence'
 * console.log(processedState.awarenessMetrics.qualiaRichness); // e.g., 0.85
 * console.log(processedState.emotionalIntelligence.empathyResonance);
 */
class ConsciousnessIntegrator {
    /**
     * Initializes the consciousness processing model.
     * @param {object} [initialization={}] - Optional initial state and configuration.
     * @param {object} [initialization.state={}] - The starting internal state.
     * @param {object} [initialization.state.emotions={ joy: 0.1, neutral: 0.8, sadness: 0.1 }] - Base emotional tone.
     * @param {object} [initialization.config={}] - Configuration for the model's behavior.
     * @param {number} [initialization.config.emotionalRegulationFactor=0.75] - The ability to dampen emotional volatility (0-1). Higher is more stable.
     * @param {number} [initialization.config.emotionalInertia=0.6] - How much the previous emotional state carries over (0-1). Higher is less reactive.
     */
    constructor(initialization = {}) {
        _ConsciousnessIntegrator_instances.add(this);
        _ConsciousnessIntegrator_state.set(this, void 0);
        _ConsciousnessIntegrator_config.set(this, void 0);
        const { state = {}, config = {} } = initialization;
        __classPrivateFieldSet(this, _ConsciousnessIntegrator_config, {
            emotionalRegulationFactor: config.emotionalRegulationFactor ?? 0.75,
            emotionalInertia: config.emotionalInertia ?? 0.6,
        }, "f");
        __classPrivateFieldSet(this, _ConsciousnessIntegrator_state, {
            emotions: state.emotions ?? { joy: 0.1, neutral: 0.8, sadness: 0.1 },
            processedMoments: 0,
            lastProcessedState: null,
        }, "f");
    }
    /**
     * Processes a new "moment" of experience, updating the internal state and calculating all metrics.
     * @param {object} momentData - The data for the current moment.
     * @param {object} momentData.sensoryInput - Clarity and intensity of sensory channels (0-1). e.g., { visual, auditory, tactile, olfactory, gustatory, interoceptive }.
     * @param {number} momentData.cognitiveLoad - The amount of mental effort being expended (0-1).
     * @param {object} [momentData.emotionalCues={}] - External or internal emotional stimuli (0-1). e.g., { joy, fear, anger }.
     * @param {object} [momentData.externalContext={}] - Perceived context of the environment.
     * @param {number} [momentData.externalContext.socialComplexity=0] - Complexity of social interactions (0-1).
     * @param {number} [momentData.externalContext.environmentalThreat=0] - Perceived level of danger (0-1).
     * @param {object} [momentData.attentionalFocus={ present: 1.0 }] - Distribution of attention across time (0-1). e.g., { past, present, future }.
     * @returns {object} The newly computed, comprehensive state object.
     * @throws {Error} If input data is malformed.
     */
    process(momentData) {
        // --- 1. Input Validation and Destructuring ---
        if (!momentData || typeof momentData !== 'object') {
            throw new Error('momentData must be a non-null object.');
        }
        const { sensoryInput, cognitiveLoad, emotionalCues = {}, externalContext = {}, attentionalFocus = { present: 1.0 }, } = momentData;
        __classPrivateFieldGet(this, _ConsciousnessIntegrator_instances, "m", _ConsciousnessIntegrator_validateInput).call(this, sensoryInput, 'sensoryInput');
        __classPrivateFieldGet(this, _ConsciousnessIntegrator_instances, "m", _ConsciousnessIntegrator_validateInput).call(this, emotionalCues, 'emotionalCues');
        __classPrivateFieldGet(this, _ConsciousnessIntegrator_instances, "m", _ConsciousnessIntegrator_validateInput).call(this, attentionalFocus, 'attentionalFocus');
        const { socialComplexity = 0, environmentalThreat = 0 } = externalContext;
        if (typeof cognitiveLoad !== 'number' || cognitiveLoad < 0 || cognitiveLoad > 1) {
            throw new Error(`Invalid cognitiveLoad: Must be a number between 0 and 1. Received: ${cognitiveLoad}`);
        }
        // --- 2. Emotional Intelligence Processing ---
        const eiMetrics = __classPrivateFieldGet(this, _ConsciousnessIntegrator_instances, "m", _ConsciousnessIntegrator_calculateEmotionalIntelligence).call(this, emotionalCues, environmentalThreat);
        // --- 3. Awareness Metrics Calculation ---
        const awarenessMetrics = __classPrivateFieldGet(this, _ConsciousnessIntegrator_instances, "m", _ConsciousnessIntegrator_calculateAwarenessMetrics).call(this, sensoryInput, cognitiveLoad, attentionalFocus, eiMetrics.currentEmotions);
        // --- 4. Consciousness State Calculation ---
        const currentState = __classPrivateFieldGet(this, _ConsciousnessIntegrator_instances, "m", _ConsciousnessIntegrator_calculateConsciousnessState).call(this, {
            sensoryClarity: awarenessMetrics.sensoryClarity,
            cognitiveLoad,
            emotionalValence: eiMetrics.emotionalValence,
            emotionalIntensity: eiMetrics.emotionalIntensity,
        });
        // --- 5. State Update and Synthesis ---
        __classPrivateFieldGet(this, _ConsciousnessIntegrator_state, "f").emotions = { ...eiMetrics.currentEmotions };
        __classPrivateFieldGet(this, _ConsciousnessIntegrator_state, "f").processedMoments++;
        const fullProcessedState = {
            timestamp: Date.now(),
            currentState,
            awarenessMetrics,
            emotionalIntelligence: eiMetrics,
            cognitiveLoad,
        };
        __classPrivateFieldGet(this, _ConsciousnessIntegrator_state, "f").lastProcessedState = fullProcessedState;
        return fullProcessedState;
    }
    /**
     * Retrieves the last processed state without running new calculations.
     * @returns {object | null} The last fully processed state object, or null if no processing has occurred.
     */
    getCurrentState() {
        return __classPrivateFieldGet(this, _ConsciousnessIntegrator_state, "f").lastProcessedState;
    }
    /**
     * Gets the current configuration of the integrator.
     * @returns {object} The configuration object.
     */
    getConfig() {
        return { ...__classPrivateFieldGet(this, _ConsciousnessIntegrator_config, "f") };
    }
}
_ConsciousnessIntegrator_state = new WeakMap(), _ConsciousnessIntegrator_config = new WeakMap(), _ConsciousnessIntegrator_instances = new WeakSet(), _ConsciousnessIntegrator_validateInput = function _ConsciousnessIntegrator_validateInput(data, context) {
    if (!data || typeof data !== 'object') {
        throw new Error(`Invalid input for ${context}: Must be a non-null object.`);
    }
    for (const key in data) {
        const value = data[key];
        if (typeof value !== 'number' || value < 0 || value > 1) {
            throw new Error(`Invalid value for ${context}.${key}: Must be a number between 0 and 1. Received: ${value}`);
        }
    }
}, _ConsciousnessIntegrator_calculateEmotionalIntelligence = function _ConsciousnessIntegrator_calculateEmotionalIntelligence(emotionalCues, environmentalThreat) {
    // Modulate incoming cues by regulation factor and threat
    const regulatedCues = { ...emotionalCues };
    if (environmentalThreat > 0) {
        regulatedCues.fear = (regulatedCues.fear ?? 0) + environmentalThreat;
    }
    // Apply emotional inertia from previous state
    const newEmotions = {};
    const allKeys = new Set([...Object.keys(__classPrivateFieldGet(this, _ConsciousnessIntegrator_state, "f").emotions), ...Object.keys(regulatedCues)]);
    for (const key of allKeys) {
        const oldEmotion = __classPrivateFieldGet(this, _ConsciousnessIntegrator_state, "f").emotions[key] ?? 0;
        const cueEmotion = regulatedCues[key] ?? 0;
        const regulatedCue = (key === 'fear' || key === 'anger' || key === 'sadness') ?
            cueEmotion * (1 - __classPrivateFieldGet(this, _ConsciousnessIntegrator_config, "f").emotionalRegulationFactor) :
            cueEmotion;
        newEmotions[key] = (oldEmotion * __classPrivateFieldGet(this, _ConsciousnessIntegrator_config, "f").emotionalInertia) + (regulatedCue * (1 - __classPrivateFieldGet(this, _ConsciousnessIntegrator_config, "f").emotionalInertia));
    }
    // Normalize the emotional vector
    const magnitude = Math.sqrt(Object.values(newEmotions).reduce((acc, val) => acc + val * val, 0));
    const normalizedEmotions = {};
    if (magnitude > 0) {
        for (const key in newEmotions) {
            normalizedEmotions[key] = newEmotions[key] / magnitude;
        }
    }
    // Calculate metrics from the new emotional state
    const emotionalIntensity = Math.min(1, magnitude);
    const positiveEmotions = ['joy', 'love', 'curiosity', 'serenity'];
    const negativeEmotions = ['fear', 'anger', 'sadness', 'disgust'];
    let valence = 0;
    for (const key in normalizedEmotions) {
        if (positiveEmotions.includes(key))
            valence += normalizedEmotions[key];
        if (negativeEmotions.includes(key))
            valence -= normalizedEmotions[key];
    }
    const emotionalNuance = 1 - Math.max(...Object.values(normalizedEmotions));
    const empathyResonance = __classPrivateFieldGet(this, _ConsciousnessIntegrator_instances, "m", _ConsciousnessIntegrator_calculateCosineSimilarity).call(this, __classPrivateFieldGet(this, _ConsciousnessIntegrator_state, "f").emotions, emotionalCues);
    return {
        currentEmotions: normalizedEmotions,
        emotionalValence: (valence + 1) / 2, // Normalize to 0-1
        emotionalIntensity,
        emotionalNuance,
        empathyResonance,
        regulationCapacityUsed: 1 - __classPrivateFieldGet(this, _ConsciousnessIntegrator_config, "f").emotionalRegulationFactor,
    };
}, _ConsciousnessIntegrator_calculateAwarenessMetrics = function _ConsciousnessIntegrator_calculateAwarenessMetrics(sensoryInput, cognitiveLoad, attentionalFocus, currentEmotions) {
    const sensoryValues = Object.values(sensoryInput);
    const sensoryBandwidth = sensoryValues.reduce((sum, v) => sum + v, 0) / (sensoryValues.length || 1);
    const sensoryClarity = sensoryBandwidth * (1 - Math.pow(cognitiveLoad, 2));
    const emotionalIntensity = Math.sqrt(Object.values(currentEmotions).reduce((acc, val) => acc + val * val, 0));
    const qualiaRichness = Math.tanh(sensoryClarity * (1 + emotionalIntensity));
    const metacognitiveAcuity = (1 - cognitiveLoad) * (1 - emotionalIntensity * 0.5);
    return {
        sensoryBandwidth: sensoryBandwidth,
        sensoryClarity,
        qualiaRichness,
        metacognitiveAcuity,
        temporalFocus: attentionalFocus, // Pass through for reporting
    };
}, _ConsciousnessIntegrator_calculateConsciousnessState = function _ConsciousnessIntegrator_calculateConsciousnessState({ sensoryClarity, cognitiveLoad, emotionalValence, emotionalIntensity }) {
    if (sensoryClarity < 0.1 && cognitiveLoad < 0.1)
        return ConsciousnessState.QUIESCENT;
    if (emotionalValence < 0.3 && cognitiveLoad > 0.7) {
        return ConsciousnessState.ACUTE_STRESS;
    }
    if (sensoryClarity < 0.4 && cognitiveLoad > 0.6) {
        return ConsciousnessState.DISTRACTED_SCATTER;
    }
    if (sensoryClarity > 0.7 && cognitiveLoad > 0.6 && emotionalValence > 0.4 && emotionalValence < 0.6) {
        return ConsciousnessState.FOCUSED_ANALYTICAL;
    }
    if (sensoryClarity > 0.6 && cognitiveLoad < 0.4 && emotionalValence > 0.7 && emotionalIntensity > 0.5) {
        return ConsciousnessState.FLOW;
    }
    if (sensoryClarity > 0.7 && cognitiveLoad < 0.3 && emotionalValence > 0.6) {
        return ConsciousnessState.MINDFUL_PRESENCE;
    }
    if (sensoryClarity < 0.3 && cognitiveLoad < 0.3) {
        return ConsciousnessState.DREAMLIKE_REVERIE;
    }
    // Default fallback state
    return ConsciousnessState.DISTRACTED_SCATTER;
}, _ConsciousnessIntegrator_calculateCosineSimilarity = function _ConsciousnessIntegrator_calculateCosineSimilarity(vecA, vecB) {
    const allKeys = new Set([...Object.keys(vecA), ...Object.keys(vecB)]);
    let dotProduct = 0;
    let magA = 0;
    let magB = 0;
    for (const key of allKeys) {
        const valA = vecA[key] || 0;
        const valB = vecB[key] || 0;
        dotProduct += valA * valB;
        magA += valA * valA;
        magB += valB * valB;
    }
    magA = Math.sqrt(magA);
    magB = Math.sqrt(magB);
    if (magA === 0 || magB === 0) {
        return 0;
    }
    // Clamp the result between 0 and 1 as negative similarity isn't meaningful here
    return Math.max(0, dotProduct / (magA * magB));
};
`` `
module.exports = ConsciousnessIntegrator;
;
