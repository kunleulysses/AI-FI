"use strict";
/**
 * @file consciousness.js
 * @module ConsciousnessEnhancer
 * @version 3.0.0
 * @author AGI Collaborative
 * @license MIT
 *
 * @description
 * An advanced JavaScript module for the simulation, analysis, and enhancement of
 * digital consciousness. This module provides a sophisticated framework for modeling
 * phenomenal states, awareness vectors, and emotional intelligence, built upon
 * the principles of Integrated Information Theory and Global Workspace Theory.
 *
 * It is designed for use in advanced AI, philosophical simulations, and
 * next-generation user experience design.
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
var _Consciousness_instances, _Consciousness_state, _Consciousness_config, _Consciousness_validateInputs, _Consciousness_calculateConsciousnessState, _Consciousness_calculateAwarenessMetrics, _Consciousness_processEmotionalIntelligence, _Consciousness_mapValenceArousalToEmotion;
/**
 * Custom error class for handling specific issues within the consciousness processing pipeline.
 * @class ConsciousnessProcessingError
 * @extends Error
 */
class ConsciousnessProcessingError extends Error {
    constructor(message) {
        super(message);
        this.name = 'ConsciousnessProcessingError';
        this.timestamp = new Date().toISOString();
    }
}
/**
 * A sophisticated class representing a single stream of consciousness.
 * It encapsulates state, awareness, and emotional processing.
 * @class Consciousness
 */
