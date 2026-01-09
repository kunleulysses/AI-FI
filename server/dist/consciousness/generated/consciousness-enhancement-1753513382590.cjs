"use strict";
/**
 * @module ConsciousnessEnhancer
 * @version 2.0.0
 * @author AGI-Labs
 * @description A sophisticated JavaScript module for simulating and enhancing core consciousness processing.
 * This module provides a framework for advanced state calculations, nuanced awareness metrics,
 * and deep emotional intelligence processing based on a unified cognitive model.
 * It is designed for use in advanced AI, simulations, and theoretical cognitive architecture research.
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
var _ConsciousnessProcessor_instances, _ConsciousnessProcessor_currentState, _ConsciousnessProcessor_emotionalState, _ConsciousnessProcessor_awarenessMetrics, _ConsciousnessProcessor_qualiaVector, _ConsciousnessProcessor_resetState, _ConsciousnessProcessor_validateInput, _ConsciousnessProcessor_updateAwarenessMetrics, _ConsciousnessProcessor_updateEmotionalState, _ConsciousnessProcessor_mapVADToEmotionalSpectrum, _ConsciousnessProcessor_updateQualiaVector;
Object.defineProperty(exports, "__esModule", { value: true });
// --- Custom Error Type for the Module ---
/**
 * Custom error class for consciousness processing failures.
 * @extends Error
 */
class ConsciousnessProcessingError extends Error {
    /**
     * @param {string} message - The error message.
     * @param {object} [details] - Additional details about the error context.
     */
    constructor(message, details = {}) {
        super(message);
        this.name = 'ConsciousnessProcessingError';
        this.details = details;
        this.timestamp = new Date().toISOString();
    }
}
// --- Type Definitions for Data Structures ---
/**
 * Represents sensory data from various modalities.
 * @typedef {object} SensoryInput
 * @property {number} visualClarity - Clarity of visual information (0-1).
 * @property {number} auditoryFidelity - Fidelity of auditory streams (0-1).
 * @property {number} somaticIntensity - Intensity of bodily sensations (0-1).
 * @property {number} complexity - Overall complexity of the sensory field (0-1).
 */
/**
 * Represents the internal cognitive state.
 * @typedef {object} CognitiveState
 * @property {number} focus - Current level of attentional focus (0-1).
 * @property {number} memoryLoad - Working memory utilization (0-1).
 * @property {number} predictiveAccuracy - Success rate of internal world-model predictions (0-1).
 */
/**
 * Represents the current emotional state using the Valence-Arousal-Dominance model.
 * @typedef {object} VADState
 * @property {number} valence - The pleasure/displeasure dimension (-1 to 1).
 * @property {number} arousal - The excitement/calmness dimension (-1 to 1).
 * @property {number} dominance - The control/controlled dimension (-1 to 1).
 */
/**
 * The primary input for each processing tick.
 * @typedef {object} ProcessingInput
 * @property {SensoryInput} sensory - The sensory data for the current moment.
 * @property {CognitiveState} cognitive - The cognitive state data for the current moment.
 */
/**
 * A multi-dimensional vector representing the quality and nature of the conscious state.
 * @typedef {object} QualiaVector
 * @property {number} clarity - The lucidity and vividness of conscious experience (0-1).
 * @property {number} integration - The degree of binding between different conscious contents (0-1).
 * @property {number} phenomenalDepth - The richness and complexity of the experience (0-1).
 * @property {number} temporalFlow - The perceived smoothness and consistency of time (0-1).
 */
// --- Core Consciousness Processor Class ---
/**
 * A class to process and model consciousness states.
 * It integrates sensory and cognitive data to produce high-level metrics
 * on awareness, emotional state, and the nature of subjective experience.
 */
