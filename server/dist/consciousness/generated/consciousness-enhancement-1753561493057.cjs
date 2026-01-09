"use strict";
/**
 * @module ConsciousnessEnhancer
 * @description A sophisticated JavaScript module for simulating and enhancing core aspects of consciousness processing.
 * This module provides a computational framework for modeling consciousness states, awareness metrics,
 * and emotional intelligence based on simulated sensory and cognitive input.
 *
 * @version 2.0.0
 * @author AI-Generated (for demonstration)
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
var _ConsciousnessProcessor_instances, _ConsciousnessProcessor_currentState, _ConsciousnessProcessor_stateHistory, _ConsciousnessProcessor_config, _ConsciousnessProcessor_initializeState, _ConsciousnessProcessor_validateInput, _ConsciousnessProcessor_updateEmotionalProfile, _ConsciousnessProcessor_updateEmotionalPalette, _ConsciousnessProcessor_updateAwarenessMetrics, _ConsciousnessProcessor_updateConsciousnessState, _ConsciousnessProcessor_softmax, _ConsciousnessProcessor_calculateStateDifference;
Object.defineProperty(exports, "__esModule", { value: true });
/**
 * Custom error class for module-specific issues.
 */
class ConsciousnessProcessorError extends Error {
    constructor(message) {
        super(message);
        this.name = 'ConsciousnessProcessorError';
    }
}
/**
 * A set of defined consciousness states. The processor calculates a probability
 * distribution across these states, representing a superposition of mental states.
 */
const CONSCIOUSNESS_STATES = {
    FOCUSED: 'Focused', // High attention, low distraction
    WANDERING: 'Wandering', // Mind-wandering, default mode network activity
    REFLECTIVE: 'Reflective', // Introspective, processing past events or self-concept
    REACTIVE: 'Reactive', // High arousal, immediate response to external stimuli
    TRANSCENDENT: 'Transcendent', // Peak experience, low self-focus, high connectedness
};
/**
 * Core class for processing and modeling consciousness.
 * It takes a stream of data representing sensory input and internal cognitive events
 * and computes a detailed profile of the consciousness state.
 */
