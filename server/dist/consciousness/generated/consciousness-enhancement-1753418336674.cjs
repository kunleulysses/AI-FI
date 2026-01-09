"use strict";
/**
 * @module ConsciousnessEnhancer
 * @description A sophisticated JavaScript module for the advanced processing, analysis,
 * and enhancement of consciousness-related data streams. It provides models for
 * calculating consciousness states, awareness metrics, and emotional intelligence.
 * This module is designed for theoretical modeling, simulations, and integration
 * into advanced AI or neuro-computational systems.
 *
 * @version 1.0.0
 * @author AI Model
 * @license MIT
 */
var __classPrivateFieldGet = (this && this.__classPrivateFieldGet) || function (receiver, state, kind, f) {
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
    return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
};
var __classPrivateFieldSet = (this && this.__classPrivateFieldSet) || function (receiver, state, value, kind, f) {
    if (kind === "m") throw new TypeError("Private method is not writable");
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a setter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
    return (kind === "a" ? f.call(receiver, value) : f ? f.value = value : state.set(receiver, value)), value;
};
var _ConsciousnessProcessor_instances, _a, _ConsciousnessProcessor_config, _ConsciousnessProcessor_normalize, _ConsciousnessProcessor_validateInput, _ConsciousnessProcessor_calculateArousalLevel, _ConsciousnessProcessor_calculateConsciousnessState, _ConsciousnessProcessor_calculateAwarenessMetrics, _ConsciousnessProcessor_processEmotionalIntelligence;
/**
 * Represents a set of sensory and cognitive inputs.
 * This is the primary data structure the module operates on.
 * @typedef {object} SensoryInput
 * @property {object} cognitiveData - Data related to cognitive processes.
 * @property {number} cognitiveData.focus - A value from 0.0 to 1.0 indicating mental focus.
 * @property {number} cognitiveData.clarity - A value from 0.0 to 1.0 indicating thought clarity.
 * @property {string[]} cognitiveData.thoughtStream - An array of strings representing current thoughts.
 * @property {object} physiologicalData - Data from physiological sensors.
 * @property {number} physiologicalData.heartRate - Heart rate in beats per minute.
 * @property {number} physiologicalData.respirationRate - Respiration rate in breaths per minute.
 * @property {object} environmentalData - Data about the external environment.
 * @property {number} environmentalData.stimuliCount - Number of distinct external stimuli.
 * @property {number} environmentalData.complexity - A value from 0.0 to 1.0 for environmental complexity.
 * @property {object} emotionalCues - Pre-processed emotional indicators.
 * @property {number} emotionalCues.valence - A value from -1.0 (negative) to 1.0 (positive).
 * @property {number} emotionalCues.arousal - A value from -1.0 (calm) to 1.0 (excited).
 */
/**
 * Represents the processed output of the consciousness analysis.
 * @typedef {object} ConsciousnessAnalysis
 * @property {object} consciousnessState - The calculated overall state of consciousness.
 * @property {number} consciousnessState.score - A normalized score from 0 to 100.
 * @property {string} consciousnessState.label - A qualitative description (e.g., 'Deep Focus', 'Scattered').
 * @property {number} consciousnessState.arousalLevel - The calculated physiological arousal (0.0 to 1.0).
 * @property {object} awarenessMetrics - A breakdown of different facets of awareness.
 * @property {number} awarenessMetrics.internal - Score for introspective awareness.
 * @property {number} awarenessMetrics.external - Score for environmental awareness.
 * @property {number} awarenessMetrics.somatic - Score for bodily awareness.
 * @property {number} awarenessMetrics.metacognitive - Score for self-awareness of cognitive processes.
 * @property {object} emotionalIntelligence - The analysis of the emotional state.
 * @property {string} emotionalIntelligence.primaryEmotion - The most likely discrete emotion.
 * @property {number} emotionalIntelligence.complexity - A score indicating emotional ambiguity or richness.
 * @property {string} emotionalIntelligence.regulationSuggestion - A suggestion for emotional balancing.
 * @property {number} timestamp - The ISO timestamp of when the analysis was performed.
 */
