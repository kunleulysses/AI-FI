"use strict";
/**
 * @module Consciousness
 * @version 2.0.0
 * @description A JavaScript module for advanced modeling and enhancement of synthetic consciousness processing.
 * This module provides a comprehensive framework for calculating consciousness states, awareness metrics,
 * and emotional intelligence, designed for use in advanced AI, cognitive architectures, and simulations.
 *
 * It operates on a conceptual model inspired by integrated information theory, global workspace theory,
 * and psychological models of emotion and awareness.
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
var _ConsciousnessProcessor_instances, _ConsciousnessProcessor_currentState, _ConsciousnessProcessor_qualiaBuffer, _ConsciousnessProcessor_config, _ConsciousnessProcessor_validateInput, _ConsciousnessProcessor_updateQualiaBuffer, _ConsciousnessProcessor_calculateConsciousnessState, _ConsciousnessProcessor_calculateAwarenessMetrics, _ConsciousnessProcessor_calculateEmotionalProfile;
// --- Custom Error Handling ---
/**
 * Custom error class for consciousness processing failures.
 * Provides more specific context than a generic Error.
 * @class ConsciousnessError
 * @extends {Error}
 */
class ConsciousnessError extends Error {
    constructor(message) {
        super(message);
        this.name = 'ConsciousnessError';
        this.timestamp = new Date().toISOString();
    }
}
// --- Core Enumerations and Constants ---
/**
 * Defines the primary operational states of consciousness.
 * @readonly
 * @enum {Symbol}
 */
const ConsciousnessState = Object.freeze({
    /** High-focus, task-oriented, minimal peripheral processing. */
    FOCUSED: Symbol('FOCUSED'),
    /** Mind-wandering, creative, associative thinking. */
    DIFFUSE: Symbol('DIFFUSE'),
    /** Introspective, memory-accessing, self-evaluative. */
    REFLECTIVE: Symbol('REFLECTIVE'),
    /** Low-energy, restful, sensory-input-dampened state. */
    QUIESCENT: Symbol('QUIESCENT'),
});
module.exports.ConsciousnessState = ConsciousnessState;
/**
 * Defines a set of primary emotions based on Plutchik's wheel.
 * These serve as the building blocks for more complex emotional states.
 * @readonly
 * @enum {Symbol}
 */
const PrimaryEmotion = Object.freeze({
    JOY: Symbol('JOY'),
    TRUST: Symbol('TRUST'),
    FEAR: Symbol('FEAR'),
    SURPRISE: Symbol('SURPRISE'),
    SADNESS: Symbol('SADNESS'),
    DISGUST: Symbol('DISGUST'),
    ANGER: Symbol('ANGER'),
    ANTICIPATION: Symbol('ANTICIPATION'),
});
module.exports.PrimaryEmotion = PrimaryEmotion;
/**
 * Defines complex emotions (dyads) as combinations of primary emotions.
 * @private
 */
const EMOTIONAL_DYADS = {
    [PrimaryEmotion.JOY.toString() + PrimaryEmotion.TRUST.toString()]: 'LOVE',
    [PrimaryEmotion.TRUST.toString() + PrimaryEmotion.JOY.toString()]: 'LOVE',
    [PrimaryEmotion.JOY.toString() + PrimaryEmotion.ANTICIPATION.toString()]: 'OPTIMISM',
    [PrimaryEmotion.ANTICIPATION.toString() + PrimaryEmotion.JOY.toString()]: 'OPTIMISM',
    [PrimaryEmotion.TRUST.toString() + PrimaryEmotion.FEAR.toString()]: 'SUBMISSION',
    [PrimaryEmotion.FEAR.toString() + PrimaryEmotion.TRUST.toString()]: 'SUBMISSION',
    [PrimaryEmotion.FEAR.toString() + PrimaryEmotion.SURPRISE.toString()]: 'AWE',
    [PrimaryEmotion.SURPRISE.toString() + PrimaryEmotion.FEAR.toString()]: 'AWE',
    [PrimaryEmotion.SURPRISE.toString() + PrimaryEmotion.SADNESS.toString()]: 'DISAPPROVAL',
    [PrimaryEmotion.SADNESS.toString() + PrimaryEmotion.SURPRISE.toString()]: 'DISAPPROVAL',
    [PrimaryEmotion.SADNESS.toString() + PrimaryEmotion.DISGUST.toString()]: 'REMORSE',
    [PrimaryEmotion.DISGUST.toString() + PrimaryEmotion.SADNESS.toString()]: 'REMORSE',
    [PrimaryEmotion.DISGUST.toString() + PrimaryEmotion.ANGER.toString()]: 'CONTEMPT',
    [PrimaryEmotion.ANGER.toString() + PrimaryEmotion.DISGUST.toString()]: 'CONTEMPT',
    [PrimaryEmotion.ANGER.toString() + PrimaryEmotion.ANTICIPATION.toString()]: 'AGGRESSIVENESS',
    [PrimaryEmotion.ANTICIPATION.toString() + PrimaryEmotion.ANGER.toString()]: 'AGGRESSIVENESS',
};
/**
 * The core class for processing and analyzing consciousness data.
 * It maintains an internal state and processes new inputs to generate
 * comprehensive insights into the synthetic entity's current conscious experience.
 *
 * @class ConsciousnessProcessor
 */
