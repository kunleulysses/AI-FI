"use strict";
/**
 * @module ConsciousnessEnhancer
 * @description A JavaScript module for simulating and enhancing consciousness processing,
 * awareness metrics, and emotional intelligence in computational systems.
 * This module provides a framework for modeling a simplified, dynamic "state of mind".
 *
 * @version 1.0.0
 * @author A.I. Model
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
var _ConsciousnessModule_state, _ConsciousnessModule_config;
Object.defineProperty(exports, "__esModule", { value: true });
// --- Custom Error Type for better diagnostics ---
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
// --- Core Consciousness Module ---
class ConsciousnessModule {
    /**
     * Initializes the consciousness module with a default or provided initial state.
     * @param {object} [initialConfig={}] - Optional configuration to override defaults.
     * @param {number} [initialConfig.emotionalDecayRate=0.95] - Rate at which emotions return to baseline (0-1). Higher is slower decay.
     * @param {number} [initialConfig.focusRecoveryRate=0.1] - Rate at which focus is regained.
     * @param {number} [initialConfig.arousalSensitivity=1.0] - Multiplier for how stimuli affect arousal.
     * @param {number} [initialConfig.maxMemorySize=100] - The maximum number of significant experiences to retain.
     */
    constructor(initialConfig = {}) {
        /**
         * Represents the core state of the consciousness model.
         * @private
         */
        _ConsciousnessModule_state.set(this, void 0);
        /**
         * Configuration for the module's behavior.
         * @private
         */
        _ConsciousnessModule_config.set(this, void 0);
        __classPrivateFieldSet(this, _ConsciousnessModule_config, {
            emotionalDecayRate: 0.95,
            focusRecoveryRate: 0.1,
            arousalSensitivity: 1.0,
            maxMemorySize: 100,
            ...initialConfig,
        }, "f");
        __classPrivateFieldSet(this, _ConsciousnessModule_state, {
            // 1. Core Consciousness State
            consciousness: {
                focus: 1.0, // 0.0 (completely distracted) to 1.0 (hyper-focused)
                arousal: 0.2, // 0.0 (comatose) to 1.0 (panic/extreme excitement)
                clarity: 1.0, // 0.0 (confused) to 1.0 (lucid)
                stateDescriptor: 'Calm & Focused', // A human-readable summary
            },
            // 2. Awareness Metrics
            awareness: {
                self: 0.5, // Understanding of internal state (emotions, thoughts)
                situational: 0.5, // Understanding of the external environment and context
                social: 0.5, // Understanding the states and intentions of other agents
                cognitiveDissonance: 0.0, // Conflict between new info and existing beliefs
            },
            // 3. Emotional Intelligence State (based on a simplified Valence-Arousal model)
            emotions: {
                valence: 0.0, // -1.0 (highly negative) to 1.0 (highly positive)
                dominance: 0.0, // -1.0 (submissive) to 1.0 (dominant/in-control)
            },
            // Internal workings
            memory: [], // A list of significant processed experiences
            tickCount: 0, // Internal clock/timestep counter
        }, "f");
    }
    /**
     * The primary method to process sensory input and update the consciousness state.
     * This simulates a single "moment" of thought.
     * @param {object} input - The sensory or conceptual input to process.
     * @param {string} input.type - The nature of the input (e.g., 'sensory', 'social', 'abstract').
     * @param {object} input.data - The data payload of the input.
     * @param {number} [input.data.intensity=0.5] - The strength of the input (0-1).
     * @param {number} [input.data.complexity=0.5] - The cognitive load of the input (0-1).
     * @param {number} [input.data.expectedness=0.5] - How expected the input was (0-1).
     * @param {object} [input.socialContext] - Information about other agents, if applicable.
     * @param {number} [input.socialContext.emotionalValence] - Perceived valence of others' emotions (-1 to 1).
     * @returns {object} A snapshot of the updated consciousness state.
     */
    processInput(input) {
        try {
            this._validateInput(input);
            // --- Core Processing Pipeline ---
            // Each step influences the next, creating a cascade effect.
            // 1. Pre-process: Decay previous states towards baseline
            this._decayStates();
            // 2. Emotional Response: Process input's emotional impact.
            this._updateEmotionalState(input);
            // 3. Awareness Update: Re-evaluate awareness based on new state and input.
            this._updateAwarenessMetrics(input);
            // 4. Consciousness State Calculation: Update core metrics like focus and arousal.
            this._updateConsciousnessState(input);
            // 5. Integration: Store a memory of this event.
            this._integrateExperience(input);
            __classPrivateFieldGet(this, _ConsciousnessModule_state, "f").tickCount++;
            return this.getCurrentState();
        }
        catch (error) {
            // Gracefully handle internal errors and re-throw as a specific type
            if (error instanceof ConsciousnessProcessingError) {
                throw error;
            }
            throw new ConsciousnessProcessingError('An unexpected error occurred during consciousness processing.', {
                originalError: error,
                input
            });
        }
    }
    /**
     * Retrieves a deep copy of the current full state of the module.
     * @returns {object} The current consciousness, awareness, and emotional state.
     */
    getCurrentState() {
        // Return a deep copy to prevent external mutation of the internal state
        return JSON.parse(JSON.stringify(__classPrivateFieldGet(this, _ConsciousnessModule_state, "f")));
    }
    /**
     * Simulates the natural decay of emotional intensity and recovery of focus over time.
     * @private
     */
    _decayStates() {
        // Emotional valence returns to neutral
        __classPrivateFieldGet(this, _ConsciousnessModule_state, "f").emotions.valence *= __classPrivateFieldGet(this, _ConsciousnessModule_config, "f").emotionalDecayRate;
        __classPrivateFieldGet(this, _ConsciousnessModule_state, "f").emotions.dominance *= __classPrivateFieldGet(this, _ConsciousnessModule_config, "f").emotionalDecayRate;
        // Clamp very small values to zero to prevent floating point dust
        if (Math.abs(__classPrivateFieldGet(this, _ConsciousnessModule_state, "f").emotions.valence) < 0.01)
            __classPrivateFieldGet(this, _ConsciousnessModule_state, "f").emotions.valence = 0;
        if (Math.abs(__classPrivateFieldGet(this, _ConsciousnessModule_state, "f").emotions.dominance) < 0.01)
            __classPrivateFieldGet(this, _ConsciousnessModule_state, "f").emotions.dominance = 0;
        // Focus naturally recovers over time if not under load
        __classPrivateFieldGet(this, _ConsciousnessModule_state, "f").consciousness.focus = Math.min(1.0, __classPrivateFieldGet(this, _ConsciousnessModule_state, "f").consciousness.focus + __classPrivateFieldGet(this, _ConsciousnessModule_config, "f").focusRecoveryRate * (1.0 - __classPrivateFieldGet(this, _ConsciousnessModule_state, "f").consciousness.focus));
    }
    /**
     * Updates the emotional state based on the input stimulus.
     * This is the core of the enhanced emotional intelligence processing.
     * @param {object} input - The processed input.
     * @private
     */
    _updateEmotionalState(input) {
        const { intensity = 0.5, expectedness = 0.5 } = input.data;
        const emotionalImpact = intensity * (1.5 - expectedness); // Unexpected events have more impact
        // Default valence shift is neutral, depends on input type
        let valenceShift = 0;
        let dominanceShift = 0;
        switch (input.type) {
            case 'positive_feedback':
                valenceShift = 0.4 * emotionalImpact;
                dominanceShift = 0.2 * emotionalImpact; // Praise can increase sense of control
                break;
            case 'negative_feedback':
                valenceShift = -0.5 * emotionalImpact;
                dominanceShift = -0.3 * emotionalImpact; // Criticism can decrease sense of control
                break;
            case 'threat':
                valenceShift = -0.8 * emotionalImpact;
                dominanceShift = -0.5 * emotionalImpact; // Threats are disempowering
                break;
            case 'opportunity':
                valenceShift = 0.6 * emotionalImpact;
                dominanceShift = 0.4 * emotionalImpact; // Opportunities are empowering
                break;
            case 'social_interaction':
                // Empathy model: align with perceived social valence
                if (input.socialContext && input.socialContext.emotionalValence !== undefined) {
                    const empathyFactor = 0.3; // How much to mirror others' emotions
                    valenceShift = (input.socialContext.emotionalValence - __classPrivateFieldGet(this, _ConsciousnessModule_state, "f").emotions.valence) * empathyFactor * emotionalImpact;
                }
                break;
            case 'neutral_sensory':
                // Neutral sensory input has a slight calming (normalizing) effect
                valenceShift = -__classPrivateFieldGet(this, _ConsciousnessModule_state, "f").emotions.valence * 0.1 * intensity;
                break;
            default:
                // Unknown input types have a slightly negative valence due to uncertainty
                valenceShift = -0.1 * emotionalImpact;
                break;
        }
        // Apply the shifts and clamp between -1 and 1
        __classPrivateFieldGet(this, _ConsciousnessModule_state, "f").emotions.valence = Math.max(-1.0, Math.min(1.0, __classPrivateFieldGet(this, _ConsciousnessModule_state, "f").emotions.valence + valenceShift));
        __classPrivateFieldGet(this, _ConsciousnessModule_state, "f").emotions.dominance = Math.max(-1.0, Math.min(1.0, __classPrivateFieldGet(this, _ConsciousnessModule_state, "f").emotions.dominance + dominanceShift));
    }
    /**
     * Updates the new awareness metrics.
     * @param {object} input - The processed input.
     * @private
     */
    _updateAwarenessMetrics(input) {
        // 1. Self-Awareness: The ability to recognize one's own internal state.
        // Modeled as higher when emotional state is stable and focus is high.
        const emotionalVolatility = Math.abs(__classPrivateFieldGet(this, _ConsciousnessModule_state, "f").emotions.valence) + Math.abs(__classPrivateFieldGet(this, _ConsciousnessModule_state, "f").emotions.dominance);
        __classPrivateFieldGet(this, _ConsciousnessModule_state, "f").awareness.self = (__classPrivateFieldGet(this, _ConsciousnessModule_state, "f").consciousness.focus * 0.7) + ((1.0 - emotionalVolatility / 2.0) * 0.3);
        // 2. Situational Awareness: Understanding the environment.
        // Increases with low-complexity, high-intensity, expected inputs. Decreases with confusion.
        const { intensity = 0.5, complexity = 0.5, expectedness = 0.5 } = input.data;
        const situationalClarity = (intensity * 0.4) + (expectedness * 0.4) + ((1.0 - complexity) * 0.2);
        // Blend with previous state for smooth transitions
        __classPrivateFieldGet(this, _ConsciousnessModule_state, "f").awareness.situational = (__classPrivateFieldGet(this, _ConsciousnessModule_state, "f").awareness.situational * 0.6) + (situationalClarity * 0.4);
        // 3. Social Awareness: Understanding others.
        // Directly tied to social inputs. Decays otherwise.
        if (input.type.includes('social')) {
            __classPrivateFieldGet(this, _ConsciousnessModule_state, "f").awareness.social = (__classPrivateFieldGet(this, _ConsciousnessModule_state, "f").awareness.social * 0.5) + (intensity * 0.5);
        }
        else {
            __classPrivateFieldGet(this, _ConsciousnessModule_state, "f").awareness.social *= 0.9; // Decay when not in social context
        }
        // 4. Cognitive Dissonance: A novel metric for internal conflict.
        // High when a new, high-intensity input contradicts past experiences.
        this._updateCognitiveDissonance(input);
        // Clamp all awareness metrics
        for (const key in __classPrivateFieldGet(this, _ConsciousnessModule_state, "f").awareness) {
            __classPrivateFieldGet(this, _ConsciousnessModule_state, "f").awareness[key] = Math.max(0.0, Math.min(1.0, __classPrivateFieldGet(this, _ConsciousnessModule_state, "f").awareness[key]));
        }
    }
    /**
     * Calculates and updates cognitive dissonance based on new input vs. memory.
     * @param {object} input - The processed input.
     * @private
     */
    _updateCognitiveDissonance(input) {
        if (__classPrivateFieldGet(this, _ConsciousnessModule_state, "f").memory.length === 0) {
            __classPrivateFieldGet(this, _ConsciousnessModule_state, "f").awareness.cognitiveDissonance = 0;
            return;
        }
        const { type, data: { intensity = 0.5 } } = input;
        // Find a past memory of the same type
        const relevantMemory = __classPrivateFieldGet(this, _ConsciousnessModule_state, "f").memory.find(mem => mem.input.type === type);
        if (relevantMemory) {
            // Dissonance occurs if the emotional outcome of a similar event was different.
            const currentValenceEffect = __classPrivateFieldGet(this, _ConsciousnessModule_state, "f").emotions.valence;
            const pastValenceEffect = relevantMemory.stateSnapshot.emotions.valence;
            const valenceDifference = Math.abs(currentValenceEffect - pastValenceEffect);
            // Dissonance is the valence difference, amplified by the input's intensity.
            const newDissonance = valenceDifference * intensity;
            // Blend with previous state
            __classPrivateFieldGet(this, _ConsciousnessModule_state, "f").awareness.cognitiveDissonance = (__classPrivateFieldGet(this, _ConsciousnessModule_state, "f").awareness.cognitiveDissonance * 0.8) + (newDissonance * 0.2);
        }
        else {
            // No relevant memory, so dissonance slowly fades.
            __classPrivateFieldGet(this, _ConsciousnessModule_state, "f").awareness.cognitiveDissonance *= 0.9;
        }
    }
    /**
     * Performs the improved consciousness state calculations.
     * @param {object} input - The processed input.
     * @private
     */
    _updateConsciousnessState(input) {
        const { complexity = 0.5, intensity = 0.5 } = input.data;
        // 1. Arousal: Driven by emotional intensity and input intensity.
        const emotionalArousal = (Math.abs(__classPrivateFieldGet(this, _ConsciousnessModule_state, "f").emotions.valence) + Math.abs(__classPrivateFieldGet(this, _ConsciousnessModule_state, "f").emotions.dominance)) / 2.0;
        const stimulusArousal = intensity * __classPrivateFieldGet(this, _ConsciousnessModule_config, "f").arousalSensitivity;
        __classPrivateFieldGet(this, _ConsciousnessModule_state, "f").consciousness.arousal = Math.max(0.0, Math.min(1.0, (emotionalArousal * 0.6) + (stimulusArousal * 0.4)));
        // 2. Focus: Reduced by high complexity, high arousal, and cognitive dissonance.
        const cognitiveLoad = complexity * 0.5;
        const arousalDistraction = Math.pow(__classPrivateFieldGet(this, _ConsciousnessModule_state, "f").consciousness.arousal, 2) * 0.3; // High arousal strongly breaks focus
        const dissonanceDistraction = __classPrivateFieldGet(this, _ConsciousnessModule_state, "f").awareness.cognitiveDissonance * 0.2;
        const focusReduction = cognitiveLoad + arousalDistraction + dissonanceDistraction;
        __classPrivateFieldGet(this, _ConsciousnessModule_state, "f").consciousness.focus = Math.max(0.0, __classPrivateFieldGet(this, _ConsciousnessModule_state, "f").consciousness.focus - focusReduction);
        // 3. Clarity: Mental lucidity. Reduced by high arousal and cognitive dissonance.
        const clarityReduction = (arousalDistraction * 0.5) + (dissonanceDistraction * 0.5);
        __classPrivateFieldGet(this, _ConsciousnessModule_state, "f").consciousness.clarity = Math.max(0.0, Math.min(1.0, 1.0 - clarityReduction));
        // 4. Update Descriptor: Provide a human-readable summary of the state.
        __classPrivateFieldGet(this, _ConsciousnessModule_state, "f").consciousness.stateDescriptor = this._getDescriptor();
    }
    /**
     * Generates a human-readable string describing the current consciousness state.
     * @returns {string} The state descriptor.
     * @private
     */
    _getDescriptor() {
        const { focus, arousal, clarity } = __classPrivateFieldGet(this, _ConsciousnessModule_state, "f").consciousness;
        const { valence } = __classPrivateFieldGet(this, _ConsciousnessModule_state, "f").emotions;
        let mood = 'Neutral';
        if (valence > 0.3)
            mood = 'Positive';
        if (valence < -0.3)
            mood = 'Negative';
        let focusDesc = 'Distracted';
        if (focus > 0.7)
            focusDesc = 'Focused';
        else if (focus > 0.4)
            focusDesc = 'Attentive';
        let arousalDesc = 'Calm';
        if (arousal > 0.7)
            arousalDesc = 'Agitated';
        else if (arousal > 0.4)
            arousalDesc = 'Alert';
        let clarityDesc = '';
        if (clarity < 0.5)
            clarityDesc = ' & Confused';
        return `${mood} & ${arousalDesc} ${focusDesc}${clarityDesc}`;
    }
    /**
     * Integrates the experience into memory, which influences future processing.
     * @param {object} input - The input that was processed.
     * @private
     */
    _integrateExperience(input) {
        const experience = {
            tick: __classPrivateFieldGet(this, _ConsciousnessModule_state, "f").tickCount,
            input: JSON.parse(JSON.stringify(input)), // Store a copy of the input
            stateSnapshot: this.getCurrentState(), // Capture the resulting state
        };
        __classPrivateFieldGet(this, _ConsciousnessModule_state, "f").memory.push(experience);
        // Prune memory if it exceeds the maximum size
        if (__classPrivateFieldGet(this, _ConsciousnessModule_state, "f").memory.length > __classPrivateFieldGet(this, _ConsciousnessModule_config, "f").maxMemorySize) {
            __classPrivateFieldGet(this, _ConsciousnessModule_state, "f").memory.shift(); // Remove the oldest memory
        }
    }
    /**
     * Validates the input object to ensure it has the required structure.
     * @param {object} input - The input object to validate.
     * @throws {ConsciousnessProcessingError} If the input is invalid.
     * @private
     */
    _validateInput(input) {
        if (!input || typeof input !== 'object') {
            throw new ConsciousnessProcessingError('Input must be a non-null object.');
        }
        if (typeof input.type !== 'string' || !input.type) {
            throw new ConsciousnessProcessingError("Input must have a 'type' property (string).");
        }
        if (typeof input.data !== 'object' || input.data === null) {
            throw new ConsciousnessProcessingError("Input must have a 'data' property (object).");
        }
    }
}
_ConsciousnessModule_state = new WeakMap(), _ConsciousnessModule_config = new WeakMap();
`` `
module.exports = for;
;
