"use strict";
/**
 * @module ConsciousnessEnhancer
 * @version 2.0.0
 * @description A JavaScript module for advanced modeling and enhancement of conscious processing.
 * This module provides a simulated framework for calculating consciousness states,
 * analyzing awareness metrics, and processing emotional intelligence with greater depth.
 * It is designed for integration into complex AI systems, digital mindfulness applications,
 * or theoretical cognitive architecture research.
 *
 * @author AGI_Innovations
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
var _ConsciousnessMatrix_instances, _ConsciousnessMatrix_state, _ConsciousnessMatrix_awareness, _ConsciousnessMatrix_emotions, _ConsciousnessMatrix_initializeEmotionalSpectrum, _ConsciousnessMatrix_validateInput, _ConsciousnessMatrix_calculateConsciousnessState, _ConsciousnessMatrix_updateAwarenessMetrics, _ConsciousnessMatrix_processEmotionalEvents, _ConsciousnessMatrix_updateEmotionalIntelligence;
Object.defineProperty(exports, "__esModule", { value: true });
/**
 * Custom error class for handling module-specific exceptions.
 * This allows for more precise error handling by consumers of the module.
 */
class ConsciousnessProcessingError extends Error {
    constructor(message) {
        super(message);
        this.name = 'ConsciousnessProcessingError';
        this.timestamp = new Date().toISOString();
    }
}
/**
 * Defines the fundamental states of consciousness that the matrix can identify.
 * Each state is represented by a vector in a multi-dimensional cognitive space.
 * @readonly
 * @enum {number[]}
 */
const CONSCIOUSNESS_VECTORS = {
    // High focus, low distraction, task-oriented
    FOCUSED_ATTENTION: [0.9, 0.1, 0.8, 0.2],
    // Broad awareness, creative, associative thinking
    DIFFUSE_MODE: [0.2, 0.8, 0.3, 0.7],
    // Introspective, self-referential, memory consolidation
    REFLECTIVE_STATE: [0.4, 0.4, 0.9, 0.5],
    // Meditative, low cognitive load, high sensory clarity
    RECEPTIVE_CALM: [0.1, 0.5, 0.2, 0.9],
};
/**
 * Defines primary emotional valences used for emotional intelligence processing.
 * These serve as the basis for the emotional spectrum analysis.
 * @readonly
 * @enum {string}
 */
const PRIMARY_EMOTIONS = {
    JOY: 'joy',
    SADNESS: 'sadness',
    ANGER: 'anger',
    FEAR: 'fear',
    SURPRISE: 'surprise',
    TRUST: 'trust',
    DISGUST: 'disgust'
};
/**
 * A sophisticated model for simulating and analyzing states of consciousness.
 * It integrates cognitive load, sensory input, and emotional data to produce
 * a holistic view of a simulated conscious entity's internal state.
 */
