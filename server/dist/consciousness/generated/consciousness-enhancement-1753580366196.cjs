"use strict";
/**
 * @module Consciousness
 * @description A sophisticated JavaScript module for simulating and enhancing consciousness processing.
 * This module provides a framework for modeling cognitive states, awareness metrics, and emotional intelligence,
 * based on theoretical principles from cognitive science and philosophy of mind.
 *
 * It is designed for applications in advanced AI, cognitive architecture research,
 * and immersive digital experiences where a deeper simulation of an entity's internal state is required.
 *
 * @version 1.0.0
 * @author A.I. Cogitatus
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
var _ConsciousnessProcessor_instances, _ConsciousnessProcessor_cognitiveData, _ConsciousnessProcessor_emotionalState, _ConsciousnessProcessor_memoryTrace, _ConsciousnessProcessor_validateInput, _ConsciousnessProcessor_validateAllInputs;
// --- Constants and Configuration ---
/**
 * @readonly
 * @enum {string}
 * @description Defines the possible primary consciousness states, representing a spectrum of cognitive activity.
 */
const ConsciousnessState = {
    FOCUSED_AWARENESS: 'FocusedAwareness', // High attention, task-oriented, reduced self-awareness.
    MIND_WANDERING: 'MindWandering', // Default mode network activity, associative thought, creative incubation.
    MEDITATIVE_STATE: 'MeditativeState', // High present-moment awareness, low cognitive arousal.
    CREATIVE_FLOW: 'CreativeFlow', // Optimal experience state;
    module, : .exports.ConsciousnessState = ConsciousnessState, high, engagement, skill
} - challenge, balance, RECEPTIVE_OBSERVATION, // Passive but alert state, taking in sensory data without judgment.
ANALYTICAL_RUMINATION; // Internally directed, problem-solving thought.
;
/**
 * @readonly
 * @enum {string}
 * @description Core emotions based on a simplified psychological model (e.g., Plutchik's wheel).
 */
const CoreEmotion = {
    JOY: 'joy',
    TRUST: 'trust',
    FEAR: 'fear',
    SURPRISE: 'surprise',
    SADNESS: 'sadness',
    DISGUST: 'disgust',
    ANGER: 'anger',
    ANTICIPATION: 'anticipation',
};
module.exports.CoreEmotion = CoreEmotion;
// --- Custom Error Handling ---
/**
 * Custom error for invalid input data provided to the processor.
 * This ensures that the consciousness model only receives valid, normalized data.
 * @extends Error
 */
class InvalidConsciousnessInputError extends Error {
    constructor(message) {
        super(message);
        this.name = 'InvalidConsciousnessInputError';
        this.timestamp = new Date().toISOString();
    }
}
// --- The Main Processor Class ---
/**
 * @class ConsciousnessProcessor
 * @description The core engine for processing and analyzing consciousness data streams.
 * It integrates cognitive, sensory, and emotional inputs to produce a holistic, multi-faceted
 * analysis of a simulated conscious entity's internal state.
 */
