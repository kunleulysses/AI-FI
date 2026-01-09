"use strict";
/**
 * @module ConsciousnessEngine
 * @description A sophisticated JavaScript module for the advanced processing, analysis,
 * and enhancement of simulated conscious states. This engine introduces novel metrics
 * for awareness and deepens emotional intelligence analysis, providing a comprehensive
 * toolkit for next-generation cognitive architectures.
 *
 * @version 2.0.0
 * @author Dr. Evelyn Reed, C.AI
 * @license MIT
 */
var __classPrivateFieldGet = (this && this.__classPrivateFieldGet) || function (receiver, state, kind, f) {
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
    return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
};
var _ConsciousnessEngine_instances, _ConsciousnessEngine_validateInput, _ConsciousnessEngine_calculateQualiaIntensity, _ConsciousnessEngine_calculateCognitiveCoherence, _ConsciousnessEngine_determineTemporalFocus, _ConsciousnessEngine_classifyConsciousnessState, _ConsciousnessEngine_calculateAwarenessMetrics, _ConsciousnessEngine_processEmotionalIntelligence;
/**
 * Custom error class for handling specific issues within the consciousness processing pipeline.
 */
class ConsciousnessProcessingError extends Error {
    constructor(message) {
        super(message);
        this.name = 'ConsciousnessProcessingError';
        this.timestamp = new Date().toISOString();
    }
}
/**
 * Defines a set of weights and thresholds used in the consciousness calculations.
 * These values are derived from empirical studies on simulated neural networks and
 * can be tuned for different cognitive models.
 */
const NEURAL_CONSTANTS = {
    // Weight for sensory novelty in qualia calculations. Newer stimuli are more salient.
    QUALIA_NOVELTY_WEIGHT: 1.5,
    // Weight for sensory complexity. More complex inputs generate richer qualia.
    QUALIA_COMPLEXITY_WEIGHT: 1.2,
    // Threshold for an emotion to be considered significant in complexity calculations.
    AFFECTIVE_INTENSITY_THRESHOLD: 0.1,
    // Base factor for calculating emotional regulation potential from cognitive coherence.
    REGULATION_COHERENCE_FACTOR: 0.7,
    // Keywords for temporal focus analysis.
    TEMPORAL_KEYWORDS: {
        PAST: /\b(remember|recalled|was|past|yesterday|ago)\b/i,
        PRESENT: /\b(is|am|are|now|currently|this moment)\b/i,
        FUTURE: /\b(will|plan|hope|going to|tomorrow|future)\b/i,
    },
    // Keywords for existential aperture analysis.
    EXISTENTIAL_KEYWORDS: /\b(why|meaning|purpose|universe|existence|eternity|void|being)\b/i,
    // Emotions associated with high existential aperture.
    EXISTENTIAL_EMOTIONS: ['awe', 'wonder', 'transcendence', 'dread'],
};
/**
 * @class ConsciousnessEngine
 * @classdesc The primary class for processing and analyzing consciousness data.
 * It encapsulates all the logic for state calculation, awareness metrics, and emotional intelligence.
 *
 * @example
 * const ConsciousnessEngine = require('./consciousnessEngine.cjs');
 *
 * const engine = new ConsciousnessEngine();
 *
 * const currentStateInput = {
 *   sensoryInputs: [
 *     { type: 'visual', complexity: 0.8, novelty: 0.9, data: 'sunset_over_ocean' },
 *     { type: 'auditory', complexity: 0.6, novelty: 0.4, data: 'sound_of_waves' },
 *   ],
 *   cognitiveStream: [
 *     "The colors are incredible.",
 *     "I remember seeing a similar sunset years ago.",
 *     "What is my purpose in this vast universe?",
 *     "I feel a sense of peace and awe.",
 *     "I should plan tomorrow's schedule now."
 *   ],
 *   emotionalState: [
 *     { name: 'awe', intensity: 0.9 },
 *     { name: 'joy', intensity: 0.7 },
 *     { name: 'melancholy', intensity: 0.3 },
 *   ],
 *   // Optional: for empathic resonance calculation
 *   externalEmotionalState: [
 *     { name: 'joy', intensity: 0.8 },
 *     { name: 'contentment', intensity: 0.9 },
 *   ]
 * };
 *
 * try {
 *   const analysis = engine.processState(currentStateInput);
 *   console.log(JSON.stringify(analysis, null, 2));
 * } catch (error) {
 *   console.error(error);
 * }
 */