class ConsciousnessProcessor {
    /**
     * Initializes the ConsciousnessProcessor with a baseline state.
     * @param {ProcessingInput} [initialInput] - Optional initial data to bootstrap the state.
     */
    constructor(initialInput = null) {
        _ConsciousnessProcessor_instances.add(this);
        _ConsciousnessProcessor_currentState.set(this, void 0);
        _ConsciousnessProcessor_emotionalState.set(this, void 0);
        _ConsciousnessProcessor_awarenessMetrics.set(this, void 0);
        _ConsciousnessProcessor_qualiaVector.set(this, void 0);
        __classPrivateFieldGet(this, _ConsciousnessProcessor_instances, "m", _ConsciousnessProcessor_resetState).call(this);
        if (initialInput) {
            this.process(initialInput);
        }
    }
    /**
     * Processes a new tick of sensory and cognitive data to update all internal models.
     * This is the main entry point for updating the consciousness state.
     * @param {ProcessingInput} input - The data for the current processing cycle.
     * @returns {this} The instance for chaining.
     */
    process(input) {
        try {
            __classPrivateFieldGet(this, _ConsciousnessProcessor_instances, "m", _ConsciousnessProcessor_validateInput).call(this, input);
            __classPrivateFieldSet(this, _ConsciousnessProcessor_currentState, input, "f");
            // Sequentially update all sub-systems
            __classPrivateFieldGet(this, _ConsciousnessProcessor_instances, "m", _ConsciousnessProcessor_updateAwarenessMetrics).call(this);
            __classPrivateFieldGet(this, _ConsciousnessProcessor_instances, "m", _ConsciousnessProcessor_updateEmotionalState).call(this);
            __classPrivateFieldGet(this, _ConsciousnessProcessor_instances, "m", _ConsciousnessProcessor_updateQualiaVector).call(this); // This should come last as it depends on others
            return this;
        }
        catch (error) {
            if (error instanceof ConsciousnessProcessingError) {
                // Re-throw module-specific errors
                throw error;
            }
            // Wrap unexpected errors for consistent error handling
            throw new ConsciousnessProcessingError('An unexpected error occurred during processing.', { originalError: error });
        }
    }
    /**
     * Simulates an empathetic response to another entity's emotional state.
     * @param {VADState} otherEntityVAD - The VAD state of the other entity.
     * @returns {{resonance: number, shift: VADState}} An object containing the empathy resonance score
     * and the potential shift in this processor's own emotional state.
     */
    simulateEmpathy(otherEntityVAD) {
        if (!__classPrivateFieldGet(this, _ConsciousnessProcessor_currentState, "f")) {
            throw new ConsciousnessProcessingError('Cannot simulate empathy without a processed state. Call process() first.');
        }
        if (!otherEntityVAD || typeof otherEntityVAD.valence !== 'number' || typeof otherEntityVAD.arousal !== 'number' || typeof otherEntityVAD.dominance !== 'number') {
            throw new ConsciousnessProcessingError('Invalid VAD state provided for other entity.');
        }
        const ownVAD = __classPrivateFieldGet(this, _ConsciousnessProcessor_emotionalState, "f").vad;
        const { metacognitive } = __classPrivateFieldGet(this, _ConsciousnessProcessor_awarenessMetrics, "f");
        // Empathy Resonance: A measure of how strongly the other's emotion is felt.
        // Higher with high metacognitive awareness (to understand) and similar valence.
        const valenceDifference = Math.abs(ownVAD.valence - otherEntityVAD.valence);
        const resonance = metacognitive * (1 - valenceDifference) * 0.7 + 0.3; // Base resonance of 0.3
        // Calculate the potential emotional shift due to empathy
        const shiftFactor = resonance * 0.2; // How much our state shifts towards the other
        const shift = {
            valence: ownVAD.valence + (otherEntityVAD.valence - ownVAD.valence) * shiftFactor,
            arousal: ownVAD.arousal + (otherEntityVAD.arousal - ownVAD.arousal) * shiftFactor,
            dominance: ownVAD.dominance + (otherEntityVAD.dominance - ownVAD.dominance) * shiftFactor,
        };
        return {
            resonance: Math.max(0, Math.min(1, resonance)),
            shift: shift,
        };
    }
    /**
     * Returns a comprehensive report of the current consciousness state.
     * @returns {{qualiaVector: QualiaVector, awareness: object, emotional: object, timestamp: string}|null}
     * A full snapshot of the processed state, or null if not yet processed.
     */
    getFullReport() {
        if (!__classPrivateFieldGet(this, _ConsciousnessProcessor_currentState, "f")) {
            return null;
        }
        return {
            qualiaVector: this.getQualiaVector(),
            awareness: this.getAwarenessMetrics(),
            emotional: this.getEmotionalAnalysis(),
            timestamp: new Date().toISOString(),
        };
    }
    /**
     * Gets the current Qualia Vector.
     * @returns {QualiaVector} The calculated Qualia Vector.
     */
    getQualiaVector() {
        return { ...__classPrivateFieldGet(this, _ConsciousnessProcessor_qualiaVector, "f") };
    }
    /**
     * Gets the current awareness metrics.
     * @returns {{situational: number, interoceptive: number, metacognitive: number}} The awareness scores.
     */
    getAwarenessMetrics() {
        return { ...__classPrivateFieldGet(this, _ConsciousnessProcessor_awarenessMetrics, "f") };
    }
    /**
     * Gets the detailed emotional analysis.
     * @returns {{vad: VADState, primaryEmotion: string, emotionalSpectrum: object, regulationCapacity: number}}
     * The comprehensive emotional state.
     */
    getEmotionalAnalysis() {
        return { ...__classPrivateFieldGet(this, _ConsciousnessProcessor_emotionalState, "f") };
    }
}
_ConsciousnessProcessor_currentState = new WeakMap(), _ConsciousnessProcessor_emotionalState = new WeakMap(), _ConsciousnessProcessor_awarenessMetrics = new WeakMap(), _ConsciousnessProcessor_qualiaVector = new WeakMap(), _ConsciousnessProcessor_instances = new WeakSet(), _ConsciousnessProcessor_resetState = function _ConsciousnessProcessor_resetState() {
    __classPrivateFieldSet(this, _ConsciousnessProcessor_currentState, null, "f");
    __classPrivateFieldSet(this, _ConsciousnessProcessor_emotionalState, {
        vad: { valence: 0, arousal: 0, dominance: 0 },
        primaryEmotion: 'Neutral',
        emotionalSpectrum: {},
        regulationCapacity: 0.5,
    }, "f");
    __classPrivateFieldSet(this, _ConsciousnessProcessor_awarenessMetrics, {
        situational: 0,
        interoceptive: 0,
        metacognitive: 0,
    }, "f");
    __classPrivateFieldSet(this, _ConsciousnessProcessor_qualiaVector, {
        clarity: 0,
        integration: 0,
        phenomenalDepth: 0,
        temporalFlow: 0,
    }, "f");
}, _ConsciousnessProcessor_validateInput = function _ConsciousnessProcessor_validateInput(input) {
    if (!input || typeof input !== 'object') {
        throw new ConsciousnessProcessingError('Input must be a non-null object.');
    }
    const requiredKeys = {
        sensory: ['visualClarity', 'auditoryFidelity', 'somaticIntensity', 'complexity'],
        cognitive: ['focus', 'memoryLoad', 'predictiveAccuracy'],
    };
    for (const key in requiredKeys) {
        if (!input[key] || typeof input[key] !== 'object') {
            throw new ConsciousnessProcessingError(`Missing or invalid key: '${key}'.`);
        }
        for (const subKey of requiredKeys[key]) {
            const value = input[key][subKey];
            if (typeof value !== 'number' || value < 0 || value > 1) {
                throw new ConsciousnessProcessingError(`Invalid value for ${key}.${subKey}. Must be a number between 0 and 1.`, { value });
            }
        }
    }
}, _ConsciousnessProcessor_updateAwarenessMetrics = function _ConsciousnessProcessor_updateAwarenessMetrics() {
    const { sensory, cognitive } = __classPrivateFieldGet(this, _ConsciousnessProcessor_currentState, "f");
    // Situational Awareness: Perception of the external environment.
    // High sensory clarity and low memory load allow for better environmental processing.
    const situational = (sensory.visualClarity + sensory.auditoryFidelity + cognitive.predictiveAccuracy) / 3 * (1 - cognitive.memoryLoad * 0.5);
    // Interoceptive Awareness: Perception of internal bodily states.
    // High somatic intensity and focus contribute to body awareness.
    const interoceptive = sensory.somaticIntensity * cognitive.focus;
    // Metacognitive Awareness: Awareness of one's own thought processes.
    // High focus and predictive accuracy suggest stable, self-aware cognition.
    const metacognitive = cognitive.focus * cognitive.predictiveAccuracy;
    __classPrivateFieldSet(this, _ConsciousnessProcessor_awarenessMetrics, {
        situational: Math.max(0, Math.min(1, situational)),
        interoceptive: Math.max(0, Math.min(1, interoceptive)),
        metacognitive: Math.max(0, Math.min(1, metacognitive)),
    }, "f");
}, _ConsciousnessProcessor_updateEmotionalState = function _ConsciousnessProcessor_updateEmotionalState() {
    const { sensory, cognitive } = __classPrivateFieldGet(this, _ConsciousnessProcessor_currentState, "f");
    const { interoceptive, situational } = __classPrivateFieldGet(this, _ConsciousnessProcessor_awarenessMetrics, "f");
    // Valence: Influenced by prediction success and somatic feeling.
    const valence = (cognitive.predictiveAccuracy * 2 - 1) * 0.6 + (interoceptive * 2 - 1) * 0.4;
    // Arousal: Driven by sensory complexity and intensity.
    const arousal = (sensory.complexity + sensory.somaticIntensity) / 2 * 2 - 1;
    // Dominance: Reflects control over the situation. High focus and situational awareness.
    const dominance = (cognitive.focus + situational) / 2 * 2 - 1;
    const vad = {
        valence: Math.max(-1, Math.min(1, valence)),
        arousal: Math.max(-1, Math.min(1, arousal)),
        dominance: Math.max(-1, Math.min(1, dominance)),
    };
    const { primary, spectrum } = __classPrivateFieldGet(this, _ConsciousnessProcessor_instances, "m", _ConsciousnessProcessor_mapVADToEmotionalSpectrum).call(this, vad);
    // Emotional Regulation Capacity: Ability to manage emotional state.
    // Higher with metacognitive awareness, lower with high arousal.
    const regulationCapacity = __classPrivateFieldGet(this, _ConsciousnessProcessor_awarenessMetrics, "f").metacognitive * (1 - Math.abs(vad.arousal));
    __classPrivateFieldSet(this, _ConsciousnessProcessor_emotionalState, {
        vad,
        primaryEmotion: primary,
        emotionalSpectrum: spectrum,
        regulationCapacity: Math.max(0, Math.min(1, regulationCapacity)),
    }, "f");
}, _ConsciousnessProcessor_mapVADToEmotionalSpectrum = function _ConsciousnessProcessor_mapVADToEmotionalSpectrum(vad) {
    const emotions = {
        // Emotion: [Valence, Arousal, Dominance]
        Joy: [0.8, 0.6, 0.5],
        Trust: [0.6, 0.2, 0.3],
        Fear: [-0.6, 0.8, -0.7],
        Surprise: [0.2, 0.9, -0.2],
        Sadness: [-0.7, -0.5, -0.6],
        Disgust: [-0.8, 0.3, 0.2],
        Anger: [-0.5, 0.7, 0.6],
        Anticipation: [0.4, 0.5, 0.1],
        Serenity: [0.7, -0.6, 0.2],
        Interest: [0.5, 0.4, -0.1],
    };
    let minDistance = Infinity;
    let primaryEmotion = 'Neutral';
    const spectrum = {};
    for (const name in emotions) {
        const [v, a, d] = emotions[name];
        // Weighted Euclidean distance
        const distance = Math.sqrt(Math.pow(vad.valence - v, 2) * 1.5 + // Valence is most important
            Math.pow(vad.arousal - a, 2) +
            Math.pow(vad.dominance - d, 2));
        // Calculate confidence/intensity for the spectrum
        const confidence = Math.max(0, 1 - distance / 2); // Normalize distance to a 0-1 confidence score
        if (confidence > 0.1) { // Threshold for including in spectrum
            spectrum[name] = parseFloat(confidence.toFixed(3));
        }
        if (distance < minDistance) {
            minDistance = distance;
            primaryEmotion = name;
        }
    }
    // If no emotion is close enough, remain Neutral
    if (minDistance > 0.8) {
        primaryEmotion = 'Neutral';
    }
    return { primary: primaryEmotion, spectrum };
}, _ConsciousnessProcessor_updateQualiaVector = function _ConsciousnessProcessor_updateQualiaVector() {
    const { cognitive } = __classPrivateFieldGet(this, _ConsciousnessProcessor_currentState, "f");
    const { situational, interoceptive, metacognitive } = __classPrivateFieldGet(this, _ConsciousnessProcessor_awarenessMetrics, "f");
    const { valence } = __classPrivateFieldGet(this, _ConsciousnessProcessor_emotionalState, "f").vad;
    // Clarity: High focus and positive valence lead to a clear, lucid state.
    const clarity = cognitive.focus * (1 + valence) / 2;
    // Integration: How well different senses and thoughts are bound together.
    // Enhanced by situational awareness and predictive accuracy.
    const integration = (situational + cognitive.predictiveAccuracy) / 2 * metacognitive;
    // Phenomenal Depth: The richness of the experience.
    // A function of all awareness types and sensory complexity.
    const totalAwareness = (situational + interoceptive + metacognitive) / 3;
    const phenomenalDepth = Math.tanh(totalAwareness * 2 + __classPrivateFieldGet(this, _ConsciousnessProcessor_currentState, "f").sensory.complexity);
    // Temporal Flow: The subjective experience of time.
    // Disrupted by high memory load or very low/high arousal.
    const arousalFactor = 1 - Math.abs(__classPrivateFieldGet(this, _ConsciousnessProcessor_emotionalState, "f").vad.arousal); // Peak flow at neutral arousal
    const temporalFlow = cognitive.predictiveAccuracy * (1 - cognitive.memoryLoad * 0.5) * arousalFactor;
    __classPrivateFieldSet(this, _ConsciousnessProcessor_qualiaVector, {
        clarity: Math.max(0, Math.min(1, clarity)),
        integration: Math.max(0, Math.min(1, integration)),
        phenomenalDepth: Math.max(0, Math.min(1, phenomenalDepth)),
        temporalFlow: Math.max(0, Math.min(1, temporalFlow)),
    }, "f");
};
`` `
module.exports = for;
;
