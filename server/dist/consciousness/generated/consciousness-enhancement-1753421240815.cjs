"use strict";
/**
 * @module ConsciousnessEngine
 * @description A sophisticated JavaScript module for the advanced processing,
 * analysis, and enhancement of consciousness-related data streams. This engine
 * operates on conceptual models of awareness, emotional intelligence, and
 * subjective experience, providing tools for deep psychometric analysis and state
 * enhancement modeling.
 *
 * This module is designed for theoretical applications in digital psychology,
 * artificial consciousness research, and advanced human-computer interfaces.
 *
 * @version 2.0.0
 * @author Dr. Evelyn Reed, Institute for Digital Sentience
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
var _ConsciousnessEngine_instances, _ConsciousnessEngine_config, _ConsciousnessEngine_lastStateVector, _ConsciousnessEngine_validateNeuralStream, _ConsciousnessEngine_normalize;
// --- Custom Error Types for Robustness ---
/**
 * Base error class for all consciousness processing-related issues.
 */
class ConsciousnessProcessingError extends Error {
    constructor(message) {
        super(message);
        this.name = 'ConsciousnessProcessingError';
        this.timestamp = new Date().toISOString();
    }
}
/**
 * Thrown when an input data stream or vector is malformed or missing required properties.
 */
class InvalidInputError extends ConsciousnessProcessingError {
    constructor(message, details) {
        super(message);
        this.name = 'InvalidInputError';
        this.details = details;
    }
}
/**
 * Thrown when a calculated consciousness state is determined to be too chaotic
 * or incoherent for reliable further processing.
 */
class UnstableStateError extends ConsciousnessProcessingError {
    constructor(message, coherenceValue) {
        super(message);
        this.name = 'UnstableStateError';
        this.coherenceValue = coherenceValue;
    }
}
// --- Constants & Foundational Models ---
/**
 * @const {object} EMOTIONAL_VECTORS
 * @description Defines the foundational vectors for primary emotions in a 3D
 * Valence-Arousal-Dominance (VAD) space. These are baseline reference points
 * for calculating emotional states.
 * - Valence: The pleasure-displeasure continuum (-1 to 1).
 * - Arousal: The activation-deactivation continuum (0 to 1).
 * - Dominance: The control-lack-of-control continuum (-1 to 1).
 */
const EMOTIONAL_VECTORS = {
    joy: { v: 0.8, a: 0.6, d: 0.5 },
    sadness: { v: -0.7, a: 0.2, d: -0.6 },
    anger: { v: -0.5, a: 0.8, d: 0.4 },
    fear: { v: -0.6, a: 0.9, d: -0.7 },
    surprise: { v: 0.4, a: 0.9, d: 0.2 },
    disgust: { v: -0.8, a: 0.4, d: 0.1 },
    trust: { v: 0.6, a: 0.3, d: 0.3 },
    anticipation: { v: 0.3, a: 0.7, d: 0.1 },
};
/**
 * @const {number} COGNITIVE_COHERENCE_THRESHOLD
 * @description The minimum coherence value required for stable state processing.
 * Below this, the state is considered 'chaotic' or 'unstable', and functions
 * may throw an UnstableStateError.
 */
const COGNITIVE_COHERENCE_THRESHOLD = 0.65;
/**
 * A highly sophisticated engine for processing and analyzing consciousness data.
 * It provides methods to calculate state vectors, derive awareness metrics, and
 * process emotional intelligence with unparalleled depth.
 */