class ConsciousnessProcessor {
    /**
     * Creates an instance of the ConsciousnessProcessor.
     * @param {object} [customConfig] - Optional configuration to override defaults.
     */
    constructor(customConfig = {}) {
        _ConsciousnessProcessor_instances.add(this);
        /**
         * Configuration for the processor, including weights and thresholds.
         * These can be overridden in the constructor.
         * @type {object}
         * @private
         */
        _ConsciousnessProcessor_config.set(this, {
            weights: {
                // Consciousness State Calculation
                focus: 0.4,
                clarity: 0.35,
                arousal: 0.25,
                // Awareness Metrics
                internalThoughtStream: 0.7,
                internalClarity: 0.3,
                externalStimuli: 0.6,
                externalComplexity: 0.4,
            },
            arousal: {
                hr_min: 50,
                hr_max: 150,
                rr_min: 10,
                rr_max: 25,
            },
            metacognitiveKeywords: [
                'i think', 'i feel', 'i realize', 'my thought', 'i wonder',
                'i believe', 'my mind', 'self-reflection', 'awareness of'
            ],
        });
        // Deep merge custom config over defaults
        __classPrivateFieldSet(this, _ConsciousnessProcessor_config, {
            ...__classPrivateFieldGet(this, _ConsciousnessProcessor_config, "f"),
            ...customConfig,
            weights: { ...__classPrivateFieldGet(this, _ConsciousnessProcessor_config, "f").weights, ...customConfig.weights },
            arousal: { ...__classPrivateFieldGet(this, _ConsciousnessProcessor_config, "f").arousal, ...customConfig.arousal },
        }, "f");
    }
    /**
     * Processes a complete set of sensory and cognitive inputs to produce a
     * full consciousness analysis. This is the main public method of the module.
     *
     * @param {SensoryInput} sensoryInput - The complete input data for analysis.
     * @returns {ConsciousnessAnalysis} The comprehensive analysis result.
     * @throws {TypeError} If the input data is invalid.
     * @example
     * const processor = new ConsciousnessProcessor();
     * const input = {
     *   cognitiveData: { focus: 0.8, clarity: 0.9, thoughtStream: ["Finalizing the report.", "I think this is a good approach."] },
     *   physiologicalData: { heartRate: 75, respirationRate: 16 },
     *   environmentalData: { stimuliCount: 5, complexity: 0.3 },
     *   emotionalCues: { valence: 0.6, arousal: 0.2 }
     * };
     * const analysis = processor.process(input);
     * console.log(analysis.consciousnessState.label); // e.g., 'Deep Focus'
     * console.log(analysis.emotionalIntelligence.primaryEmotion); // e.g., 'Contentment'
     */
    process(sensoryInput) {
        try {
            __classPrivateFieldGet(this, _ConsciousnessProcessor_instances, "m", _ConsciousnessProcessor_validateInput).call(this, sensoryInput);
            const { cognitiveData, physiologicalData, environmentalData, emotionalCues } = sensoryInput;
            // 1. Improve consciousness state calculations
            const arousalLevel = __classPrivateFieldGet(this, _ConsciousnessProcessor_instances, "m", _ConsciousnessProcessor_calculateArousalLevel).call(this, physiologicalData);
            const consciousnessState = __classPrivateFieldGet(this, _ConsciousnessProcessor_instances, "m", _ConsciousnessProcessor_calculateConsciousnessState).call(this, cognitiveData, arousalLevel);
            consciousnessState.arousalLevel = arousalLevel;
            // 2. Add new awareness metrics
            const awarenessMetrics = __classPrivateFieldGet(this, _ConsciousnessProcessor_instances, "m", _ConsciousnessProcessor_calculateAwarenessMetrics).call(this, sensoryInput, arousalLevel);
            // 3. Enhance emotional intelligence processing
            const emotionalIntelligence = __classPrivateFieldGet(this, _ConsciousnessProcessor_instances, "m", _ConsciousnessProcessor_processEmotionalIntelligence).call(this, emotionalCues, cognitiveData.clarity);
            return {
                consciousnessState,
                awarenessMetrics,
                emotionalIntelligence,
                timestamp: new Date().toISOString(),
            };
        }
        catch (error) {
            // 4. Proper error handling
            console.error("Consciousness processing failed:", error.message);
            // In a production environment, you might re-throw a custom error
            // or return a structured error object.
            throw new Error(`Processing Error: ${error.message}`);
        }
    }
}
_a = ConsciousnessProcessor, _ConsciousnessProcessor_config = new WeakMap(), _ConsciousnessProcessor_instances = new WeakSet(), _ConsciousnessProcessor_normalize = function _ConsciousnessProcessor_normalize(value, min, max) {
    if (max === min)
        return 0.5; // Avoid division by zero
    const normalized = (value - min) / (max - min);
    return Math.max(0, Math.min(1, normalized)); // Clamp between 0 and 1
}, _ConsciousnessProcessor_validateInput = function _ConsciousnessProcessor_validateInput(sensoryInput) {
    if (!sensoryInput || typeof sensoryInput !== 'object') {
        throw new TypeError('SensoryInput must be a non-null object.');
    }
    const requiredKeys = [
        'cognitiveData', 'physiologicalData', 'environmentalData', 'emotionalCues'
    ];
    for (const key of requiredKeys) {
        if (!(key in sensoryInput) || typeof sensoryInput[key] !== 'object') {
            throw new TypeError(`SensoryInput must contain a valid '${key}' object.`);
        }
    }
    if (typeof sensoryInput.cognitiveData.focus !== 'number' ||
        typeof sensoryInput.cognitiveData.clarity !== 'number' ||
        !Array.isArray(sensoryInput.cognitiveData.thoughtStream)) {
        throw new TypeError('Invalid cognitiveData structure.');
    }
    if (typeof sensoryInput.physiologicalData.heartRate !== 'number' ||
        typeof sensoryInput.physiologicalData.respirationRate !== 'number') {
        throw new TypeError('Invalid physiologicalData structure.');
    }
}, _ConsciousnessProcessor_calculateArousalLevel = function _ConsciousnessProcessor_calculateArousalLevel(physiologicalData) {
    const { heartRate, respirationRate } = physiologicalData;
    const { hr_min, hr_max, rr_min, rr_max } = __classPrivateFieldGet(this, _ConsciousnessProcessor_config, "f").arousal;
    const normalizedHR = __classPrivateFieldGet(this, _ConsciousnessProcessor_instances, "m", _ConsciousnessProcessor_normalize).call(this, heartRate, hr_min, hr_max);
    const normalizedRR = __classPrivateFieldGet(this, _ConsciousnessProcessor_instances, "m", _ConsciousnessProcessor_normalize).call(this, respirationRate, rr_min, rr_max);
    // A simple average of the two normalized values
    return (normalizedHR + normalizedRR) / 2;
}, _ConsciousnessProcessor_calculateConsciousnessState = function _ConsciousnessProcessor_calculateConsciousnessState(cognitiveData, arousalLevel) {
    const { focus, clarity } = cognitiveData;
    const { weights } = __classPrivateFieldGet(this, _ConsciousnessProcessor_config, "f");
    const score = (focus * weights.focus +
        clarity * weights.clarity +
        arousalLevel * weights.arousal) * 100;
    let label = 'Undefined';
    if (score > 85 && focus > 0.8)
        label = 'Flow State';
    else if (score > 70 && clarity > 0.7)
        label = 'Deep Focus';
    else if (score > 50)
        label = 'Alert & Engaged';
    else if (score > 30)
        label = 'Relaxed / Daydreaming';
    else if (score > 15)
        label = 'Drowsy';
    else
        label = 'Low Awareness';
    if (clarity < 0.3 && focus < 0.4)
        label = 'Scattered / Confused';
    return { score: Math.round(score), label };
}, _ConsciousnessProcessor_calculateAwarenessMetrics = function _ConsciousnessProcessor_calculateAwarenessMetrics(sensoryInput, arousalLevel) {
    const { cognitiveData, environmentalData } = sensoryInput;
    const { weights, metacognitiveKeywords } = __classPrivateFieldGet(this, _ConsciousnessProcessor_config, "f");
    // Internal Awareness: Focus on thoughts and clarity.
    const thoughtStreamFactor = __classPrivateFieldGet(this, _ConsciousnessProcessor_instances, "m", _ConsciousnessProcessor_normalize).call(this, cognitiveData.thoughtStream.length, 0, 15);
    const internal = (thoughtStreamFactor * weights.internalThoughtStream) +
        (cognitiveData.clarity * weights.internalClarity);
    // External Awareness: Focus on environmental stimuli.
    const stimuliFactor = __classPrivateFieldGet(this, _ConsciousnessProcessor_instances, "m", _ConsciousnessProcessor_normalize).call(this, environmentalData.stimuliCount, 0, 20);
    const external = (stimuliFactor * weights.externalStimuli) +
        (environmentalData.complexity * weights.externalComplexity);
    // Somatic Awareness: Awareness of the body, inferred from arousal and focus.
    // High somatic awareness could be high arousal (e.g., running) or low arousal (e.g., meditation).
    // It's the degree to which physiological state is prominent.
    const somatic = Math.abs(arousalLevel - 0.5) * 2 * cognitiveData.focus;
    // Metacognitive Awareness: "Thinking about thinking".
    const metaThoughtCount = cognitiveData.thoughtStream.filter(thought => metacognitiveKeywords.some(keyword => thought.toLowerCase().includes(keyword))).length;
    const metacognitive = __classPrivateFieldGet(this, _ConsciousnessProcessor_instances, "m", _ConsciousnessProcessor_normalize).call(this, metaThoughtCount, 0, 5);
    return {
        internal: Math.min(1, internal),
        external: Math.min(1, external),
        somatic: Math.min(1, somatic),
        metacognitive: Math.min(1, metacognitive),
    };
}, _ConsciousnessProcessor_processEmotionalIntelligence = function _ConsciousnessProcessor_processEmotionalIntelligence(emotionalCues, clarity) {
    const { valence, arousal } = emotionalCues;
    let closestEmotion = 'Neutral';
    let secondClosestEmotion = 'Neutral';
    let minDistance = Infinity;
    let secondMinDistance = Infinity;
    // Find the two closest emotions in the map using Euclidean distance
    for (const [name, coords] of Object.entries(_a.EMOTION_MAP)) {
        const distance = Math.sqrt(Math.pow(valence - coords.valence, 2) + Math.pow(arousal - coords.arousal, 2));
        if (distance < minDistance) {
            secondMinDistance = minDistance;
            secondClosestEmotion = closestEmotion;
            minDistance = distance;
            closestEmotion = name;
        }
        else if (distance < secondMinDistance) {
            secondMinDistance = distance;
            secondClosestEmotion = name;
        }
    }
    // Emotional Complexity: Higher if the state is ambiguous (far from any single defined emotion)
    // or close to a second emotion. A value of 1 is highly complex/ambiguous, 0 is very clear.
    const ambiguity = minDistance / Math.sqrt(2); // Normalize by max possible distance in quadrant
    const proximityToSecond = (minDistance / (secondMinDistance + 1e-6)); // Ratio of distances
    const complexity = (ambiguity * 0.6) + ((1 - proximityToSecond) * 0.4);
    // Regulation Suggestion
    let regulationSuggestion = 'Maintain balance.';
    if (clarity < 0.4) {
        regulationSuggestion = 'Focus on clarifying thoughts to better understand this feeling.';
    }
    else if (arousal > 0.7) {
        regulationSuggestion = 'Consider deep, slow breathing to reduce high arousal.';
    }
    else if (valence < -0.6) {
        regulationSuggestion = 'Acknowledge the negative feeling. Practice self-compassion or mindfulness.';
    }
    else if (closestEmotion === 'Contentment' || closestEmotion === 'Serenity') {
        regulationSuggestion = 'Savor this state of calm positivity.';
    }
    return {
        primaryEmotion: closestEmotion,
        complexity: Math.min(1, complexity),
        regulationSuggestion,
    };
};
/**
 * A map of emotions in a 2D valence-arousal space.
 * Used for identifying the primary emotion.
 * @type {object.<string, {valence: number, arousal: number}>}
 * @static
 */
ConsciousnessProcessor.EMOTION_MAP = {
    'Joy': { valence: 0.8, arousal: 0.6 },
    'Excitement': { valence: 0.7, arousal: 0.8 },
    'Contentment': { valence: 0.7, arousal: -0.5 },
    'Serenity': { valence: 0.5, arousal: -0.8 },
    'Sadness': { valence: -0.7, arousal: -0.4 },
    'Depression': { valence: -0.8, arousal: -0.7 },
    'Anger': { valence: -0.6, arousal: 0.8 },
    'Fear': { valence: -0.5, arousal: 0.7 },
    'Surprise': { valence: 0.2, arousal: 0.9 },
    'Neutral': { valence: 0.0, arousal: 0.0 },
};
module.exports.ConsciousnessProcessor = ConsciousnessProcessor;
module.exports.SensoryInput = SensoryInput;
module.exports.ConsciousnessAnalysis = ConsciousnessAnalysis;