class ConsciousnessMatrix {
    /**
     * Initializes the ConsciousnessMatrix.
     * @param {object} [initialConfig={}] - Optional initial configuration.
     * @param {object} [initialConfig.state] - Initial state parameters.
     * @param {number} [initialConfig.state.cognitiveLoad=0.1] - Normalized value (0-1) of current mental effort.
     * @param {number} [initialConfig.state.environmentalCoupling=0.5] - Normalized value (0-1) of connection to external stimuli.
     * @param {number} [initialConfig.state.introspectiveFocus=0.2] - Normalized value (0-1) of focus on internal thoughts.
     * @param {number} [initialConfig.state.somaticClarity=0.5] - Normalized value (0-1) of perceived internal bodily sensations.
     */
    constructor(initialConfig = {}) {
        _ConsciousnessMatrix_instances.add(this);
        _ConsciousnessMatrix_state.set(this, void 0);
        _ConsciousnessMatrix_awareness.set(this, void 0);
        _ConsciousnessMatrix_emotions.set(this, void 0);
        __classPrivateFieldSet(this, _ConsciousnessMatrix_state, {
            cognitiveLoad: initialConfig.state?.cognitiveLoad ?? 0.1,
            environmentalCoupling: initialConfig.state?.environmentalCoupling ?? 0.5,
            introspectiveFocus: initialConfig.state?.introspectiveFocus ?? 0.2,
            somaticClarity: initialConfig.state?.somaticClarity ?? 0.5,
            // The calculated dominant state of consciousness
            dominantState: __classPrivateFieldGet(this, _ConsciousnessMatrix_instances, "m", _ConsciousnessMatrix_calculateConsciousnessState).call(this),
            // A measure of how well the current state matches the dominant vector
            stateCoherence: 0,
        }, "f");
        __classPrivateFieldSet(this, _ConsciousnessMatrix_awareness, {
            // NEW: Awareness of one's own internal mental and emotional processes.
            metaCognitive: 0.5,
            // NEW: Awareness of the social and emotional context of interactions.
            relational: 0.5,
            // NEW: The perceived richness and detail of sensory experience.
            qualiaDepth: 0.5,
        }, "f");
        __classPrivateFieldSet(this, _ConsciousnessMatrix_emotions, {
            // The current emotional landscape.
            spectrum: __classPrivateFieldGet(this, _ConsciousnessMatrix_instances, "m", _ConsciousnessMatrix_initializeEmotionalSpectrum).call(this),
            // NEW: A metric for the complexity and potential conflict in the emotional state.
            dissonanceIndex: 0,
            // NEW: Overall emotional clarity and self-understanding.
            emotionalIntelligence: 0.5,
        }, "f");
    }
    /**
     * Processes new data to update the entire consciousness model.
     * This is the primary entry point for feeding information into the matrix.
     *
     * @param {MatrixInput} input - The data to process.
     */
    update(input) {
        __classPrivateFieldGet(this, _ConsciousnessMatrix_instances, "m", _ConsciousnessMatrix_validateInput).call(this, input);
        // Update core state parameters with a decay factor for realism
        const decay = 0.8;
        __classPrivateFieldGet(this, _ConsciousnessMatrix_state, "f").cognitiveLoad = input.cognitiveLoad ?? __classPrivateFieldGet(this, _ConsciousnessMatrix_state, "f").cognitiveLoad * decay;
        __classPrivateFieldGet(this, _ConsciousnessMatrix_state, "f").environmentalCoupling = input.environmentalCoupling ?? __classPrivateFieldGet(this, _ConsciousnessMatrix_state, "f").environmentalCoupling * decay;
        __classPrivateFieldGet(this, _ConsciousnessMatrix_state, "f").introspectiveFocus = input.introspectiveFocus ?? __classPrivateFieldGet(this, _ConsciousnessMatrix_state, "f").introspectiveFocus * decay;
        __classPrivateFieldGet(this, _ConsciousnessMatrix_state, "f").somaticClarity = input.somaticClarity ?? __classPrivateFieldGet(this, _ConsciousnessMatrix_state, "f").somaticClarity * decay;
        // Process emotional events if any
        if (input.emotionalEvents && input.emotionalEvents.length > 0) {
            __classPrivateFieldGet(this, _ConsciousnessMatrix_instances, "m", _ConsciousnessMatrix_processEmotionalEvents).call(this, input.emotionalEvents);
        }
        // Recalculate derived properties based on the new state
        __classPrivateFieldGet(this, _ConsciousnessMatrix_state, "f").dominantState = __classPrivateFieldGet(this, _ConsciousnessMatrix_instances, "m", _ConsciousnessMatrix_calculateConsciousnessState).call(this);
        __classPrivateFieldGet(this, _ConsciousnessMatrix_instances, "m", _ConsciousnessMatrix_updateAwarenessMetrics).call(this);
        __classPrivateFieldGet(this, _ConsciousnessMatrix_instances, "m", _ConsciousnessMatrix_updateEmotionalIntelligence).call(this);
    }
    /**
     * Retrieves the complete, current state of the consciousness matrix.
     * @returns {object} A snapshot of the current state, awareness, and emotional profile.
     */
    getSnapshot() {
        return {
            state: { ...__classPrivateFieldGet(this, _ConsciousnessMatrix_state, "f") },
            awareness: { ...__classPrivateFieldGet(this, _ConsciousnessMatrix_awareness, "f") },
            emotions: {
                ...__classPrivateFieldGet(this, _ConsciousnessMatrix_emotions, "f"),
                spectrum: { ...__classPrivateFieldGet(this, _ConsciousnessMatrix_emotions, "f").spectrum }
            }
        };
    }
    /**
     * NEW: Suggests a cognitive strategy to regulate the current emotional state.
     * This provides actionable output based on the internal analysis.
     * @returns {{strategy: string, rationale: string}} The suggested strategy and its reasoning.
     */
    suggestRegulationStrategy() {
        const { dissonanceIndex, spectrum } = __classPrivateFieldGet(this, _ConsciousnessMatrix_emotions, "f");
        const { dominantState } = __classPrivateFieldGet(this, _ConsciousnessMatrix_state, "f");
        if (dissonanceIndex > 0.7) {
            return {
                strategy: 'Cognitive Reappraisal',
                rationale: `High emotional dissonance (${dissonanceIndex.toFixed(2)}) detected. Re-framing the situation may resolve conflicting feelings.`
            };
        }
        const maxEmotion = Object.keys(spectrum).reduce((a, b) => spectrum[a] > spectrum[b] ? a : b);
        const maxIntensity = spectrum[maxEmotion];
        if (maxIntensity > 0.8) {
            if ([PRIMARY_EMOTIONS.ANGER, PRIMARY_EMOTIONS.FEAR].includes(maxEmotion)) {
                return {
                    strategy: 'Attentional Shift to Somatics',
                    rationale: `High intensity of ${maxEmotion} detected. Focusing on somatic clarity can ground the system and reduce emotional amplification.`
                };
            }
            if (maxEmotion === PRIMARY_EMOTIONS.SADNESS && dominantState !== 'REFLECTIVE_STATE') {
                return {
                    strategy: 'Engage Reflective Processing',
                    rationale: `High intensity of ${maxEmotion} detected. Allowing for a reflective state can help process the emotion constructively.`
                };
            }
        }
        if (__classPrivateFieldGet(this, _ConsciousnessMatrix_state, "f").cognitiveLoad > 0.85) {
            return {
                strategy: 'Enter Diffuse Mode',
                rationale: `Cognitive load is critically high (${__classPrivateFieldGet(this, _ConsciousnessMatrix_state, "f").cognitiveLoad.toFixed(2)}). Disengaging from the task can prevent burnout and foster creative solutions.`
            };
        }
        return {
            strategy: 'Maintain Homeostasis',
            rationale: 'The current state is balanced and requires no immediate intervention.'
        };
    }
}
_ConsciousnessMatrix_state = new WeakMap(), _ConsciousnessMatrix_awareness = new WeakMap(), _ConsciousnessMatrix_emotions = new WeakMap(), _ConsciousnessMatrix_instances = new WeakSet(), _ConsciousnessMatrix_initializeEmotionalSpectrum = function _ConsciousnessMatrix_initializeEmotionalSpectrum() {
    return Object.values(PRIMARY_EMOTIONS).reduce((acc, emotion) => {
        acc[emotion] = 0.1; // Start with a low, neutral baseline
        return acc;
    }, {});
}, _ConsciousnessMatrix_validateInput = function _ConsciousnessMatrix_validateInput(input) {
    if (typeof input !== 'object' || input === null) {
        throw new ConsciousnessProcessingError('Input must be a non-null object.');
    }
    const checkRange = (key, value) => {
        if (value !== undefined && (typeof value !== 'number' || value < 0 || value > 1)) {
            throw new ConsciousnessProcessingError(`Input '${key}' must be a number between 0 and 1.`);
        }
    };
    checkRange('cognitiveLoad', input.cognitiveLoad);
    checkRange('environmentalCoupling', input.environmentalCoupling);
    checkRange('introspectiveFocus', input.introspectiveFocus);
    checkRange('somaticClarity', input.somaticClarity);
    if (input.emotionalEvents) {
        if (!Array.isArray(input.emotionalEvents)) {
            throw new ConsciousnessProcessingError('Input \'emotionalEvents\' must be an array.');
        }
        input.emotionalEvents.forEach(event => {
            if (typeof event !== 'object' || event === null || !event.type || typeof event.intensity !== 'number') {
                throw new ConsciousnessProcessingError('Invalid emotional event structure.');
            }
            if (!Object.values(PRIMARY_EMOTIONS).includes(event.type)) {
                throw new ConsciousnessProcessingError(`Unknown emotion type: ${event.type}`);
            }
            checkRange('intensity', event.intensity);
        });
    }
}, _ConsciousnessMatrix_calculateConsciousnessState = function _ConsciousnessMatrix_calculateConsciousnessState() {
    const currentStateVector = [
        __classPrivateFieldGet(this, _ConsciousnessMatrix_state, "f").cognitiveLoad,
        __classPrivateFieldGet(this, _ConsciousnessMatrix_state, "f").environmentalCoupling,
        __classPrivateFieldGet(this, _ConsciousnessMatrix_state, "f").introspectiveFocus,
        __classPrivateFieldGet(this, _ConsciousnessMatrix_state, "f").somaticClarity,
    ];
    let minDistance = Infinity;
    let dominantState = 'UNDEFINED';
    for (const [stateName, stateVector] of Object.entries(CONSCIOUSNESS_VECTORS)) {
        // Calculate Euclidean distance in the 4D cognitive space
        const distance = Math.sqrt(stateVector.reduce((sum, value, index) => {
            return sum + Math.pow(value - currentStateVector[index], 2);
        }, 0));
        if (distance < minDistance) {
            minDistance = distance;
            dominantState = stateName;
        }
    }
    // Update state coherence: 1 minus normalized distance (max possible distance is sqrt(4) = 2)
    __classPrivateFieldGet(this, _ConsciousnessMatrix_state, "f").stateCoherence = Math.max(0, 1 - (minDistance / 2));
    return dominantState;
}, _ConsciousnessMatrix_updateAwarenessMetrics = function _ConsciousnessMatrix_updateAwarenessMetrics() {
    const { introspectiveFocus, environmentalCoupling, somaticClarity, cognitiveLoad } = __classPrivateFieldGet(this, _ConsciousnessMatrix_state, "f");
    // Meta-cognitive awareness thrives on introspection but is hindered by high cognitive load.
    __classPrivateFieldGet(this, _ConsciousnessMatrix_awareness, "f").metaCognitive = (introspectiveFocus * (1 - cognitiveLoad) + __classPrivateFieldGet(this, _ConsciousnessMatrix_emotions, "f").emotionalIntelligence) / 2;
    // Relational awareness requires balancing external focus with emotional understanding.
    __classPrivateFieldGet(this, _ConsciousnessMatrix_awareness, "f").relational = (environmentalCoupling + __classPrivateFieldGet(this, _ConsciousnessMatrix_emotions, "f").emotionalIntelligence) / 2;
    // Qualia depth is the richness of sensory experience, enhanced by somatic clarity and external coupling.
    __classPrivateFieldGet(this, _ConsciousnessMatrix_awareness, "f").qualiaDepth = (somaticClarity + environmentalCoupling) / 2 * (1 - cognitiveLoad * 0.5);
}, _ConsciousnessMatrix_processEmotionalEvents = function _ConsciousnessMatrix_processEmotionalEvents(events) {
    // Apply a decay factor to all emotions before processing new events
    for (const emotion in __classPrivateFieldGet(this, _ConsciousnessMatrix_emotions, "f").spectrum) {
        __classPrivateFieldGet(this, _ConsciousnessMatrix_emotions, "f").spectrum[emotion] *= 0.75; // Emotions fade over time
    }
    // Process new events
    events.forEach(event => {
        const currentIntensity = __classPrivateFieldGet(this, _ConsciousnessMatrix_emotions, "f").spectrum[event.type];
        // New intensity is a blend, preventing single events from completely overriding the state
        const newIntensity = currentIntensity + (event.intensity * (1 - currentIntensity));
        __classPrivateFieldGet(this, _ConsciousnessMatrix_emotions, "f").spectrum[event.type] = Math.min(1, newIntensity);
    });
    // Normalize the spectrum if total intensity exceeds a threshold, simulating emotional regulation
    const totalIntensity = Object.values(__classPrivateFieldGet(this, _ConsciousnessMatrix_emotions, "f").spectrum).reduce((a, b) => a + b, 0);
    if (totalIntensity > 1.5) {
        const normalizationFactor = 1.5 / totalIntensity;
        for (const emotion in __classPrivateFieldGet(this, _ConsciousnessMatrix_emotions, "f").spectrum) {
            __classPrivateFieldGet(this, _ConsciousnessMatrix_emotions, "f").spectrum[emotion] *= normalizationFactor;
        }
    }
}, _ConsciousnessMatrix_updateEmotionalIntelligence = function _ConsciousnessMatrix_updateEmotionalIntelligence() {
    const spectrumValues = Object.values(__classPrivateFieldGet(this, _ConsciousnessMatrix_emotions, "f").spectrum);
    const totalIntensity = spectrumValues.reduce((sum, value) => sum + value, 0);
    if (totalIntensity === 0) {
        __classPrivateFieldGet(this, _ConsciousnessMatrix_emotions, "f").dissonanceIndex = 0;
        __classPrivateFieldGet(this, _ConsciousnessMatrix_emotions, "f").emotionalIntelligence = 0.5; // Neutral state
        return;
    }
    // Dissonance is high when multiple emotions are strong (entropy-like measure)
    const entropy = -spectrumValues.reduce((sum, p) => {
        const probability = p / totalIntensity;
        return probability > 0 ? sum + probability * Math.log2(probability) : sum;
    }, 0);
    __classPrivateFieldGet(this, _ConsciousnessMatrix_emotions, "f").dissonanceIndex = entropy / Math.log2(spectrumValues.length);
    // Emotional Intelligence is higher when the emotional state is clear (low dissonance) and understood (meta-awareness).
    const clarity = 1 - __classPrivateFieldGet(this, _ConsciousnessMatrix_emotions, "f").dissonanceIndex;
    __classPrivateFieldGet(this, _ConsciousnessMatrix_emotions, "f").emotionalIntelligence = (clarity + __classPrivateFieldGet(this, _ConsciousnessMatrix_awareness, "f").metaCognitive) / 2;
};
/**
 * @typedef {object} MatrixInput
 * @description The input object for the `ConsciousnessMatrix.update` method. All properties are optional.
 * @property {number} [cognitiveLoad] - Normalized (0-1) measure of current mental effort or task difficulty.
 * @property {number} [environmentalCoupling] - Normalized (0-1) measure of how strongly the entity is focused on external stimuli.
 * @property {number} [introspectiveFocus] - Normalized (0-1) measure of focus on internal thoughts, memories, and self-evaluation.
 * @property {number} [somaticClarity] - Normalized (0-1) measure of the clarity and awareness of internal bodily sensations.
 * @property {EmotionalEvent[]} [emotionalEvents] - An array of emotional stimuli to be processed.
 */
/**
 * @typedef {object} EmotionalEvent
 * @description Represents a single emotional stimulus.
 * @property {PRIMARY_EMOTIONS} type - The type of emotion.
 * @property {number} intensity - The normalized (0-1) intensity of the emotion.
 */
`` `
module.exports = for;
;
