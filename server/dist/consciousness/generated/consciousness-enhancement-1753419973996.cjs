"use strict";
/**
 * @module ConsciousnessEnhancer
 * @description A sophisticated JavaScript module designed to model and enhance
 * consciousness processing through computational metaphors. This module provides
 * a framework for quantifying abstract concepts like awareness, emotional
 * intelligence, and state of consciousness based on simulated input data.
 *
 * It is intended for use in simulations, AI character development, digital art,
 * or philosophical explorations of consciousness.
 *
 * @version 1.0.0
 * @author A.I. Conceptualist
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
var _ConsciousnessProcessor_instances, _ConsciousnessProcessor_currentState, _ConsciousnessProcessor_config, _ConsciousnessProcessor_history, _ConsciousnessProcessor_validateStateInput, _ConsciousnessProcessor_mapEmotion;
Object.defineProperty(exports, "__esModule", { value: true });
/**
 * @typedef {Object} CognitiveInput
 * @property {number} load - The current cognitive load (0.0 to 1.0). High load can impair other functions.
 * @property {number} focus - The level of directed attention (0.0 to 1.0). Low focus indicates mind-wandering.
 */
/**
 * @typedef {Object} SensoryInput
 * @property {number} external - The amount of attention directed to external stimuli (0.0 to 1.0).
 * @property {number} internal - The amount of attention directed to internal states (interoception) (0.0 to 1.0).
 */
/**
 * @typedef {Object} EmotionalInput
 * @property {number} valence - The pleasantness of an emotional state (-1.0 for negative, 1.0 for positive).
 * @property {number} arousal - The intensity or energy level of an emotional state (-1.0 for low, 1.0 for high).
 */
/**
 * @typedef {Object} SocialInput
 * @property {number} connectivity - The degree of connection with other entities (0.0 to 1.0).
 * @property {number} resonance - The alignment of one's emotional state with the social context (-1.0 to 1.0).
 */
/**
 * @typedef {Object} ConsciousnessStateInput
 * @property {CognitiveInput} cognitive - Data related to cognitive processing.
 * @property {SensoryInput} sensory - Data related to sensory attention.
 * @property {EmotionalInput} emotional - Data related to emotional state.
 * @property {SocialInput} social - Data related to social context.
 */
/**
 * Custom Error class for consciousness processing failures.
 */
class ConsciousnessError extends Error {
    constructor(message) {
        super(message);
        this.name = 'ConsciousnessError';
    }
}
/**
 * Defines the configuration for the consciousness model, allowing for tuning of weights.
 * @typedef {Object} ConsciousnessConfig
 * @property {Object} weights - Weights for calculating various metrics.
 * @property {number} weights.clarity - Weight for focus in clarity calculation.
 * @property {number} weights.coherence - Weight for internal/external sensory balance.
 * @property {number} weights.selfAwareness - Weight for internal focus in self-awareness.
 * @property {number} weights.environmentalAwareness - Weight for external focus in env-awareness.
 * @property {number} regulationBaseline - The target valence for emotional regulation (e.g., 0.0 for neutral).
 */