class ConsciousnessProcessor {
    /**
     * Creates an instance of the ConsciousnessProcessor.
     * @param {object} [initialState={}] - Optional initial state configuration.
     * @param {object} [initialState.cognitiveData] - Initial cognitive parameters. All values should be 0-1.
     * @param {object} [initialState.emotionalState] - Initial emotional intensities. All values should be 0-1.
     */
    constructor(initialState = {}) {
        _ConsciousnessProcessor_instances.add(this);
        // Private fields to encapsulate the internal state of the consciousness model.
        _ConsciousnessProcessor_cognitiveData.set(this, void 0);
        _ConsciousnessProcessor_emotionalState.set(this, void 0);
        _ConsciousnessProcessor_memoryTrace.set(this, void 0);
        __classPrivateFieldSet(this, _ConsciousnessProcessor_cognitiveData, {
            focus: initialState.cognitiveData?.focus ?? 0.5, // 0 (diffuse) to 1 (laser-focused)
            sensoryIntensity: initialState.cognitiveData?.sensoryIntensity ?? 0.5, // 0 (none) to 1 (overwhelming)
            sensoryComplexity: initialState.cognitiveData?.sensoryComplexity ?? 0.5, // 0 (simple tone) to 1 (chaotic city)
            internalClarity: initialState.cognitiveData?.internalClarity ?? 0.5, // 0 (muddled thought) to 1 (clear logic)
            predictiveCertainty: initialState.cognitiveData?.predictiveCertainty ?? 0.5, // 0 (total surprise) to 1 (as expected)
        }, "f");
        __classPrivateFieldSet(this, _ConsciousnessProcessor_emotionalState, {
            [CoreEmotion.JOY]: initialState.emotionalState?.[CoreEmotion.JOY] ?? 0.1,
            [CoreEmotion.TRUST]: initialState.emotionalState?.[CoreEmotion.TRUST] ?? 0.1,
            [CoreEmotion.FEAR]: initialState.emotionalState?.[CoreEmotion.FEAR] ?? 0.1,
            [CoreEmotion.SURPRISE]: initialState.emotionalState?.[CoreEmotion.SURPRISE] ?? 0.1,
            [CoreEmotion.SADNESS]: initialState.emotionalState?.[CoreEmotion.SADNESS] ?? 0.1,
            [CoreEmotion.DISGUST]: initialState.emotionalState?.[CoreEmotion.DISGUST] ?? 0.1,
            [CoreEmotion.ANGER]: initialState.emotionalState?.[CoreEmotion.ANGER] ?? 0.1,
            [CoreEmotion.ANTICIPATION]: initialState.emotionalState?.[CoreEmotion.ANTICIPATION] ?? 0.1,
        }, "f");
        // A short-term memory of the last 20 state transitions for temporal analysis.
        __classPrivateFieldSet(this, _ConsciousnessProcessor_memoryTrace, [], "f");
        __classPrivateFieldGet(this, _ConsciousnessProcessor_instances, "m", _ConsciousnessProcessor_validateAllInputs).call(this);
    }
    /**
     * Processes a new set of data, updating the internal state and returning a full analysis.
     * This is the primary method for feeding new information into the consciousness model.
     * @param {object} input - The input data object.
     * @param {object} [input.cognitive] - Cognitive parameter updates (e.g., { focus: 0.8 }).
     * @param {object} [input.emotions] - Emotional state updates (e.g., { joy: 0.6, fear: 0.1 }).
     * @returns {object} The new comprehensive analysis of the consciousness state.
     * @throws {InvalidConsciousnessInputError} If input data is malformed or out of range.
     */
    process(input) {
        if (input.cognitive) {
            __classPrivateFieldGet(this, _ConsciousnessProcessor_instances, "m", _ConsciousnessProcessor_validateInput).call(this, input.cognitive, 'cognitive');
            Object.assign(__classPrivateFieldGet(this, _ConsciousnessProcessor_cognitiveData, "f"), input.cognitive);
        }
        if (input.emotions) {
            __classPrivateFieldGet(this, _ConsciousnessProcessor_instances, "m", _ConsciousnessProcessor_validateInput).call(this, input.emotions, 'emotions');
            Object.assign(__classPrivateFieldGet(this, _ConsciousnessProcessor_emotionalState, "f"), input.emotions);
        }
        const analysis = this.getComprehensiveAnalysis();
        this.(analysis.consciousnessState.dominantState);
        return analysis;
    }
    /**
     * Calculates the current consciousness state based on internal data.
     * This uses a weighted model to determine the likelihood of each defined state.
     * @returns {{dominantState: ConsciousnessState, stateDistribution: object}} An object with the most likely state and a normalized distribution map.
     */
    calculateConsciousnessState() {
        const { focus, sensoryIntensity, internalClarity, predictiveCertainty } = __classPrivateFieldGet(this, _ConsciousnessProcessor_cognitiveData, "f");
        const totalEmotionalArousal = Object.values(__classPrivateFieldGet(this, _ConsciousnessProcessor_emotionalState, "f")).reduce((sum, val) => sum + val, 0) / Object.keys(CoreEmotion).length;
        const scores = {
            [ConsciousnessState.FOCUSED_AWARENESS]: (focus * 0.7) + (internalClarity * 0.2) + ((1 - sensoryIntensity) * 0.1),
            [ConsciousnessState.MIND_WANDERING]: ((1 - focus) * 0.6) + ((1 - internalClarity) * 0.3) + (Math.random() * 0.1),
            [ConsciousnessState.MEDITATIVE_STATE]: ((1 - totalEmotionalArousal) * 0.5) + (internalClarity * 0.3) + ((1 - focus) * 0.2),
            [ConsciousnessState.CREATIVE_FLOW]: (focus * 0.4) + (__classPrivateFieldGet(this, _ConsciousnessProcessor_emotionalState, "f").joy * 0.3) + ((1 - predictiveCertainty) * 0.2) + (internalClarity * 0.1),
            [ConsciousnessState.RECEPTIVE_OBSERVATION]: (sensoryIntensity * 0.5) + ((1 - focus) * 0.3) + (predictiveCertainty * 0.2),
            [ConsciousnessState.ANALYTICAL_RUMINATION]: (internalClarity * 0.5) + (focus * 0.3) + (__classPrivateFieldGet(this, _ConsciousnessProcessor_emotionalState, "f").anticipation * 0.2),
        };
        let dominantState = ConsciousnessState.MIND_WANDERING;
        let maxScore = -1;
        for (const state in scores) {
            if (scores[state] > maxScore) {
                maxScore = scores[state];
                dominantState = state;
            }
        }
        const totalScore = Object.values(scores).reduce((sum, score) => sum + Math.max(0, score), 0);
        const stateDistribution = {};
        for (const state in scores) {
            stateDistribution[state] = totalScore > 0 ? Math.max(0, scores[state]) / totalScore : 0;
        }
        return { dominantState, stateDistribution };
    }
    /**
     * Calculates advanced awareness metrics that provide deeper insight into the quality of consciousness.
     * @returns {{metacognitiveIndex: number, qualiaRichness: number, temporalCohesion: number}}
     */
    getAwarenessMetrics() {
        const { focus, sensoryIntensity, sensoryComplexity, internalClarity, predictiveCertainty } = __classPrivateFieldGet(this, _ConsciousnessProcessor_cognitiveData, "f");
        // Metacognitive Index: The ability to "think about thinking." High when internal dialogue is clear
        // and focus is moderate, allowing for self-reflection without hyper-fixation.
        const metacognitiveIndex = (internalClarity * 0.7) + (focus * (1 - focus) * 4 * 0.3);
        // Qualia Richness: The subjective richness and depth of perceptual experience.
        // A product of the intensity and complexity of sensory input.
        const qualiaRichness = sensoryIntensity * sensoryComplexity;
        // Temporal Cohesion: The perceived smoothness of the flow of time and experience.
        // Based on the predictability of the environment and the stability of recent internal states.
        const stateConsistency = this.();
        const temporalCohesion = (predictiveCertainty * 0.6) + (stateConsistency * 0.4);
        return {
            metacognitiveIndex: Math.max(0, Math.min(1, metacognitiveIndex)),
            qualiaRichness: Math.max(0, Math.min(1, qualiaRichness)),
            temporalCohesion: Math.max(0, Math.min(1, temporalCohesion)),
        };
    }
    /**
     * Analyzes the current emotional landscape for emotional intelligence metrics.
     * @returns {{dominantEmotion: CoreEmotion, intensity: number, emotionalClarity: number, emotionalResonance: number, fullProfile: object}}
     */
    getEmotionalAnalysis() {
        const emotions = __classPrivateFieldGet(this, _ConsciousnessProcessor_emotionalState, "f");
        let dominantEmotion = CoreEmotion.JOY;
        let maxIntensity = 0;
        let totalIntensity = 0;
        let numActiveEmotions = 0;
        for (const emotion; module.exports = InvalidConsciousnessInputError; )
            ;
    }
}
_ConsciousnessProcessor_cognitiveData = new WeakMap(), _ConsciousnessProcessor_emotionalState = new WeakMap(), _ConsciousnessProcessor_memoryTrace = new WeakMap(), _ConsciousnessProcessor_instances = new WeakSet(), _ConsciousnessProcessor_validateInput = function _ConsciousnessProcessor_validateInput(data, context) {
    for (const key in data) {
        const value = data[key];
        if (typeof value !== 'number' || value < 0 || value > 1) {
            throw new InvalidConsciousnessInputError(`Invalid ${context} input for '${key}': ${value}. Must be a number between 0 and 1.`);
        }
    }
}, _ConsciousnessProcessor_validateAllInputs = function _ConsciousnessProcessor_validateAllInputs() {
    __classPrivateFieldGet(this, _ConsciousnessProcessor_instances, "m", _ConsciousnessProcessor_validateInput).call(this, __classPrivateFieldGet(this, _ConsciousnessProcessor_cognitiveData, "f"), 'cognitiveData');
    __classPrivateFieldGet(this, _ConsciousnessProcessor_instances, "m", _ConsciousnessProcessor_validateInput).call(this, __classPrivateFieldGet(this, _ConsciousnessProcessor_emotionalState, "f"), 'emotionalState');
};
