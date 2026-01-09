"use strict";
/**
 * @module ConsciousnessEngine
 * @version 2.0.0
 * @description A sophisticated JavaScript module for the advanced processing, analysis,
 * and enhancement of consciousness streams. This engine provides a multi-faceted
 * approach to understanding and quantifying subjective experience by integrating
 * cognitive, sensory, and affective data.
 *
 * It introduces innovative metrics like Qualia Depth and Cognitive Coherence,
 * offers a nuanced model for emotional intelligence, and calculates a probabilistic
 * consciousness state. Designed for high-performance, real-time applications in
 * advanced AI, neuro-computer interfaces, and digital consciousness frameworks.
 *
 * @license MIT
 * @author AGI Development Collective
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
var _ConsciousnessEngine_instances, _ConsciousnessEngine_currentState, _ConsciousnessEngine_awarenessMetrics, _ConsciousnessEngine_emotionalAnalysis, _ConsciousnessEngine_config, _ConsciousnessEngine_resetState, _ConsciousnessEngine_validateInputStream, _ConsciousnessEngine_processEmotionalIntelligence, _ConsciousnessEngine_calculateAwarenessMetrics, _ConsciousnessEngine_calculateConsciousnessState;
/**
 * Custom error class for specific issues within the Consciousness Engine.
 * This allows for more precise error handling by consumers of the module.
 */
class ConsciousnessProcessingError extends Error {
    /**
     * @param {string} message - The error message.
     * @param {object} [details] - Optional object containing additional context.
     */
    constructor(message, details = {}) {
        super(message);
        this.name = 'ConsciousnessProcessingError';
        this.details = details;
        this.timestamp = new Date().toISOString();
    }
}
/**
 * Defines the primary states of consciousness that the engine can identify.
 * These are used as keys in the probabilistic state calculation.
 * @readonly
 * @enum {string}
 */
const ConsciousnessState = {
    FOCUSED_ANALYTICAL: 'FOCUSED_ANALYTICAL', // High coherence, low sensory load
    CREATIVE_DIFFUSE: 'CREATIVE_DIFFUSE', // Low coherence, high associative thought
    SENSORY_IMMERSION: 'SENSORY_IMMERSION', // High sensory bandwidth, low internal chatter
    INTROSPECTIVE: 'INTROSPECTIVE', // High memory access, low external sensory input
    MEDITATIVE_QUIETUDE: 'MEDITATIVE_QUIETUDE', // Low activity across all channels
    OVERWHELMED: 'OVERWHELMED', // High activity and contradictions, low coherence
};
/**
 * The core class for processing and analyzing consciousness data.
 * It maintains an internal state and provides methods to update and query it.
 */