const DEFAULT_CONFIG = {
    weights: {
        clarity: 0.7,
        coherence: 0.3,
        selfAwareness: 0.6,
        environmentalAwareness: 0.6,
    },
    regulationBaseline: 0.0,
};
class ConsciousnessProcessor {
    /**
     * Initializes the ConsciousnessProcessor with an initial state.
     * @param {ConsciousnessStateInput} initialState - The initial raw data for the consciousness model.
     * @param {Partial<ConsciousnessConfig>} config - Optional configuration to tune the model.
     */
    constructor(initialState, config = {}) {
        _ConsciousnessProcessor_instances.add(this);
        _ConsciousnessProcessor_currentState.set(this, void 0);
        _ConsciousnessProcessor_config.set(this, void 0);
        _ConsciousnessProcessor_history.set(this, []);
        __classPrivateFieldGet(this, _ConsciousnessProcessor_instances, "m", _ConsciousnessProcessor_validateStateInput).call(this, initialState);
        __classPrivateFieldSet(this, _ConsciousnessProcessor_currentState, JSON.parse(JSON.stringify(initialState)), "f"); // Deep copy
        __classPrivateFieldSet(this, _ConsciousnessProcessor_config, { ...DEFAULT_CONFIG, ...config }, "f");
        __classPrivateFieldGet(this, _ConsciousnessProcessor_history, "f").push(__classPrivateFieldGet(this, _ConsciousnessProcessor_currentState, "f"));
    }
    /**
     * Updates the current state of the consciousness model.
     * @param {Partial<ConsciousnessStateInput>} newState - An object containing the new state values to update.
     */
    updateState(newState) {
        // Deep merge the new state into the current state
        const updated = JSON.parse(JSON.stringify(__classPrivateFieldGet(this, _ConsciousnessProcessor_currentState, "f")));
        for (const key in newState) {
            if (updated[key]) {
                Object.assign(updated[key], newState[key]);
            }
        }
        __classPrivateFieldGet(this, _ConsciousnessProcessor_instances, "m", _ConsciousnessProcessor_validateStateInput).call(this, updated);
        __classPrivateFieldSet(this, _ConsciousnessProcessor_currentState, updated, "f");
        __classPrivateFieldGet(this, _ConsciousnessProcessor_history, "f").push(__classPrivateFieldGet(this, _ConsciousnessProcessor_currentState, "f"));
        if (__classPrivateFieldGet(this, _ConsciousnessProcessor_history, "f").length > 20) { // Keep history bounded
            __classPrivateFieldGet(this, _ConsciousnessProcessor_history, "f").shift();
        }
    }
    /**
     * Calculates the primary state of consciousness based on current inputs.
     * This provides a high-level, qualitative description of the mental state.
     * @returns {{state: string, clarity: number, coherence: number}} An object describing the consciousness state.
     */
    getConsciousnessState() {
        const { cognitive, sensory } = __classPrivateFieldGet(this, _ConsciousnessProcessor_currentState, "f");
        // Clarity: The sharpness and stability of conscious experience.
        // Reduced by cognitive load, enhanced by focus.
        const clarity = (cognitive.focus * __classPrivateFieldGet(this, _ConsciousnessProcessor_config, "f").weights.clarity) - (cognitive.load * (1 - __classPrivateFieldGet(this, _ConsciousnessProcessor_config, "f").weights.clarity));
        // Coherence: The seamless integration of internal and external experience.
        // Peaks when sensory attention is balanced; dissonant at extremes.
        const coherence = 1 - Math.abs(sensory.external - sensory.internal);
        let state = 'Balanced';
        if (cognitive.load > 0.8 && cognitive.focus > 0.8) {
            state = 'Flow';
        }
        else if (cognitive.load > 0.7) {
            state = 'Overload';
        }
        else if (cognitive.focus < 0.3 && sensory.internal > 0.6) {
            state = 'Mind-Wandering';
        }
        else if (sensory.external > 0.8 && cognitive.load < 0.4) {
            state = 'Hyper-Vigilant';
        }
        else if (sensory.internal > 0.8 && cognitive.focus > 0.7 && __classPrivateFieldGet(this, _ConsciousnessProcessor_currentState, "f").emotional.arousal < -0.5) {
            state = 'Meditative';
        }
        else if (coherence < 0.3) {
            state = 'Fragmented';
        }
        return {
            state,
            clarity: Math.max(0, Math.min(1, clarity)),
            coherence: Math.max(0, Math.min(1, coherence)),
        };
    }
    /**
     * Calculates advanced awareness metrics.
     * @returns {{self: number, environmental: number, situational: number, metacognitive: number}} An object with different awareness scores.
     */
    getAwarenessMetrics() {
        const { cognitive, sensory, social } = __classPrivateFieldGet(this, _ConsciousnessProcessor_currentState, "f");
        // Self-Awareness: Understanding one's own internal state (emotions, thoughts).
        // Enhanced by internal focus and low cognitive load.
        const self = (sensory.internal * __classPrivateFieldGet(this, _ConsciousnessProcessor_config, "f").weights.selfAwareness) + ((1 - cognitive.load) * (1 - __classPrivateFieldGet(this, _ConsciousnessProcessor_config, "f").weights.selfAwareness));
        // Environmental-Awareness: Perception of the external environment.
        // Enhanced by external focus and low cognitive load.
        const environmental = (sensory.external * __classPrivateFieldGet(this, _ConsciousnessProcessor_config, "f").weights.environmentalAwareness) + ((1 - cognitive.load) * (1 - __classPrivateFieldGet(this, _ConsciousnessProcessor_config, "f").weights.environmentalAwareness));
        // Situational-Awareness: A synthesis of environmental awareness and social context.
        const situational = (environmental * 0.6) + (social.connectivity * 0.4);
        // Metacognitive-Awareness: The ability to reflect on one's own cognitive processes.
        // Modelled as the stability of focus over the last few states.
        let metacognitive = 0;
        if (__classPrivateFieldGet(this, _ConsciousnessProcessor_history, "f").length > 2) {
            const lastThree = __classPrivateFieldGet(this, _ConsciousnessProcessor_history, "f").slice(-3);
            const focusValues = lastThree.map(s => s.cognitive.focus);
            const avgFocus = focusValues.reduce((a, b) => a + b, 0) / focusValues.length;
            const focusVariance = focusValues.reduce((acc, val) => acc + Math.pow(val - avgFocus, 2), 0) / focusValues.length;
            // Low variance (stable focus) suggests higher metacognition.
            metacognitive = 1 - Math.sqrt(focusVariance);
        }
        return {
            self: Math.max(0, Math.min(1, self)),
            environmental: Math.max(0, Math.min(1, environmental)),
            situational: Math.max(0, Math.min(1, situational)),
            metacognitive: Math.max(0, Math.min(1, metacognitive)),
        };
    }
    /**
     * Processes and quantifies emotional intelligence (EQ).
     * @returns {{empathy: number, regulation: number, granularity: string}} An object describing EQ facets.
     */
    getEmotionalIntelligence() {
        const { emotional, social } = __classPrivateFieldGet(this, _ConsciousnessProcessor_currentState, "f");
        // Empathy: The capacity to understand or feel what another entity is experiencing.
        // Modeled as the alignment between one's own emotional valence and social resonance.
        const empathy = 1 - Math.abs(emotional.valence - social.resonance);
        // Emotional Regulation: The ability to manage and respond to an emotional experience.
        // Measured by how close the current valence is to a stable baseline.
        const regulation = 1 - Math.abs(emotional.valence - __classPrivateFieldGet(this, _ConsciousnessProcessor_config, "f").regulationBaseline);
        // Emotional Granularity: The ability to construct more precise emotional experiences.
        // Maps valence and arousal to specific, nuanced emotion labels.
        const granularity = __classPrivateFieldGet(this, _ConsciousnessProcessor_instances, "m", _ConsciousnessProcessor_mapEmotion).call(this, emotional.valence, emotional.arousal);
        return {
            empathy: Math.max(0, Math.min(1, empathy)),
            regulation: Math.max(0, Math.min(1, regulation)),
            granularity,
        };
    }
    /**
     * Generates a full, comprehensive report of the current consciousness analysis.
     * @returns {{
     *   timestamp: string,
     *   state: {state: string, clarity: number, coherence: number},
     *   awareness: {self: number, environmental: number, situational: number, metacognitive: number},
     *   eq: {empathy: number, regulation: number, granularity: string},
     *   rawInput: ConsciousnessStateInput
     * }} A complete diagnostic object.
     */
    generateFullReport() {
        try {
            return {
                timestamp: new Date().toISOString(),
                state: this.getConsciousnessState(),
                awareness: this.getAwarenessMetrics(),
                eq: this.getEmotionalIntelligence(),
                rawInput: JSON.parse(JSON.stringify(__classPrivateFieldGet(this, _ConsciousnessProcessor_currentState, "f"))), // Return a safe copy
            };
        }
        catch (error) {
            // This catch block handles potential errors from internal calculations,
            // though they should be prevented by input validation.
            throw new ConsciousnessError(`Failed to generate full report: ${error.message}`);
        }
    }
}
_ConsciousnessProcessor_currentState = new WeakMap(), _ConsciousnessProcessor_config = new WeakMap(), _ConsciousnessProcessor_history = new WeakMap(), _ConsciousnessProcessor_instances = new WeakSet(), _ConsciousnessProcessor_validateStateInput = function _ConsciousnessProcessor_validateStateInput(state) {
    if (!state)
        throw new ConsciousnessError('State input cannot be null or undefined.');
    const requiredKeys = ['cognitive', 'sensory', 'emotional', 'social'];
    for (const key of requiredKeys) {
        if (!state[key])
            throw new ConsciousnessError(`State input is missing required key: '${key}'.`);
    }
    const validateRange = (val, min, max, path) => {
        if (typeof val !== 'number' || val < min || val > max) {
            throw new ConsciousnessError(`Invalid value at '${path}'. Must be a number between ${min} and ${max}.`);
        }
    };
    validateRange(state.cognitive.load, 0, 1, 'cognitive.load');
    validateRange(state.cognitive.focus, 0, 1, 'cognitive.focus');
    validateRange(state.sensory.external, 0, 1, 'sensory.external');
    validateRange(state.sensory.internal, 0, 1, 'sensory.internal');
    validateRange(state.emotional.valence, -1, 1, 'emotional.valence');
    validateRange(state.emotional.arousal, -1, 1, 'emotional.arousal');
    validateRange(state.social.connectivity, 0, 1, 'social.connectivity');
    validateRange(state.social.resonance, -1, 1, 'social.resonance');
}, _ConsciousnessProcessor_mapEmotion = function _ConsciousnessProcessor_mapEmotion(valence, arousal) {
    if (arousal > 0.5) {
        if (valence > 0.5)
            return 'Ecstatic';
        if (valence > 0.1)
            return 'Excited';
        if (valence < -0.5)
            return 'Panicked';
        if (valence < -0.1)
            return 'Stressed';
        return 'Alert';
    }
    else if (arousal < -0.5) {
        if (valence > 0.5)
            return 'Serene';
        if (valence > 0.1)
            return 'Relaxed';
        if (valence < -0.5)
            return 'Depressed';
        if (valence < -0.1)
            return 'Fatigued';
        return 'Calm';
    }
    else {
        if (valence > 0.5)
            return 'Pleased';
        if (valence > 0.1)
            return 'Content';
        if (valence < -0.5)
            return 'Sad';
        if (valence < -0.1)
            return 'Displeased';
        return 'Neutral';
    }
};
`` `
module.exports = for;
;