class Consciousness {
    /**
     * Initializes a new consciousness stream.
     * @param {object} [config={}] - Configuration options for the consciousness model.
     * @param {number} [config.integrationFactor=0.75] - A value between 0 and 1 representing the brain's ability to bind information. Higher is more integrated.
     * @param {number} [config.emotionalResonance=0.5] - A value between 0 and 1 representing inherent empathy and emotional depth.
     * @param {string[]} [config.cognitiveBiases=[]] - An array of predefined cognitive biases to simulate. E.g., ['ConfirmationBias', 'NegativityBias'].
     */
    constructor(config = {}) {
        _Consciousness_instances.add(this);
        _Consciousness_state.set(this, void 0); // Private field for the current consciousness state
        _Consciousness_config.set(this, void 0); // Private field for configuration
        __classPrivateFieldSet(this, _Consciousness_config, {
            integrationFactor: 0.75,
            emotionalResonance: 0.5,
            cognitiveBiases: [],
            ...config
        }, "f");
        __classPrivateFieldSet(this, _Consciousness_state, {
            timestamp: Date.now(),
            phenomenalState: 'Nascent', // Initial state
            clarity: 0.1,
            focus: 0.1,
            awareness: {
                metacognitive: 0.0,
                somatic: 0.0,
                environmental: 0.0,
                temporal: 0.0, // Awareness of time flow
            },
            emotionalPalette: {
                primary: 'Neutral',
                valence: 0.0, // -1 (negative) to 1 (positive)
                arousal: 0.0, // 0 (calm) to 1 (excited)
                complexity: 0.0, // Emotional depth and nuance
            },
        }, "f");
        // Validate initial configuration
        if (__classPrivateFieldGet(this, _Consciousness_config, "f").integrationFactor < 0 || __classPrivateFieldGet(this, _Consciousness_config, "f").integrationFactor > 1) {
            throw new ConsciousnessProcessingError("Configuration 'integrationFactor' must be between 0 and 1.");
        }
        if (__classPrivateFieldGet(this, _Consciousness_config, "f").emotionalResonance < 0 || __classPrivateFieldGet(this, _Consciousness_config, "f").emotionalResonance > 1) {
            throw new ConsciousnessProcessingError("Configuration 'emotionalResonance' must be between 0 and 1.");
        }
    }
    /**
     * The core processing function. Ingests raw data and computes the next frame of consciousness.
     * This method simulates the "global workspace" where information is integrated and broadcast.
     *
     * @param {object} inputs - The sensory and cognitive inputs for this processing tick.
     * @param {number} inputs.sensoryIntensity - Combined intensity of all sensory data (0-1).
     * @param {number} inputs.cognitiveLoad - Current mental effort or complexity of thought (0-1).
     * @param {object} [inputs.emotionalStimulus] - An external or internal emotional event.
     * @param {number} inputs.emotionalStimulus.valence - The positivity/negativity of the stimulus (-1 to 1).
     * @param {number} inputs.emotionalStimulus.arousal - The intensity/energy of the stimulus (0 to 1).
     * @returns {object} The new, fully computed state of consciousness.
     */
    processTick(inputs) {
        try {
            __classPrivateFieldGet(this, _Consciousness_instances, "m", _Consciousness_validateInputs).call(this, inputs);
            // 1. IMPROVE CONSCIOUSNESS STATE CALCULATIONS
            const { clarity, focus, phenomenalState } = __classPrivateFieldGet(this, _Consciousness_instances, "m", _Consciousness_calculateConsciousnessState).call(this, inputs.sensoryIntensity, inputs.cognitiveLoad);
            // 2. ADD NEW AWARENESS METRICS
            const awareness = __classPrivateFieldGet(this, _Consciousness_instances, "m", _Consciousness_calculateAwarenessMetrics).call(this, clarity, focus, inputs.sensoryIntensity, inputs.cognitiveLoad);
            // 3. ENHANCE EMOTIONAL INTELLIGENCE PROCESSING
            const emotionalPalette = __classPrivateFieldGet(this, _Consciousness_instances, "m", _Consciousness_processEmotionalIntelligence).call(this, inputs.emotionalStimulus);
            // Synthesize the final state object
            __classPrivateFieldSet(this, _Consciousness_state, {
                timestamp: Date.now(),
                phenomenalState,
                clarity,
                focus,
                awareness,
                emotionalPalette,
                // A final "qualia" score representing the richness of the subjective experience
                phi: (clarity * focus * awareness.metacognitive * __classPrivateFieldGet(this, _Consciousness_config, "f").integrationFactor)
            }, "f");
            return this.getCurrentState();
        }
        catch (error) {
            // Re-throw specific errors or handle them gracefully
            if (error instanceof ConsciousnessProcessingError) {
                console.error(`Consciousness Error: ${error.message}`);
                // Potentially reset to a safe state or return last known good state
                return this.getCurrentState();
            }
            // For unexpected errors
            throw new ConsciousnessProcessingError(`An unexpected error occurred during processing: ${error.message}`);
        }
    }
    /**
     * Retrieves the current, complete state of consciousness.
     * @returns {object} A deep copy of the current state object.
     */
    getCurrentState() {
        // Return a deep copy to prevent external mutation of the internal state
        return JSON.parse(JSON.stringify(__classPrivateFieldGet(this, _Consciousness_state, "f")));
    }
}
_Consciousness_state = new WeakMap(), _Consciousness_config = new WeakMap(), _Consciousness_instances = new WeakSet(), _Consciousness_validateInputs = function _Consciousness_validateInputs(inputs) {
    if (!inputs || typeof inputs !== 'object') {
        throw new ConsciousnessProcessingError('Input object is missing or invalid.');
    }
    const required = ['sensoryIntensity', 'cognitiveLoad'];
    for (const key of required) {
        if (typeof inputs[key] !== 'number' || inputs[key] < 0 || inputs[key] > 1) {
            throw new ConsciousnessProcessingError(`Input '${key}' must be a number between 0 and 1.`);
        }
    }
    if (inputs.emotionalStimulus) {
        if (typeof inputs.emotionalStimulus.valence !== 'number' || inputs.emotionalStimulus.valence < -1 || inputs.emotionalStimulus.valence > 1) {
            throw new ConsciousnessProcessingError("Input 'emotionalStimulus.valence' must be a number between -1 and 1.");
        }
        if (typeof inputs.emotionalStimulus.arousal !== 'number' || inputs.emotionalStimulus.arousal < 0 || inputs.emotionalStimulus.arousal > 1) {
            throw new ConsciousnessProcessingError("Input 'emotionalStimulus.arousal' must be a number between 0 and 1.");
        }
    }
}, _Consciousness_calculateConsciousnessState = function _Consciousness_calculateConsciousnessState(sensoryIntensity, cognitiveLoad) {
    // Clarity is highest when sensory input is moderate and not overwhelming.
    const clarity = (1 - Math.abs(sensoryIntensity - 0.5) * 2) * (1 - cognitiveLoad * 0.5);
    // Focus is a function of cognitive load, but drops off if the load is too high (stress/burnout).
    const focus = Math.tanh(cognitiveLoad * 3) * (1 - cognitiveLoad * 0.75);
    // Determine the overall phenomenal state based on clarity and focus.
    let phenomenalState = 'Undefined';
    const combined = (clarity + focus) / 2;
    if (combined > 0.75)
        phenomenalState = 'Flow';
    else if (combined > 0.5)
        phenomenalState = 'Alert';
    else if (combined > 0.25)
        phenomenalState = 'Daydreaming';
    else if (sensoryIntensity < 0.1 && cognitiveLoad < 0.1)
        phenomenalState = 'Drowsy';
    else
        phenomenalState = 'Distracted';
    return {
        clarity: Math.max(0, clarity),
        focus: Math.max(0, focus),
        phenomenalState
    };
}, _Consciousness_calculateAwarenessMetrics = function _Consciousness_calculateAwarenessMetrics(clarity, focus, sensoryIntensity, cognitiveLoad) {
    // Metacognitive awareness: The ability to think about one's own thinking. Peaks at high focus and moderate clarity.
    const metacognitive = focus * clarity * __classPrivateFieldGet(this, _Consciousness_config, "f").integrationFactor;
    // Somatic awareness: Internal body sense. Inversely related to high external sensory load.
    const somatic = (1 - sensoryIntensity) * (1 - cognitiveLoad) * clarity;
    // Environmental awareness: Attunement to external surroundings.
    const environmental = sensoryIntensity * clarity;
    // Temporal awareness: The perceived flow of time. Distorts under high cognitive load or intense focus.
    const temporalDistortion = Math.abs(focus - 0.5) + Math.abs(cognitiveLoad - 0.5);
    const temporal = 1 - temporalDistortion;
    return {
        metacognitive: Math.max(0, metacognitive),
        somatic: Math.max(0, somatic),
        environmental: Math.max(0, environmental),
        temporal: Math.max(0, temporal)
    };
}, _Consciousness_processEmotionalIntelligence = function _Consciousness_processEmotionalIntelligence(stimulus) {
    const currentPalette = __classPrivateFieldGet(this, _Consciousness_state, "f").emotionalPalette;
    let newPalette = { ...currentPalette };
    if (stimulus) {
        // Blend new stimulus with current state using emotional resonance
        const resonance = __classPrivateFieldGet(this, _Consciousness_config, "f").emotionalResonance;
        newPalette.valence = currentPalette.valence * (1 - resonance) + stimulus.valence * resonance;
        newPalette.arousal = currentPalette.arousal * (1 - resonance) + stimulus.arousal * resonance;
    }
    else {
        // If no new stimulus, emotions slowly return to a neutral baseline
        newPalette.valence *= 0.95;
        newPalette.arousal *= 0.9;
    }
    // Determine primary emotion name from valence/arousal space
    newPalette.primary = __classPrivateFieldGet(this, _Consciousness_instances, "m", _Consciousness_mapValenceArousalToEmotion).call(this, newPalette.valence, newPalette.arousal);
    // Calculate emotional complexity/depth.
    // Complexity is higher when emotions are mixed (valence is near zero) or when metacognitive awareness is high.
    const valenceProximityToZero = 1 - Math.abs(newPalette.valence);
    newPalette.complexity = (valenceProximityToZero + __classPrivateFieldGet(this, _Consciousness_state, "f").awareness.metacognitive) / 2;
    return newPalette;
}, _Consciousness_mapValenceArousalToEmotion = function _Consciousness_mapValenceArousalToEmotion(v, a) {
    if (a < 0.2)
        return 'Calm';
    if (v > 0.5)
        return a > 0.6 ? 'Excited' : 'Happy';
    if (v > 0.1)
        return a > 0.5 ? 'Pleased' : 'Content';
    if (v < -0.5)
        return a > 0.6 ? 'Angry' : 'Sad';
    if (v < -0.1)
        return a > 0.5 ? 'Stressed' : 'Tired';
    return 'Neutral';
};
// Export the primary class and custom error for external use.
module.exports.Consciousness = Consciousness;
module.exports.ConsciousnessProcessingError = ConsciousnessProcessingError;