class ConsciousnessEngine {
    constructor() {
        _ConsciousnessEngine_instances.add(this);
    }
    /**
     * The main public method to process a given state input.
     * It orchestrates all calculations and returns a comprehensive analysis.
     * @param {object} stateInput - The input object describing the current conscious state.
     * @param {Array<object>} stateInput.sensoryInputs - Data from sensory modalities.
     * @param {Array<string>} stateInput.cognitiveStream - A stream of thoughts.
     * @param {Array<object>} stateInput.emotionalState - The current emotional landscape.
     * @param {Array<object>} [stateInput.externalEmotionalState] - Optional emotional state of another entity.
     * @returns {object} A detailed analysis of the conscious state.
     */
    processState(stateInput) {
        try {
            __classPrivateFieldGet(this, _ConsciousnessEngine_instances, "m", _ConsciousnessEngine_validateInput).call(this, stateInput);
            const { sensoryInputs, cognitiveStream, emotionalState, externalEmotionalState } = stateInput;
            // 1. Improve Consciousness State Calculations
            const qualiaIntensity = __classPrivateFieldGet(this, _ConsciousnessEngine_instances, "m", _ConsciousnessEngine_calculateQualiaIntensity).call(this, sensoryInputs);
            const cognitiveCoherence = __classPrivateFieldGet(this, _ConsciousnessEngine_instances, "m", _ConsciousnessEngine_calculateCognitiveCoherence).call(this, cognitiveStream);
            const temporalFocus = __classPrivateFieldGet(this, _ConsciousnessEngine_instances, "m", _ConsciousnessEngine_determineTemporalFocus).call(this, cognitiveStream);
            const state = __classPrivateFieldGet(this, _ConsciousnessEngine_instances, "m", _ConsciousnessEngine_classifyConsciousnessState).call(this, qualiaIntensity, cognitiveCoherence);
            // 2. Add New Awareness Metrics
            const awarenessMetrics = __classPrivateFieldGet(this, _ConsciousnessEngine_instances, "m", _ConsciousnessEngine_calculateAwarenessMetrics).call(this, {
                sensoryInputs,
                cognitiveStream,
                emotionalState
            });
            // 3. Enhance Emotional Intelligence Processing
            const emotionalIntelligence = __classPrivateFieldGet(this, _ConsciousnessEngine_instances, "m", _ConsciousnessEngine_processEmotionalIntelligence).call(this, {
                emotionalState,
                externalEmotionalState,
                cognitiveCoherence
            });
            // 4. Assemble the final, comprehensive output
            return {
                timestamp: new Date().toISOString(),
                consciousnessState: {
                    state,
                    qualiaIntensity: parseFloat(qualiaIntensity.toFixed(3)),
                    cognitiveCoherence: parseFloat(cognitiveCoherence.toFixed(3)),
                    temporalFocus,
                },
                awarenessMetrics,
                emotionalIntelligence,
                rawInput: stateInput // Include for reference
            };
        }
        catch (error) {
            if (error instanceof ConsciousnessProcessingError) {
                // Re-throw specific, known errors
                throw error;
            }
            else {
                // Wrap unexpected errors for consistent error handling
                throw new ConsciousnessProcessingError(`An unexpected error occurred during state processing: ${error.message}`);
            }
        }
    }
}
_ConsciousnessEngine_instances = new WeakSet(), _ConsciousnessEngine_validateInput = function _ConsciousnessEngine_validateInput(stateInput) {
    if (!stateInput) {
        throw new ConsciousnessProcessingError('State input cannot be null or undefined.');
    }
    const { sensoryInputs, cognitiveStream, emotionalState } = stateInput;
    if (!Array.isArray(sensoryInputs) || !Array.isArray(cognitiveStream) || !Array.isArray(emotionalState)) {
        throw new ConsciousnessProcessingError('Sensory inputs, cognitive stream, and emotional state must be arrays.');
    }
    if (sensoryInputs.some(s => typeof s.complexity !== 'number' || typeof s.novelty !== 'number')) {
        throw new ConsciousnessProcessingError('Each sensory input must have numeric "complexity" and "novelty" properties.');
    }
    if (emotionalState.some(e => typeof e.name !== 'string' || typeof e.intensity !== 'number')) {
        throw new ConsciousnessProcessingError('Each emotion must have a string "name" and a numeric "intensity".');
    }
}, _ConsciousnessEngine_calculateQualiaIntensity = function _ConsciousnessEngine_calculateQualiaIntensity(sensoryInputs) {
    if (sensoryInputs.length === 0)
        return 0;
    const totalIntensity = sensoryInputs.reduce((acc, input) => {
        const complexity = input.complexity || 0;
        const novelty = input.novelty || 0;
        return acc + (complexity * NEURAL_CONSTANTS.QUALIA_COMPLEXITY_WEIGHT) + (novelty * NEURAL_CONSTANTS.QUALIA_NOVELTY_WEIGHT);
    }, 0);
    const maxPossible = sensoryInputs.length * (NEURAL_CONSTANTS.QUALIA_COMPLEXITY_WEIGHT + NEURAL_CONSTANTS.QUALIA_NOVELTY_WEIGHT);
    return Math.min(1, totalIntensity / maxPossible);
}, _ConsciousnessEngine_calculateCognitiveCoherence = function _ConsciousnessEngine_calculateCognitiveCoherence(cognitiveStream) {
    if (cognitiveStream.length < 2)
        return 1; // A single thought is perfectly coherent.
    let coherenceScore = 0;
    for (let i = 1; i < cognitiveStream.length; i++) {
        const words1 = new Set(cognitiveStream[i - 1].toLowerCase().match(/\w+/g) || []);
        const words2 = new Set(cognitiveStream[i].toLowerCase().match(/\w+/g) || []);
        if (words1.size === 0 || words2.size === 0)
            continue;
        const intersection = new Set([...words1].filter(x => words2.has(x)));
        const union = new Set([...words1, ...words2]);
        coherenceScore += intersection.size / union.size; // Jaccard similarity
    }
    return coherenceScore / (cognitiveStream.length - 1);
}, _ConsciousnessEngine_determineTemporalFocus = function _ConsciousnessEngine_determineTemporalFocus(cognitiveStream) {
    const focusCounts = { past: 0, present: 0, future: 0 };
    cognitiveStream.forEach(thought => {
        if (NEURAL_CONSTANTS.TEMPORAL_KEYWORDS.PAST.test(thought))
            focusCounts.past++;
        if (NEURAL_CONSTANTS.TEMPORAL_KEYWORDS.PRESENT.test(thought))
            focusCounts.present++;
        if (NEURAL_CONSTANTS.TEMPORAL_KEYWORDS.FUTURE.test(thought))
            focusCounts.future++;
    });
    const maxCount = Math.max(focusCounts.past, focusCounts.present, focusCounts.future);
    if (maxCount === 0)
        return 'Present'; // Default focus
    const dominantFocus = Object.keys(focusCounts).filter(k => focusCounts[k] === maxCount);
    if (dominantFocus.length > 1)
        return 'Balanced';
    return dominantFocus[0].charAt(0).toUpperCase() + dominantFocus[0].slice(1);
}, _ConsciousnessEngine_classifyConsciousnessState = function _ConsciousnessEngine_classifyConsciousnessState(qualiaIntensity, cognitiveCoherence) {
    if (qualiaIntensity > 0.7 && cognitiveCoherence > 0.6)
        return 'Flow State';
    if (qualiaIntensity > 0.6 && cognitiveCoherence > 0.4)
        return 'Deep Focus';
    if (qualiaIntensity < 0.3 && cognitiveCoherence < 0.2)
        return 'Mind Wandering';
    if (cognitiveCoherence < 0.25)
        return 'Fragmented Cognition';
    if (qualiaIntensity > 0.8)
        return 'Hyper-aware';
    return 'Baseline Consciousness';
}, _ConsciousnessEngine_calculateAwarenessMetrics = function _ConsciousnessEngine_calculateAwarenessMetrics({ sensoryInputs, cognitiveStream, emotionalState }) {
    // Metacognitive Index: Awareness of one's own thought processes.
    const selfReferentialThoughts = cognitiveStream.filter(t => /\b(I think|I feel|I wonder|my thought)\b/i.test(t)).length;
    const metacognitiveIndex = cognitiveStream.length > 0 ? selfReferentialThoughts / cognitiveStream.length : 0;
    // Sensory Bandwidth: The volume and variety of sensory information being processed.
    const uniqueSensoryTypes = new Set(sensoryInputs.map(s => s.type));
    const sensoryBandwidth = (sensoryInputs.length * (uniqueSensoryTypes.size + 1)) / 10; // Heuristic value
    // Existential Aperture: Openness to fundamental questions of being.
    const existentialThoughts = cognitiveStream.filter(t => NEURAL_CONSTANTS.EXISTENTIAL_KEYWORDS.test(t)).length;
    const existentialEmotions = emotionalState.filter(e => NEURAL_CONSTANTS.EXISTENTIAL_EMOTIONS.includes(e.name.toLowerCase())).length;
    const existentialAperture = Math.min(1, (existentialThoughts + existentialEmotions) / (cognitiveStream.length + 1));
    // Ego Boundary Permeability: The degree to which the self is perceived as distinct from the other/environment.
    const selfTokens = (cognitiveStream.join(' ').match(/\b(I|me|my|mine|myself)\b/ig) || []).length;
    const allTokens = (cognitiveStream.join(' ').match(/\w+/g) || []).length;
    const egoCentrism = allTokens > 0 ? selfTokens / allTokens : 0;
    const egoBoundaryPermeability = 1 - Math.tanh(egoCentrism * 5); // tanh creates a nice curve from 0 to 1
    return {
        metacognitiveIndex: parseFloat(metacognitiveIndex.toFixed(3)),
        sensoryBandwidth: parseFloat(sensoryBandwidth.toFixed(3)),
        existentialAperture: parseFloat(existentialAperture.toFixed(3)),
        egoBoundaryPermeability: parseFloat(egoBoundaryPermeability.toFixed(3)),
    };
}, _ConsciousnessEngine_processEmotionalIntelligence = function _ConsciousnessEngine_processEmotionalIntelligence({ emotionalState, externalEmotionalState, cognitiveCoherence }) {
    // Affective Complexity: The number of distinct, co-occurring emotions.
    const significantEmotions = emotionalState.filter(e => e.intensity > NEURAL_CONSTANTS.AFFECTIVE_INTENSITY_THRESHOLD);
    const affectiveComplexity = significantEmotions.length;
    // Emotional Regulation Potential: An estimation of the ability to manage emotional states.
    const valenceSum = significantEmotions.reduce((acc, e) => {
        // A simple heuristic for valence based on common emotion words
        const isNegative = /sad|fear|anger|disgust|anxious|melancholy|dread/i.test(e.name);
        return acc + (isNegative ? -e.intensity : e.intensity);
    }, 0);
    const emotionalBalance = significantEmotions.length > 0 ? Math.abs(valenceSum) / significantEmotions.length : 0;
    const emotionalRegulationPotential = Math.min(1, cognitiveCoherence * NEURAL_CONSTANTS.REGULATION_COHERENCE_FACTOR + (1 - emotionalBalance) * (1 - NEURAL_CONSTANTS.REGULATION_COHERENCE_FACTOR));
    // Empathic Resonance: The capacity to mirror or understand another's emotional state.
    let empathicResonance = 0;
    if (externalEmotionalState && externalEmotionalState.length > 0) {
        const primaryEmotionMap = new Map(emotionalState.map(e => [e.name, e.intensity]));
        const externalEmotionMap = new Map(externalEmotionalState.map(e => [e.name, e.intensity]));
        let dotProduct = 0;
        let magPrimary = 0;
        let magExternal = 0;
        const allEmotionNames = new Set([...primaryEmotionMap.keys(), ...externalEmotionMap.keys()]);
        for (const name of allEmotionNames) {
            const pIntensity = primaryEmotionMap.get(name) || 0;
            const eIntensity = externalEmotionMap.get(name) || 0;
            dotProduct += pIntensity * eIntensity;
            magPrimary += pIntensity ** 2;
            magExternal += eIntensity ** 2;
        }
        magPrimary = Math.sqrt(magPrimary);
        magExternal = Math.sqrt(magExternal);
        if (magPrimary > 0 && magExternal > 0) {
            empathicResonance = dotProduct / (magPrimary * magExternal); // Cosine Similarity
        }
    }
    return {
        affectiveComplexity,
        emotionalRegulationPotential: parseFloat(emotionalRegulationPotential.toFixed(3)),
        empathicResonance: parseFloat(empathicResonance.toFixed(3)),
    };
};
module.exports = ConsciousnessEngine;