class ConsciousnessEngine {
    /**
     * Initializes the Consciousness Engine.
     * @param {object} [config={}] - Configuration options for the engine.
     * @param {object} [config.weights] - Weights for tuning metric calculations.
     * @param {number} [config.weights.coherence=1.5] - Weight for cognitive coherence in state calculation.
     * @param {number} [config.weights.sensory=1.2] - Weight for sensory bandwidth.
     * @param {number} [config.weights.affective=1.3] - Weight for affective complexity.
     */
    constructor(config = {}) {
        _ConsciousnessEngine_instances.add(this);
        _ConsciousnessEngine_currentState.set(this, void 0);
        _ConsciousnessEngine_awarenessMetrics.set(this, void 0);
        _ConsciousnessEngine_emotionalAnalysis.set(this, void 0);
        _ConsciousnessEngine_config.set(this, void 0);
        __classPrivateFieldSet(this, _ConsciousnessEngine_config, {
            weights: {
                coherence: config.weights?.coherence ?? 1.5,
                sensory: config.weights?.sensory ?? 1.2,
                affective: config.weights?.affective ?? 1.3,
            },
        }, "f");
        __classPrivateFieldGet(this, _ConsciousnessEngine_instances, "m", _ConsciousnessEngine_resetState).call(this);
    }
    /**
     * Processes a new snapshot of consciousness data. This is the main entry point.
     * @param {object} dataStream - The raw data object for a moment in time.
     * @param {object} dataStream.cognitive - Data related to thought processes.
     * @param {string[]} dataStream.cognitive.concepts - Array of active concepts or propositions.
     * @param {number} dataStream.cognitive.focusIntensity - A value from 0.0 to 1.0.
     * @param {object} dataStream.sensory - Data from sensory inputs.
     * @param {object} dataStream.sensory.visual - Visual stream metrics.
     * @param {number} dataStream.sensory.visual.novelty - 0.0 to 1.0 scale of newness.
     * @param {number} dataStream.sensory.visual.complexity - 0.0 to 1.0 scale of complexity.
     * @param {object} dataStream.emotional - Internal emotional state data.
     * @param {number} dataStream.emotional.valence - -1.0 (negative) to 1.0 (positive).
     * @param {number} dataStream.emotional.arousal - 0.0 (calm) to 1.0 (excited).
     * @param {number[]} dataStream.emotional.primaries - Array of primary emotion intensities (e.g., joy, fear).
     * @param {object} [dataStream.externalContext] - Optional data about the external environment for empathy calculation.
     * @param {object} [dataStream.externalContext.emotionalVector] - Valence/Arousal vector of an external entity.
     * @throws {ConsciousnessProcessingError} If the input data is invalid or incomplete.
     */
    processInputStream(dataStream) {
        try {
            __classPrivateFieldGet(this, _ConsciousnessEngine_instances, "m", _ConsciousnessEngine_validateInputStream).call(this, dataStream);
            // 1. Enhance Emotional Intelligence Processing
            __classPrivateFieldGet(this, _ConsciousnessEngine_instances, "m", _ConsciousnessEngine_processEmotionalIntelligence).call(this, dataStream.emotional, dataStream.externalContext);
            // 2. Calculate New Awareness Metrics
            __classPrivateFieldGet(this, _ConsciousnessEngine_instances, "m", _ConsciousnessEngine_calculateAwarenessMetrics).call(this, dataStream.cognitive, dataStream.sensory);
            // 3. Improve Consciousness State Calculations
            __classPrivateFieldGet(this, _ConsciousnessEngine_instances, "m", _ConsciousnessEngine_calculateConsciousnessState).call(this, dataStream);
        }
        catch (error) {
            if (error instanceof ConsciousnessProcessingError) {
                throw error;
            }
            // Wrap unexpected errors for consistent error handling
            throw new ConsciousnessProcessingError('An unexpected internal error occurred during processing.', {
                originalError: error
            });
        }
    }
    /**
     * Returns the current calculated consciousness state.
     * @returns {{probabilities: object, dominantState: string}} An object containing the probability distribution
     * and the single most probable state.
     */
    getCurrentState() {
        return { ...__classPrivateFieldGet(this, _ConsciousnessEngine_currentState, "f")
        };
    }
    /**
     * Returns the latest calculated awareness metrics.
     * @returns {{cognitiveCoherence: number, sensoryBandwidth: number, qualiaDepth: number, temporalFocus: string}}
     * An object containing the advanced awareness metrics.
     */
    getAwarenessMetrics() {
        return { ...__classPrivateFieldGet(this, _ConsciousnessEngine_awarenessMetrics, "f")
        };
    }
    /**
     * Returns the latest analysis of the emotional state.
     * @returns {{affectiveComplexity: number, currentVector: object, empathicResonance: number}}
     * An object containing detailed emotional intelligence data.
     */
    getEmotionalAnalysis() {
        return { ...__classPrivateFieldGet(this, _ConsciousnessEngine_emotionalAnalysis, "f")
        };
    }
}
_ConsciousnessEngine_currentState = new WeakMap(), _ConsciousnessEngine_awarenessMetrics = new WeakMap(), _ConsciousnessEngine_emotionalAnalysis = new WeakMap(), _ConsciousnessEngine_config = new WeakMap(), _ConsciousnessEngine_instances = new WeakSet(), _ConsciousnessEngine_resetState = function _ConsciousnessEngine_resetState() {
    __classPrivateFieldSet(this, _ConsciousnessEngine_currentState, {
        probabilities: {
            [ConsciousnessState.MEDITATIVE_QUIETUDE]: 1.0
        },
        dominantState: ConsciousnessState.MEDITATIVE_QUIETUDE,
    }, "f");
    __classPrivateFieldSet(this, _ConsciousnessEngine_awarenessMetrics, {
        cognitiveCoherence: 1.0,
        sensoryBandwidth: 0.0,
        qualiaDepth: 0.0,
        temporalFocus: 'present',
    }, "f");
    __classPrivateFieldSet(this, _ConsciousnessEngine_emotionalAnalysis, {
        affectiveComplexity: 0.0,
        currentVector: { valence: 0.0, arousal: 0.0, dominance: 0.5 },
        empathicResonance: 0.0,
    }, "f");
}, _ConsciousnessEngine_validateInputStream = function _ConsciousnessEngine_validateInputStream(dataStream) {
    if (!dataStream) {
        throw new ConsciousnessProcessingError('Input data stream cannot be null or undefined.');
    }
    if (!dataStream.cognitive || !dataStream.sensory || !dataStream.emotional) {
        throw new ConsciousnessProcessingError('Input stream is missing one or more core components: cognitive, sensory, emotional.');
    }
    if (!Array.isArray(dataStream.cognitive.concepts)) {
        throw new ConsciousnessProcessingError('cognitive.concepts must be an array.');
    }
}, _ConsciousnessEngine_processEmotionalIntelligence = function _ConsciousnessEngine_processEmotionalIntelligence(emotionalData, externalContext) {
    const { valence, arousal, primaries } = emotionalData;
    // Affective Complexity: Measures the richness of the emotional experience.
    // A simple state (e.g., pure joy) has low complexity. A mixed state (e.g., bittersweet) has high complexity.
    const activeEmotions = primaries.filter(p => p > 0.1).length;
    const entropy = primaries.reduce((acc, p) => {
        return p > 0 ? acc - p * Math.log2(p) : acc;
    }, 0);
    __classPrivateFieldGet(this, _ConsciousnessEngine_emotionalAnalysis, "f").affectiveComplexity = (activeEmotions / (primaries.length + 1)) * (1 + entropy);
    // Update the current emotional vector (VAD model: Valence, Arousal, Dominance)
    // Dominance is estimated from focus intensity and valence.
    __classPrivateFieldGet(this, _ConsciousnessEngine_emotionalAnalysis, "f").currentVector = {
        valence,
        arousal,
        dominance: (emotionalData.dominance !== undefined) ? emotionalData.dominance : (0.5 + (valence * 0.5)),
    };
    // Empathic Resonance: Measures the alignment with an external emotional context.
    if (externalContext?.emotionalVector) {
        const ext = externalContext.emotionalVector;
        const distance = Math.sqrt(Math.pow(valence - ext.valence, 2) +
            Math.pow(arousal - ext.arousal, 2));
        // Resonance is the inverse of emotional distance (1 is perfect alignment, 0 is opposite).
        __classPrivateFieldGet(this, _ConsciousnessEngine_emotionalAnalysis, "f").empathicResonance = Math.max(0, 1 - distance / 2);
    }
    else {
        __classPrivateFieldGet(this, _ConsciousnessEngine_emotionalAnalysis, "f").empathicResonance = 0.0;
    }
}, _ConsciousnessEngine_calculateAwarenessMetrics = function _ConsciousnessEngine_calculateAwarenessMetrics(cognitiveData, sensoryData) {
    // Cognitive Coherence: Measures the logical consistency of active thoughts.
    // It looks for explicit contradictions (e.g., 'A' and 'NOT A').
    const concepts = new Set(cognitiveData.concepts);
    let contradictions = 0;
    concepts.forEach(concept => {
        if (concept.startsWith('NOT ') && concepts.has(concept.substring(4))) {
            contradictions++;
        }
    });
    __classPrivateFieldGet(this, _ConsciousnessEngine_awarenessMetrics, "f").cognitiveCoherence = concepts.size > 0 ?
        1.0 - (contradictions / concepts.size) :
        1.0;
    // Sensory Bandwidth: Total volume and richness of incoming sensory data.
    let totalBandwidth = 0;
    Object.values(sensoryData).forEach(stream => {
        totalBandwidth += (stream.complexity ?? 0) * (stream.novelty ?? 1.0);
    });
    __classPrivateFieldGet(this, _ConsciousnessEngine_awarenessMetrics, "f").sensoryBandwidth = Math.min(1.0, totalBandwidth / Object.keys(sensoryData).length);
    // Qualia Depth: An innovative metric for the richness of subjective experience.
    // It's a function of sensory novelty and emotional intensity.
    const emotionalIntensity = (Math.abs(__classPrivateFieldGet(this, _ConsciousnessEngine_emotionalAnalysis, "f").currentVector.valence) + __classPrivateFieldGet(this, _ConsciousnessEngine_emotionalAnalysis, "f").currentVector.arousal) / 2;
    const sensoryNovelty = __classPrivateFieldGet(this, _ConsciousnessEngine_awarenessMetrics, "f").sensoryBandwidth; // Using bandwidth as a proxy for novelty here
    __classPrivateFieldGet(this, _ConsciousnessEngine_awarenessMetrics, "f").qualiaDepth = sensoryNovelty * emotionalIntensity * __classPrivateFieldGet(this, _ConsciousnessEngine_config, "f").weights.affective;
    // Temporal Focus: Determines if the current focus is on past, present, or future.
    // This would typically be derived from memory access patterns or linguistic analysis.
    __classPrivateFieldGet(this, _ConsciousnessEngine_awarenessMetrics, "f").temporalFocus = cognitiveData.temporalBias || 'present';
}, _ConsciousnessEngine_calculateConsciousnessState = function _ConsciousnessEngine_calculateConsciousnessState(dataStream) {
    const { focusIntensity } = dataStream.cognitive;
    const { cognitiveCoherence, sensoryBandwidth } = __classPrivateFieldGet(this, _ConsciousnessEngine_awarenessMetrics, "f");
    const { affectiveComplexity } = __classPrivateFieldGet(this, _ConsciousnessEngine_emotionalAnalysis, "f");
    // Calculate scores for each state based on the current metrics.
    const scores = {
        [ConsciousnessState.FOCUSED_ANALYTICAL]: focusIntensity * cognitiveCoherence,
        [ConsciousnessState.CREATIVE_DIFFUSE]: (1 - focusIntensity) * (1 - cognitiveCoherence) * affectiveComplexity,
        [ConsciousnessState.SENSORY_IMMERSION]: sensoryBandwidth * (1 - focusIntensity),
        [ConsciousnessState.INTROSPECTIVE]: (dataStream.memory?.retrievalRate > 5 ? 1 : 0.5) * (1 - sensoryBandwidth),
        [ConsciousnessState.MEDITATIVE_QUIETUDE]: (1 - sensoryBandwidth) * (1 - focusIntensity) * (1 - __classPrivateFieldGet(this, _ConsciousnessEngine_emotionalAnalysis, "f").currentVector.arousal),
        [ConsciousnessState.OVERWHELMED]: sensoryBandwidth * (1 - cognitiveCoherence) * __classPrivateFieldGet(this, _ConsciousnessEngine_emotionalAnalysis, "f").currentVector.arousal,
    };
    // Normalize scores into a probability distribution.
    const totalScore = Object.values(scores).reduce((sum, score) => sum + score, 0);
    if (totalScore === 0) {
        __classPrivateFieldGet(this, _ConsciousnessEngine_instances, "m", _ConsciousnessEngine_resetState).call(this); // Fallback to default if no state is active
        return;
    }
    const probabilities = {};
    let dominantState = '';
    let maxProb = 0;
    for (const state in scores) {
        const prob = scores[state] / totalScore;
        probabilities[state] = prob;
        if (prob > maxProb) {
            maxProb = prob;
            dominantState = state;
        }
    }
    __classPrivateFieldSet(this, _ConsciousnessEngine_currentState, {
        probabilities,
        dominantState
    }, "f");
};
module.exports = ConsciousnessEngine;