class ConsciousnessProcessor {
    /**
     * Initializes the ConsciousnessProcessor.
     * @param {object} [config={}] - Configuration options.
     * @param {number} [config.historySize=50] - The number of past states to keep for temporal analysis.
     * @param {number} [config.emotionalInertia=0.7] - A factor (0-1) determining how resistant emotions are to change. Higher is more stable.
     * @param {number} [config.cognitiveBaseline=0.5] - The baseline cognitive load (0-1).
     */
    constructor(config = {}) {
        _ConsciousnessProcessor_instances.add(this);
        _ConsciousnessProcessor_currentState.set(this, void 0);
        _ConsciousnessProcessor_stateHistory.set(this, void 0);
        _ConsciousnessProcessor_config.set(this, void 0);
        __classPrivateFieldSet(this, _ConsciousnessProcessor_config, {
            historySize: config.historySize || 50,
            emotionalInertia: config.emotionalInertia || 0.7,
            cognitiveBaseline: config.cognitiveBaseline || 0.5,
        }, "f");
        __classPrivateFieldSet(this, _ConsciousnessProcessor_stateHistory, [], "f");
        __classPrivateFieldGet(this, _ConsciousnessProcessor_instances, "m", _ConsciousnessProcessor_initializeState).call(this);
    }
    /**
     * Processes a new data packet of sensory and internal information.
     * This is the main method to drive the consciousness simulation.
     *
     * @param {object} input - The data packet to process.
     * @param {object} input.sensoryData - Data from external senses.
     * @param {number} input.sensoryData.stimulusNovelty - How new or surprising the stimuli are (0-1).
     * @param {number} input.sensoryData.stimulusComplexity - The complexity of incoming information (0-1).
     * @param {number} input.sensoryData.stimulusCoherence - How well the stimuli fit together into a coherent picture (0-1).
     * @param {object} input.internalData - Data from internal cognitive processes.
     * @param {number} input.internalData.cognitiveLoad - Current mental effort being expended (0-1).
     * @param {number} input.internalData.goalFocus - The degree of focus on a specific task or goal (0-1).
     * @param {object} [input.internalData.emotionalCues] - Internal triggers for emotion.
     * @param {number} input.internalData.emotionalCues.valence - The positive/negative nature of the cue (-1 to 1).
     * @param {number} input.internalData.emotionalCues.arousal - The intensity of the cue (0 to 1).
     * @returns {object} The newly calculated full consciousness state.
     */
    processInput(input) {
        try {
            __classPrivateFieldGet(this, _ConsciousnessProcessor_instances, "m", _ConsciousnessProcessor_validateInput).call(this, input);
            const previousState = this.getCurrentState();
            const newState = JSON.parse(JSON.stringify(previousState)); // Deep copy
            newState.timestamp = Date.now();
            // The processing pipeline: emotions -> awareness -> consciousness state
            __classPrivateFieldGet(this, _ConsciousnessProcessor_instances, "m", _ConsciousnessProcessor_updateEmotionalProfile).call(this, newState, previousState, input);
            __classPrivateFieldGet(this, _ConsciousnessProcessor_instances, "m", _ConsciousnessProcessor_updateAwarenessMetrics).call(this, newState, previousState, input);
            __classPrivateFieldGet(this, _ConsciousnessProcessor_instances, "m", _ConsciousnessProcessor_updateConsciousnessState).call(this, newState, input);
            // Update history
            __classPrivateFieldGet(this, _ConsciousnessProcessor_stateHistory, "f").push(newState);
            if (__classPrivateFieldGet(this, _ConsciousnessProcessor_stateHistory, "f").length > __classPrivateFieldGet(this, _ConsciousnessProcessor_config, "f").historySize) {
                __classPrivateFieldGet(this, _ConsciousnessProcessor_stateHistory, "f").shift();
            }
            __classPrivateFieldSet(this, _ConsciousnessProcessor_currentState, newState, "f");
            return this.getCurrentState(); // Return an immutable copy
        }
        catch (error) {
            // Log the error internally or send to a monitoring service in a real app
            console.error(`[ConsciousnessProcessor] Error during processing: ${error.message}`);
            // Re-throw for the caller to handle if necessary
            throw error;
        }
    }
    /**
     * Returns a deep copy of the current consciousness state.
     * @returns {object} The current, detailed consciousness profile.
     */
    getCurrentState() {
        // Return a deep copy to prevent external mutation of the internal state.
        return JSON.parse(JSON.stringify(__classPrivateFieldGet(this, _ConsciousnessProcessor_currentState, "f")));
    }
    /**
     * Returns a deep copy of the state history.
     * @returns {object[]} An array of past consciousness states.
     */
    getHistory() {
        return JSON.parse(JSON.stringify(__classPrivateFieldGet(this, _ConsciousnessProcessor_stateHistory, "f")));
    }
}
_ConsciousnessProcessor_currentState = new WeakMap(), _ConsciousnessProcessor_stateHistory = new WeakMap(), _ConsciousnessProcessor_config = new WeakMap(), _ConsciousnessProcessor_instances = new WeakSet(), _ConsciousnessProcessor_initializeState = function _ConsciousnessProcessor_initializeState() {
    __classPrivateFieldSet(this, _ConsciousnessProcessor_currentState, {
        timestamp: Date.now(),
        consciousnessState: {
            distribution: {
                [CONSCIOUSNESS_STATES.WANDERING]: 1.0
            },
            dominantState: CONSCIOUSNESS_STATES.WANDERING,
        },
        awarenessMetrics: {
            selfAwareness: 0.2, // Focus on internal state
            situationalAwareness: 0.5, // Focus on external environment
            temporalAwareness: 0.3, // Awareness of past, present, and future flow
            metacognitiveIndex: 0.1, // "Thinking about thinking", self-regulation
        },
        emotionalProfile: {
            valence: 0.0, // Pleasantness (-1 to 1)
            arousal: 0.1, // Intensity (0 to 1)
            palette: {
                joy: 0.0,
                trust: 0.1,
                fear: 0.0,
                surprise: 0.0,
                sadness: 0.0,
                disgust: 0.0,
                anger: 0.0,
                anticipation: 0.1
            },
            emotionalRegulation: 0.8, // Ability to manage emotional responses (0-1)
        },
    }, "f");
    __classPrivateFieldGet(this, _ConsciousnessProcessor_stateHistory, "f").push(__classPrivateFieldGet(this, _ConsciousnessProcessor_currentState, "f"));
}, _ConsciousnessProcessor_validateInput = function _ConsciousnessProcessor_validateInput(input) {
    if (!input || typeof input !== 'object') {
        throw new ConsciousnessProcessorError('Input must be a non-null object.');
    }
    if (!input.sensoryData || typeof input.sensoryData !== 'object' ||
        !input.internalData || typeof input.internalData !== 'object') {
        throw new ConsciousnessProcessorError('Input must contain "sensoryData" and "internalData" objects.');
    }
    const { stimulusNovelty, stimulusComplexity, stimulusCoherence } = input.sensoryData;
    if ([stimulusNovelty, stimulusComplexity, stimulusCoherence].some(v => typeof v !== 'number' || v < 0 || v > 1)) {
        throw new ConsciousnessProcessorError('Sensory data properties must be numbers between 0 and 1.');
    }
    const { cognitiveLoad, goalFocus, emotionalCues } = input.internalData;
    if ([cognitiveLoad, goalFocus].some(v => typeof v !== 'number' || v < 0 || v > 1)) {
        throw new ConsciousnessProcessorError('Internal data properties (cognitiveLoad, goalFocus) must be numbers between 0 and 1.');
    }
    if (emotionalCues && (typeof emotionalCues.valence !== 'number' || typeof emotionalCues.arousal !== 'number')) {
        throw new ConsciousnessProcessorError('Emotional cues must contain numeric valence and arousal properties.');
    }
}, _ConsciousnessProcessor_updateEmotionalProfile = function _ConsciousnessProcessor_updateEmotionalProfile(newState, previousState, input) {
    const cues = input.internalData.emotionalCues || {
        valence: 0,
        arousal: 0
    };
    const prevProfile = previousState.emotionalProfile;
    // Apply inertia: current emotion is a mix of the old state and new cues
    const inertia = __classPrivateFieldGet(this, _ConsciousnessProcessor_config, "f").emotionalInertia;
    let newV = (prevProfile.valence * inertia) + (cues.valence * (1 - inertia));
    let newA = (prevProfile.arousal * inertia) + (cues.arousal * (1 - inertia));
    // Emotional Regulation: Well-regulated systems dampen extreme reactions
    const regulationFactor = (1 - newState.awarenessMetrics.metacognitiveIndex) * 0.5 + 0.5; // Metacognition improves regulation
    newV *= regulationFactor;
    newA *= regulationFactor;
    // Clamp values to their valid ranges
    newState.emotionalProfile.valence = Math.max(-1, Math.min(1, newV));
    newState.emotionalProfile.arousal = Math.max(0, Math.min(1, newA));
    // Update the emotional palette based on valence and arousal
    __classPrivateFieldGet(this, _ConsciousnessProcessor_instances, "m", _ConsciousnessProcessor_updateEmotionalPalette).call(this, newState.emotionalProfile);
    // Calculate emotional regulation score based on volatility
    const emotionalChange = Math.abs(newV - prevProfile.valence) + Math.abs(newA - prevProfile.arousal);
    newState.emotionalProfile.emotionalRegulation = Math.max(0, 1 - emotionalChange);
}, _ConsciousnessProcessor_updateEmotionalPalette = function _ConsciousnessProcessor_updateEmotionalPalette(profile) {
    const { valence: v, arousal: a } = profile;
    const palette = profile.palette;
    // Reset palette
    for (const key in palette) {
        palette[key] = 0;
    }
    // High arousal, positive valence -> Joy, Anticipation
    if (v > 0.2 && a > 0.5) {
        palette.joy = v * a;
        palette.anticipation = v * a * 0.5;
    }
    // Low arousal, positive valence -> Trust
    if (v > 0.2 && a <= 0.5) {
        palette.trust = v * (1 - a);
    }
    // High arousal, negative valence -> Fear, Anger
    if (v < -0.2 && a > 0.5) {
        palette.fear = -v * a * 0.7;
        palette.anger = -v * a * 0.3;
    }
    // Low arousal, negative valence -> Sadness, Disgust
    if (v < -0.2 && a <= 0.5) {
        palette.sadness = -v * (1 - a);
        palette.disgust = -v * (1 - a) * 0.5;
    }
    // High arousal, neutral valence -> Surprise
    if (Math.abs(v) <= 0.2 && a > 0.7) {
        palette.surprise = a;
    }
    // Normalize palette
    const total = Object.values(palette).reduce((sum, val) => sum + val, 0);
    if (total > 0) {
        for (const key in palette) {
            palette[key] = parseFloat((palette[key] / total).toFixed(3));
        }
    }
}, _ConsciousnessProcessor_updateAwarenessMetrics = function _ConsciousnessProcessor_updateAwarenessMetrics(newState, previousState, input) {
    const { stimulusCoherence, stimulusNovelty } = input.sensoryData;
    const { goalFocus } = input.internalData;
    // Situational Awareness: High with coherent, understandable stimuli.
    newState.awarenessMetrics.situationalAwareness = (stimulusCoherence * 0.8) + ((1 - stimulusNovelty) * 0.2);
    // Self Awareness: High when focused internally (high goal focus, low external stim).
    newState.awarenessMetrics.selfAwareness = (goalFocus * 0.6) + ((1 - newState.awarenessMetrics.situationalAwareness) * 0.4);
    // Temporal Awareness: Compare current state to history. High change = present focus.
    const stateChange = __classPrivateFieldGet(this, _ConsciousnessProcessor_instances, "m", _ConsciousnessProcessor_calculateStateDifference).call(this, newState, previousState);
    newState.awarenessMetrics.temporalAwareness = Math.max(0.1, 1 - stateChange); // High change means low temporal continuity
    // Metacognitive Index: "Thinking about thinking". Higher with goal-focus and moderate cognitive load.
    // It's the capacity to observe and regulate one's own cognitive state.
    const load = input.internalData.cognitiveLoad;
    const peakPerformanceLoad = 0.6; // Assumed peak for metacognition
    const loadFactor = 1 - (Math.abs(load - peakPerformanceLoad) / peakPerformanceLoad);
    newState.awarenessMetrics.metacognitiveIndex = Math.max(0, goalFocus * loadFactor);
    // Normalize the three awareness dimensions to sum to 1
    const totalAwareness = newState.awarenessMetrics.situationalAwareness +
        newState.awarenessMetrics.selfAwareness +
        newState.awarenessMetrics.temporalAwareness;
    if (totalAwareness > 0) {
        newState.awarenessMetrics.situationalAwareness /= totalAwareness;
        newState.awarenessMetrics.selfAwareness /= totalAwareness;
        newState.awarenessMetrics.temporalAwareness /= totalAwareness;
    }
}, _ConsciousnessProcessor_updateConsciousnessState = function _ConsciousnessProcessor_updateConsciousnessState(newState, input) {
    const { stimulusComplexity, stimulusNovelty } = input.sensoryData;
    const { cognitiveLoad, goalFocus } = input.internalData;
    const { selfAwareness, situationalAwareness, metacognitiveIndex } = newState.awarenessMetrics;
    const { arousal, valence } = newState.emotionalProfile;
    // Calculate raw scores for each state
    const scores = {
        [CONSCIOUSNESS_STATES.FOCUSED]: goalFocus * metacognitiveIndex * (1 - stimulusNovelty),
        [CONSCIOUSNESS_STATES.WANDERING]: (1 - goalFocus) * (1 - cognitiveLoad) * (1 - arousal),
        [CONSCIOUSNESS_STATES.REFLECTIVE]: selfAwareness * (1 - situationalAwareness) * (1 - arousal),
        [CONSCIOUSNESS_STATES.REACTIVE]: arousal * situationalAwareness * stimulusNovelty,
        [CONSCIOUSNESS_STATES.TRANSCENDENT]: (1 - selfAwareness) * (1 - arousal) * valence * metacognitiveIndex,
    };
    // Use softmax to convert scores into a probability distribution
    const distribution = __classPrivateFieldGet(this, _ConsciousnessProcessor_instances, "m", _ConsciousnessProcessor_softmax).call(this, Object.values(scores));
    newState.consciousnessState.distribution = {
        [CONSCIOUSNESS_STATES.FOCUSED]: distribution[0],
        [CONSCIOUSNESS_STATES.WANDERING]: distribution[1],
        [CONSCIOUSNESS_STATES.REFLECTIVE]: distribution[2],
        [CONSCIOUSNESS_STATES.REACTIVE]: distribution[3],
        [CONSCIOUSNESS_STATES.TRANSCENDENT]: distribution[4],
    };
    // Determine the dominant state
    newState.consciousnessState.dominantState = Object.keys(scores).reduce((a, b) => scores[a] > scores[b] ? a : b);
}, _ConsciousnessProcessor_softmax = function _ConsciousnessProcessor_softmax(values) {
    if (!values || values.length === 0)
        return [];
    const exps = values.map(v => Math.exp(v));
    const sumExps = exps.reduce((a, b) => a + b, 0);
    if (sumExps === 0)
        return values.map(() => 1 / values.length); // Handle all-zero case
    return exps.map(e => parseFloat((e / sumExps).toFixed(4)));
}, _ConsciousnessProcessor_calculateStateDifference = function _ConsciousnessProcessor_calculateStateDifference(stateA, stateB) {
    let diff = 0;
    diff += Math.abs(stateA.emotionalProfile.valence - stateB.emotionalProfile.valence) / 2; // Range is 2 (-1 to 1)
    diff += Math.abs(stateA.emotionalProfile.arousal - stateB.emotionalProfile.arousal); // Range is 1
    diff += Math.abs(stateA.awarenessMetrics.selfAwareness - stateB.awarenessMetrics.selfAwareness);
    diff += Math.abs(stateA.awarenessMetrics.situationalAwareness - stateB.awarenessMetrics.situationalAwareness);
    return Math.min(1, diff / 4); // Normalize by number of metrics
};
`` `
module.exports = for;
;