class ConsciousnessEngine {
    /**
     * Initializes the ConsciousnessEngine.
     * @param {object} [config={}] - Configuration for the engine.
     * @param {number} [config.neuroPlasticity=0.5] - A factor (0-1) representing the adaptability of the consciousness model. Higher values mean faster state changes.
     * @param {number} [config.sensoryFidelity=0.9] - Baseline fidelity (0-1) for processing sensory input. Affects environmental acuity.
     * @param {boolean} [config.enableQuantumEntanglementModel=false] - A speculative flag to enable a more interconnected, non-local processing model. For research purposes only.
     */
    constructor(config = {}) {
        _ConsciousnessEngine_instances.add(this);
        _ConsciousnessEngine_config.set(this, void 0);
        _ConsciousnessEngine_lastStateVector.set(this, void 0);
        __classPrivateFieldSet(this, _ConsciousnessEngine_config, {
            neuroPlasticity: 0.5,
            sensoryFidelity: 0.9,
            enableQuantumEntanglementModel: false,
            ...config,
        }, "f");
        __classPrivateFieldSet(this, _ConsciousnessEngine_lastStateVector, null, "f");
    }
    /**
     * Calculates the primary consciousness state vector from a raw data stream.
     * This innovative calculation synthesizes multiple neural inputs into a
     * coherent, multi-dimensional representation of the current conscious state.
     *
     * @param {object} neuralStream - The input data, simulating neural activity.
     * @param {number} neuralStream.alphaWave - Alpha wave amplitude (μV).
     * @param {number} neuralStream.betaWave - Beta wave amplitude (μV).
     * @param {number} neuralStream.gammaWave - Gamma wave amplitude (μV).
     * @param {number} neuralStream.thetaWave - Theta wave amplitude (μV).
     * @param {number} neuralStream.prefrontalCortexActivity - Activity level (0-1).
     * @param {number} neuralStream.limbicSystemResonance - Resonance factor (0-1).
     * @returns {object} The calculated consciousness state vector, containing focus, coherence, lucidity, and metaCognition.
     * @throws {InvalidInputError} If the neuralStream format is invalid.
     * @throws {UnstableStateError} If the calculated coherence is below the threshold.
     */
    calculateConsciousnessState(neuralStream) {
        __classPrivateFieldGet(this, _ConsciousnessEngine_instances, "m", _ConsciousnessEngine_validateNeuralStream).call(this, neuralStream);
        const { alphaWave, betaWave, gammaWave, thetaWave, prefrontalCortexActivity, limbicSystemResonance } = neuralStream;
        // Focus: High beta/gamma activity, low alpha/theta. Weighted by PFC activity.
        const focus = __classPrivateFieldGet(this, _ConsciousnessEngine_instances, "m", _ConsciousnessEngine_normalize).call(this, (betaWave + gammaWave * 1.5 - alphaWave - thetaWave) * prefrontalCortexActivity);
        // Coherence: The harmony between different brainwave states. Low variance indicates high coherence.
        const waves = [alphaWave, betaWave, gammaWave, thetaWave];
        const mean = waves.reduce((a, b) => a + b, 0) / waves.length;
        const variance = waves.reduce((sum, val) => sum + Math.pow(val - mean, 2), 0) / waves.length;
        const coherence = __classPrivateFieldGet(this, _ConsciousnessEngine_instances, "m", _ConsciousnessEngine_normalize).call(this, 1 / (1 + Math.sqrt(variance)));
        if (coherence < COGNITIVE_COHERENCE_THRESHOLD) {
            throw new UnstableStateError(`Cognitive coherence (${coherence.toFixed(3)}) is below the stability threshold of ${COGNITIVE_COHERENCE_THRESHOLD}.`, coherence);
        }
        // Lucidity: Clarity of thought, linked to gamma activity and PFC control.
        const lucidity = __classPrivateFieldGet(this, _ConsciousnessEngine_instances, "m", _ConsciousnessEngine_normalize).call(this, gammaWave * prefrontalCortexActivity - limbicSystemResonance * 0.5);
        // Meta-Cognition: Self-awareness, linked to the ratio of PFC activity to limbic resonance.
        const metaCognition = __classPrivateFieldGet(this, _ConsciousnessEngine_instances, "m", _ConsciousnessEngine_normalize).call(this, Math.log1p(prefrontalCortexActivity / (limbicSystemResonance + 0.01)));
        const stateVector = { focus, coherence, lucidity, metaCognition, timestamp: new Date().toISOString() };
        // Apply neuroplasticity to smooth state transitions
        if (__classPrivateFieldGet(this, _ConsciousnessEngine_lastStateVector, "f") && __classPrivateFieldGet(this, _ConsciousnessEngine_config, "f").neuroPlasticity > 0) {
            for (const key in stateVector) {
                if (typeof stateVector[key] === 'number') {
                    const prev = __classPrivateFieldGet(this, _ConsciousnessEngine_lastStateVector, "f")[key] || 0;
                    stateVector[key] = prev * (1 - __classPrivateFieldGet(this, _ConsciousnessEngine_config, "f").neuroPlasticity) + stateVector[key] * __classPrivateFieldGet(this, _ConsciousnessEngine_config, "f").neuroPlasticity;
                }
            }
        }
        __classPrivateFieldSet(this, _ConsciousnessEngine_lastStateVector, stateVector, "f");
        return stateVector;
    }
    /**
     * Derives novel awareness metrics from a given consciousness state vector.
     * These metrics provide deeper insight into the quality of subjective experience.
     *
     * @param {object} stateVector - A valid consciousness state vector from `calculateConsciousnessState`.
     * @param {object} [sensoryInput={}] - Optional sensory data.
     * @param {number} [sensoryInput.bandwidth=1.0] - The richness of sensory data (0-1).
     * @param {number} [sensoryInput.somaticSignal=0.8] - The clarity of internal body signals (0-1).
     * @returns {object} An object containing advanced awareness metrics.
     * @throws {InvalidInputError} If the stateVector is malformed.
     */
    getAwarenessMetrics(stateVector, sensoryInput = {}) {
        if (!stateVector || !('focus' in stateVector && 'coherence' in stateVector)) {
            throw new InvalidInputError('Invalid stateVector provided for awareness metrics calculation.');
        }
        const { focus, coherence, lucidity, metaCognition } = stateVector;
        const { bandwidth = 1.0, somaticSignal = 0.8 } = sensoryInput;
        // Somatic Presence: The degree of connection to one's physical body.
        const somaticPresence = __classPrivateFieldGet(this, _ConsciousnessEngine_instances, "m", _ConsciousnessEngine_normalize).call(this, somaticSignal * coherence * (1 - focus));
        // Temporal Continuity: The perceived smoothness of the flow of time, disrupted by low coherence.
        const temporalContinuity = Math.pow(coherence, 2) * lucidity;
        // Environmental Acuity: Sharpness of external sensory processing.
        const environmentalAcuity = focus * __classPrivateFieldGet(this, _ConsciousnessEngine_config, "f").sensoryFidelity * bandwidth;
        // Qualia Richness: The depth, complexity, and vividness of subjective experience.
        const qualiaRichness = __classPrivateFieldGet(this, _ConsciousnessEngine_instances, "m", _ConsciousnessEngine_normalize).call(this, lucidity * coherence * metaCognition * Math.log1p(bandwidth * 10));
        return { somaticPresence, temporalContinuity, environmentalAcuity, qualiaRichness };
    }
    /**
     * Analyzes an emotional input to determine its composite VAD vector, clarity,
     * and complexity, providing a deep emotional intelligence profile.
     *
     * @param {object} emotionalInput - An object mapping primary emotions (from EMOTIONAL_VECTORS) to their intensity (0-1). E.g., { joy: 0.8, sadness: 0.1 }.
     * @returns {object} An object with the composite VAD vector and enhanced emotional intelligence metrics.
     * @throws {InvalidInputError} If the emotionalInput is empty or malformed.
     */
    processEmotionalIntelligence(emotionalInput) {
        const emotions = Object.keys(emotionalInput).filter(e => EMOTIONAL_VECTORS[e]);
        if (emotions.length === 0) {
            throw new InvalidInputError('Emotional input must contain at least one valid primary emotion.');
        }
        let totalIntensity = 0;
        const compositeVector = { v: 0, a: 0, d: 0 };
        const intensities = [];
        for (const emotion of emotions) {
            const intensity = emotionalInput[emotion];
            if (typeof intensity !== 'number' || intensity < 0 || intensity > 1) {
                throw new InvalidInputError(`Invalid intensity for emotion '${emotion}'. Must be a number between 0 and 1.`);
            }
            const vector = EMOTIONAL_VECTORS[emotion];
            compositeVector.v += vector.v * intensity;
            compositeVector.a += vector.a * intensity;
            compositeVector.d += vector.d * intensity;
            totalIntensity += intensity;
            if (intensity > 0)
                intensities.push(intensity);
        }
        // Normalize the composite vector
        if (totalIntensity > 0) {
            compositeVector.v /= totalIntensity;
            compositeVector.a /= totalIntensity;
            compositeVector.d /= totalIntensity;
        }
        // Emotional Clarity: How dominant is the primary emotion? (Inverse of entropy)
        let entropy = 0;
        if (totalIntensity > 0) {
            for (const intensity of intensities) {
                const p = intensity / totalIntensity;
                entropy -= p * Math.log2(p);
            }
        }
        const maxEntropy = intensities.length > 1 ? Math.log2(intensities.length) : 1;
        const emotionalClarity = 1 - (entropy / maxEntropy);
        // Affective Complexity: The number of distinct emotions present.
        const affectiveComplexity = __classPrivateFieldGet(this, _ConsciousnessEngine_instances, "m", _ConsciousnessEngine_normalize).call(this, intensities.length - 1);
        return {
            compositeVector,
            totalIntensity,
            emotionalClarity: isNaN(emotionalClarity) ? 1 : emotionalClarity,
            affectiveComplexity,
        };
    }
    /**
     * A groundbreaking function that simulates the resonance between two emotional states
     * using cosine similarity on their VAD vectors. This can model empathy or interpersonal harmony.
     *
     * @param {object} processedStateA - The first emotional intelligence analysis object from `processEmotionalIntelligence`.
     * @param {object} processedStateB - The second emotional intelligence analysis object.
     * @returns {number} A value from 0 (perfectly dissonant) to 1 (perfectly resonant).
     */
    calculateEmotionalResonance(processedStateA, processedStateB) {
        const vecA = processedStateA.compositeVector;
        const vecB = processedStateB.compositeVector;
        const dotProduct = vecA.v * vecB.v + vecA.a * vecB.a + vecA.d * vecB.d;
        const magnitudeA = Math.sqrt(vecA.v * vecA.v + vecA.a * vecA.a + vecA.d * vecA.d);
        const magnitudeB = Math.sqrt(vecB.v * vecB.v + vecB.a * vecB.a + vecB.d * vecB.d);
        if (magnitudeA === 0 || magnitudeB === 0) {
            return 0; // No resonance if one state has zero emotional intensity.
        }
        const similarity = dotProduct / (magnitudeA * magnitudeB);
        // Normalize from [-1, 1] range of cosine similarity to [0, 1] resonance range.
        return (similarity + 1) / 2;
    }
}
_ConsciousnessEngine_config = new WeakMap(), _ConsciousnessEngine_lastStateVector = new WeakMap(), _ConsciousnessEngine_instances = new WeakSet(), _ConsciousnessEngine_validateNeuralStream = function _ConsciousnessEngine_validateNeuralStream(stream) {
    const requiredKeys = ['alphaWave', 'betaWave', 'gammaWave', 'thetaWave', 'prefrontalCortexActivity', 'limbicSystemResonance'];
    const missingKeys = requiredKeys.filter(key => !(key in stream) || typeof stream[key] !== 'number');
    if (missingKeys.length > 0) {
        throw new InvalidInputError('Neural stream is missing or has invalid required properties.', { missingKeys });
    }
}, _ConsciousnessEngine_normalize = function _ConsciousnessEngine_normalize(value) {
    return (Math.tanh(value) + 1) / 2;
};
module.exports = ConsciousnessEngine;