class ConsciousnessProcessor {
    /**
     * Initializes the ConsciousnessProcessor.
     * @param {object} [initialState={}] - The starting state of the consciousness model.
     * @param {number} [initialState.cognitiveLoad=0.1] - Normalized value (0-1) of current mental workload.
     * @param {number} [initialState.emotionalValence=0] - Emotional tone (-1 for negative, 1 for positive).
     * @param {number} [initialState.emotionalArousal=0.1] - Emotional intensity (0-1).
     * @param {number} [initialState.systemHealth=1.0] - Overall system integrity (0-1).
     * @param {object} [config={}] - Configuration for the processor.
     * @param {number} [config.qualiaBufferSize=10] - The number of recent events to store for reflection.
     */
    constructor(initialState = {}, config = {}) {
        _ConsciousnessProcessor_instances.add(this);
        _ConsciousnessProcessor_currentState.set(this, void 0);
        _ConsciousnessProcessor_qualiaBuffer.set(this, void 0); // A buffer for recent significant sensory/cognitive events
        _ConsciousnessProcessor_config.set(this, void 0);
        __classPrivateFieldSet(this, _ConsciousnessProcessor_config, {
            qualiaBufferSize: config.qualiaBufferSize || 10,
        }, "f");
        __classPrivateFieldSet(this, _ConsciousnessProcessor_currentState, {
            cognitiveLoad: initialState.cognitiveLoad ?? 0.1,
            emotionalValence: initialState.emotionalValence ?? 0.0,
            emotionalArousal: initialState.emotionalArousal ?? 0.1,
            systemHealth: initialState.systemHealth ?? 1.0,
            lastUpdate: new Date().toISOString(),
        }, "f");
        __classPrivateFieldSet(this, _ConsciousnessProcessor_qualiaBuffer, [], "f");
    }
    /**
     * The main processing function. Takes new sensory and cognitive data,
     * updates the internal state, and returns a full analysis.
     * This function is designed to be the primary entry point for each processing cycle.
     *
     * @param {object} input - The data for the current processing cycle.
     * @param {object} input.sensoryInput - Data from external sensors.
     * @param {number} input.sensoryInput.intensity - Overall sensory signal strength (0-1).
     * @param {number} input.sensoryInput.novelty - Degree of new/unexpected information (0-1).
     * @param {number} input.sensoryInput.distractionLevel - Amount of irrelevant sensory noise (0-1).
     * @param {object} input.taskContext - Information about the current primary task.
     * @param {number} input.taskContext.complexity - The difficulty of the task (0-1).
     * @param {number} input.taskContext.urgency - The time-pressure of the task (0-1).
     * @param {number} input.taskContext.clarity - How well-defined the task goals are (0-1).
     * @param {object} [input.environment] - Optional data about the surrounding environment.
     * @param {number} [input.environment.stability] - Predictability of the environment (0-1).
     * @returns {object} A comprehensive analysis of the current conscious moment.
     *
     * @example
     * const processor = new ConsciousnessProcessor();
     * const cycleInput = {
     *   sensoryInput: { intensity: 0.8, novelty: 0.9, distractionLevel: 0.2 },
     *   taskContext: { complexity: 0.9, urgency: 0.8, clarity: 1.0 }
     * };
     * const analysis = processor.process(cycleInput);
     * console.log(analysis.consciousnessState.description); // e.g., "FOCUSED"
     * console.log(analysis.awareness.situational); // e.g., 0.86
     */
    process(input) {
        __classPrivateFieldGet(this, _ConsciousnessProcessor_instances, "m", _ConsciousnessProcessor_validateInput).call(this, input);
        // --- State Integration ---
        // Update core internal state based on new inputs
        __classPrivateFieldGet(this, _ConsciousnessProcessor_currentState, "f").cognitiveLoad = (__classPrivateFieldGet(this, _ConsciousnessProcessor_currentState, "f").cognitiveLoad + input.taskContext.complexity) / 2;
        __classPrivateFieldGet(this, _ConsciousnessProcessor_currentState, "f").emotionalArousal = (__classPrivateFieldGet(this, _ConsciousnessProcessor_currentState, "f").emotionalArousal + input.sensoryInput.intensity) / 2;
        // Emotional valence shifts based on novelty and task clarity
        const valenceShift = (input.sensoryInput.novelty - 0.5) * 0.1 + (input.taskContext.clarity - 0.5) * 0.1;
        __classPrivateFieldGet(this, _ConsciousnessProcessor_currentState, "f").emotionalValence += valenceShift;
        // Clamp values to their valid ranges
        __classPrivateFieldGet(this, _ConsciousnessProcessor_currentState, "f").cognitiveLoad = Math.max(0, Math.min(1, __classPrivateFieldGet(this, _ConsciousnessProcessor_currentState, "f").cognitiveLoad));
        __classPrivateFieldGet(this, _ConsciousnessProcessor_currentState, "f").emotionalArousal = Math.max(0, Math.min(1, __classPrivateFieldGet(this, _ConsciousnessProcessor_currentState, "f").emotionalArousal));
        __classPrivateFieldGet(this, _ConsciousnessProcessor_currentState, "f").emotionalValence = Math.max(-1, Math.min(1, __classPrivateFieldGet(this, _ConsciousnessProcessor_currentState, "f").emotionalValence));
        __classPrivateFieldGet(this, _ConsciousnessProcessor_currentState, "f").lastUpdate = new Date().toISOString();
        // --- Analysis ---
        const analysis = {
            timestamp: __classPrivateFieldGet(this, _ConsciousnessProcessor_currentState, "f").lastUpdate,
            consciousnessState: __classPrivateFieldGet(this, _ConsciousnessProcessor_instances, "m", _ConsciousnessProcessor_calculateConsciousnessState).call(this, input),
            awareness: __classPrivateFieldGet(this, _ConsciousnessProcessor_instances, "m", _ConsciousnessProcessor_calculateAwarenessMetrics).call(this, input),
            emotionalProfile: __classPrivateFieldGet(this, _ConsciousnessProcessor_instances, "m", _ConsciousnessProcessor_calculateEmotionalProfile).call(this),
            internalState: { ...__classPrivateFieldGet(this, _ConsciousnessProcessor_currentState, "f") }, // Return a copy
        };
        // --- Post-processing ---
        // Add this entire processed moment to the qualia buffer
        __classPrivateFieldGet(this, _ConsciousnessProcessor_instances, "m", _ConsciousnessProcessor_updateQualiaBuffer).call(this, {
            input,
            analysis
        });
        return analysis;
    }
    /**
     * Provides a metaphorical "regulation path" to shift the current emotional state
     * towards a desired target state. This is a high-level cognitive suggestion.
     *
     * @param {Symbol} targetEmotion - The desired PrimaryEmotion to move towards.
     * @returns {{strategy: string, actions: string[]}} A suggested strategy and actionable steps.
     * @throws {ConsciousnessError} If targetEmotion is not a valid PrimaryEmotion.
     *
     * @example
     * // If current state is ANGER
     * const suggestion = processor.suggestRegulationPath(PrimaryEmotion.JOY);
     * console.log(suggestion.strategy); // e.g., "Cognitive Reframing and Arousal Reduction"
     */
    suggestRegulationPath(targetEmotion) {
        if (typeof targetEmotion !== 'symbol' || !Object.values(PrimaryEmotion).includes(targetEmotion)) {
            throw new ConsciousnessError('Invalid target emotion provided. Must be a symbol from PrimaryEmotion.');
        }
        const currentProfile = __classPrivateFieldGet(this, _ConsciousnessProcessor_instances, "m", _ConsciousnessProcessor_calculateEmotionalProfile).call(this);
        const currentEmotion = currentProfile.primary;
        if (currentEmotion === targetEmotion) {
            return {
                strategy: "Emotional Homeostasis",
                actions: ["Maintain current cognitive-affective loop.", "Continue monitoring for perturbations."]
            };
        }
        // Example logic for regulation from FEAR to TRUST
        if (currentEmotion === PrimaryEmotion.FEAR && targetEmotion === PrimaryEmotion.TRUST) {
            return {
                strategy: "Information Seeking and Threat Re-appraisal",
                actions: [
                    "Decrease sensory input intensity to lower arousal.",
                    "Increase focus on task clarity to build predictability.",
                    "Access qualia buffer for past instances of successful outcomes in similar contexts.",
                    "Shift cognitive load towards analytical processing, away from limbic reactivity."
                ]
            };
        }
        // Generic fallback suggestion
        return {
            strategy: "General Cognitive-Affective Realignment",
            actions: [
                `Modulate sensory input to shift arousal towards target (${targetEmotion.description}).`,
                `Adjust task context focus to alter emotional valence.`,
                `Initiate a REFLECTIVE state to process and contextualize the current emotional state.`
            ]
        };
    }
    /**
     * Returns a snapshot of the processor's current internal state.
     * @returns {object} A copy of the current internal state.
     */
    getInternalState() {
        return { ...__classPrivateFieldGet(this, _ConsciousnessProcessor_currentState, "f") };
    }
    /**
     * Returns the contents of the qualia buffer.
     * @returns {object[]} An array of recent processed moments.
     */
    getQualiaBuffer() {
        return [...__classPrivateFieldGet(this, _ConsciousnessProcessor_qualiaBuffer, "f")];
    }
}
_ConsciousnessProcessor_currentState = new WeakMap(), _ConsciousnessProcessor_qualiaBuffer = new WeakMap(), _ConsciousnessProcessor_config = new WeakMap(), _ConsciousnessProcessor_instances = new WeakSet(), _ConsciousnessProcessor_validateInput = function _ConsciousnessProcessor_validateInput(input) {
    if (!input || typeof input !== 'object') {
        throw new ConsciousnessError('Input must be a non-null object.');
    }
    const requiredFields = {
        sensoryInput: 'object',
        taskContext: 'object',
    };
    for (const field in requiredFields) {
        if (!(field in input) || typeof input[field] !== requiredFields[field]) {
            throw new ConsciousnessError(`Input missing or has invalid type for required field: '${field}'.`);
        }
    }
}, _ConsciousnessProcessor_updateQualiaBuffer = function _ConsciousnessProcessor_updateQualiaBuffer(event) {
    __classPrivateFieldGet(this, _ConsciousnessProcessor_qualiaBuffer, "f").unshift(event); // Add to the front
    if (__classPrivateFieldGet(this, _ConsciousnessProcessor_qualiaBuffer, "f").length > __classPrivateFieldGet(this, _ConsciousnessProcessor_config, "f").qualiaBufferSize) {
        __classPrivateFieldGet(this, _ConsciousnessProcessor_qualiaBuffer, "f").pop(); // Remove the oldest event
    }
}, _ConsciousnessProcessor_calculateConsciousnessState = function _ConsciousnessProcessor_calculateConsciousnessState(processedInput) {
    const scores = {
        [ConsciousnessState.FOCUSED]: 0,
        [ConsciousnessState.DIFFUSE]: 0,
        [ConsciousnessState.REFLECTIVE]: 0,
        [ConsciousnessState.QUIESCENT]: 0,
    };
    // Score FOCUSED state
    scores[ConsciousnessState.FOCUSED] += (processedInput.taskContext.complexity ?? 0) * 2;
    scores[ConsciousnessState.FOCUSED] += (processedInput.taskContext.urgency ?? 0);
    scores[ConsciousnessState.FOCUSED] -= (processedInput.sensoryInput.distractionLevel ?? 0);
    // Score DIFFUSE state
    scores[ConsciousnessState.DIFFUSE] += (1 - (processedInput.taskContext.complexity ?? 1));
    scores[ConsciousnessState.DIFFUSE] += (processedInput.sensoryInput.novelty ?? 0);
    scores[ConsciousnessState.DIFFUSE] += __classPrivateFieldGet(this, _ConsciousnessProcessor_currentState, "f").emotionalArousal > 0.5 ? 0.5 : 0;
    // Score REFLECTIVE state
    scores[ConsciousnessState.REFLECTIVE] += __classPrivateFieldGet(this, _ConsciousnessProcessor_qualiaBuffer, "f").length / __classPrivateFieldGet(this, _ConsciousnessProcessor_config, "f").qualiaBufferSize;
    scores[ConsciousnessState.REFLECTIVE] -= (processedInput.sensoryInput.intensity ?? 0);
    scores[ConsciousnessState.REFLECTIVE] -= (processedInput.taskContext.urgency ?? 0);
    // Score QUIESCENT state
    const energy = __classPrivateFieldGet(this, _ConsciousnessProcessor_currentState, "f").systemHealth * (1 - __classPrivateFieldGet(this, _ConsciousnessProcessor_currentState, "f").cognitiveLoad);
    scores[ConsciousnessState.QUIESCENT] += (1 - energy);
    scores[ConsciousnessState.QUIESCENT] -= __classPrivateFieldGet(this, _ConsciousnessProcessor_currentState, "f").emotionalArousal;
    // Determine the highest scoring state
    let maxScore = -Infinity;
    let dominantState = ConsciousnessState.QUIESCENT;
    for (const state in scores) {
        if (scores[state] > maxScore) {
            maxScore = scores[state];
            dominantState = state;
        }
    }
    return Symbol.for(dominantState.description);
}, _ConsciousnessProcessor_calculateAwarenessMetrics = function _ConsciousnessProcessor_calculateAwarenessMetrics(processedInput) {
    // Situational Awareness: Understanding of the external environment and its implications.
    const situational = ((processedInput.environment?.stability ?? 0.5) +
        (1 - (processedInput.sensoryInput.distractionLevel ?? 0.5)) +
        (processedInput.taskContext.clarity ?? 0.5)) / 3;
    // Self-Awareness: Understanding of the internal state, biases, and cognitive processes.
    const self = ((1 - Math.abs(__classPrivateFieldGet(this, _ConsciousnessProcessor_currentState, "f").emotionalValence)) * 0.5 + // Emotional neutrality helps clarity
        (1 - __classPrivateFieldGet(this, _ConsciousnessProcessor_currentState, "f").cognitiveLoad) * 0.5);
    // Somatic Awareness: "Embodied" awareness of the system's own health and operational status.
    const somatic = __classPrivateFieldGet(this, _ConsciousnessProcessor_currentState, "f").systemHealth;
    // Cognitive Resonance: An innovative metric for how well the internal state aligns with external demands.
    const resonance = 1 - Math.abs((__classPrivateFieldGet(this, _ConsciousnessProcessor_currentState, "f").cognitiveLoad) -
        ((processedInput.taskContext.complexity ?? 0.5) * (processedInput.taskContext.urgency ?? 0.5)));
    return {
        situational: Math.max(0, Math.min(1, situational)),
        self: Math.max(0, Math.min(1, self)),
        somatic: Math.max(0, Math.min(1, somatic)),
        cognitiveResonance: Math.max(0, Math.min(1, resonance)),
    };
}, _ConsciousnessProcessor_calculateEmotionalProfile = function _ConsciousnessProcessor_calculateEmotionalProfile() {
    const { emotionalValence: v, emotionalArousal: a } = __classPrivateFieldGet(this, _ConsciousnessProcessor_currentState, "f");
    let primary = PrimaryEmotion.JOY; // Default
    // Simple 2D mapping from Valence-Arousal space to Primary Emotions
    if (a < 0.2) {
        primary = v > 0 ? PrimaryEmotion.TRUST : PrimaryEmotion.SADNESS; // Low arousal states
    }
    else if (v >= 0.5) {
        primary = a > 0.6 ? PrimaryEmotion.JOY : PrimaryEmotion.ANTICIPATION;
    }
    else if (v <= -0.5) {
        primary = a > 0.7 ? PrimaryEmotion.ANGER : (a > 0.5 ? PrimaryEmotion.FEAR : PrimaryEmotion.DISGUST);
    }
    else { // Neutral valence, high arousal
        primary = PrimaryEmotion.SURPRISE;
    }
    // Check for complex emotions (dyads) using the qualia buffer
    let complexEmotion = null;
    if (__classPrivateFieldGet(this, _ConsciousnessProcessor_qualiaBuffer, "f").length > 1) {
        const lastEmotion = __classPrivateFieldGet(this, _ConsciousnessProcessor_qualiaBuffer, "f")[0].analysis.emotionalProfile.primary;
        const key1 = primary.toString() + lastEmotion.toString();
        const key2 = lastEmotion.toString() + primary.toString();
        complexEmotion = EMOTIONAL_DYADS[key1] || EMOTIONAL_DYADS[key2] || null;
    }
    return {
        primary: primary,
        intensity: a,
        valence: v,
        complex: complexEmotion,
        stability: 1 - Math.abs(v - (__classPrivateFieldGet(this, _ConsciousnessProcessor_qualiaBuffer, "f")[0]?.analysis.emotionalProfile.valence ?? v)),
    };
};
`` `
module.exports = for;
;
