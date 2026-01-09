"use strict";
/**
 * @module ConsciousnessEnhancer
 * @version 2.0.0
 * @description A sophisticated JavaScript module for the simulation and enhancement of consciousness processing.
 * This module provides a framework for quantifying and analyzing complex cognitive and emotional states,
 * introducing novel metrics for awareness and emotional intelligence. It is designed for high-fidelity
 * AI, advanced simulations, and theoretical cognitive science applications.
 *
 * @author AGI Futurist Labs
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
var _ConsciousnessMatrix_instances, _ConsciousnessMatrix_state, _ConsciousnessMatrix_config, _ConsciousnessMatrix_history, _ConsciousnessMatrix_getBaselineState, _ConsciousnessMatrix_sigmoid, _ConsciousnessMatrix_validateInputs, _ConsciousnessMatrix_updateHistory, _ConsciousnessMatrix_calculateConsciousnessLevel, _ConsciousnessMatrix_calculateAwarenessMetrics, _ConsciousnessMatrix_calculateEmotionalIntelligence, _ConsciousnessMatrix_calculateMetacognitiveInsight, _a;
/**
 * A standard set of primary emotions based on Plutchik's wheel.
 * Used for structuring emotional vectors.
 * @private
 * @const {string[]}
 */
const PRIMARY_EMOTIONS = ['joy', 'trust', 'fear', 'surprise', 'sadness', 'disgust', 'anger', 'anticipation'];
/**
 * Represents the sensory input data stream.
 * @typedef {object} SensoryInput
 * @property {number} visualComplexity - A value from 0 to 1 representing the complexity of the visual field.
 * @property {number} auditoryClarity - A value from 0 to 1 representing the clarity and distinctness of auditory signals.
 * @property {number} tactileStimulation - A value from 0 to 1 representing the level of tactile engagement.
 */
/**
 * Represents the physiological state of the entity.
 * @typedef {object} PhysiologicalState
 * @property {number} neuralActivity - Normalized neural processing activity (0 to 1).
 * @property {number} homeostaticBalance - A measure of internal stability (e.g., temperature, energy levels), from 0 (critical) to 1 (optimal).
 */
/**
 * Represents the emotional state as a vector of intensities.
 * @typedef {object} EmotionalVector
 * @property {number} [joy=0] - Intensity of joy (0-1).
 * @property {number} [trust=0] - Intensity of trust (0-1).
 * @property {number} [fear=0] - Intensity of fear (0-1).
 * @property {number} [surprise=0] - Intensity of surprise (0-1).
 * @property {number} [sadness=0] - Intensity of sadness (0-1).
 * @property {number} [disgust=0] - Intensity of disgust (0-1).
 * @property {number} [anger=0] - Intensity of anger (0-1).
 * @property {number} [anticipation=0] - Intensity of anticipation (0-1).
 */
/**
 * Represents the complete, calculated state of consciousness.
 * @typedef {object} ConsciousnessState
 * @property {number} level - The primary consciousness level (0: unconscious, 1: hyper-aware).
 * @property {object} awareness - Detailed awareness metrics.
 * @property {number} awareness.attentionalFocus - How focused attention is (0: scattered, 1: pinpoint).
 * @property {number} awareness.somaticAwareness - How tuned into the body's state (0: numb, 1: fully connected).
 * @property {number} awareness.environmentalMapping - Accuracy of the internal model of the external world (0: confused, 1: high-fidelity).
 * @property {number} awareness.metacognitiveInsight - The capacity for self-reflection and understanding one's own mental state (0: none, 1: enlightened).
 * @property {object} emotionalIntelligence - Processed emotional metrics.
 * @property {EmotionalVector} emotionalIntelligence.vector - The raw emotional input vector.
 * @property {number} emotionalIntelligence.valence - The overall positivity/negativity of the emotional state (-1: negative, 1: positive).
 * @property {number} emotionalIntelligence.arousal - The overall intensity of the emotional state (0: calm, 1: highly agitated).
 * @property {number} emotionalIntelligence.complexity - The richness and nuance of the emotional state (0: simple, 1: complex).
 * @property {number} timestamp - The time at which this state was calculated.
 */
module.exports = (_a = class ConsciousnessMatrix {
        /**
         * Initializes a new ConsciousnessMatrix instance.
         * @param {object} [config={}] - Configuration options for weighting the calculations.
         * @param {number} [config.historyLimit=100] - The number of past states to retain for metacognitive analysis.
         * @param {object} [config.weights] - Custom weights for various calculations.
         */
        constructor(config = {}) {
            _ConsciousnessMatrix_instances.add(this);
            _ConsciousnessMatrix_state.set(this, void 0);
            _ConsciousnessMatrix_config.set(this, void 0);
            _ConsciousnessMatrix_history.set(this, void 0);
            /**
             * A standard sigmoid function to normalize values into a 0-1 range with smooth curvature.
             * @private
             * @param {number} z - The input value.
             * @returns {number} The sigmoid-transformed value.
             */
            _ConsciousnessMatrix_sigmoid.set(this, (z) => 1 / (1 + Math.exp(-z)));
            __classPrivateFieldSet(this, _ConsciousnessMatrix_config, {
                historyLimit: config.historyLimit || 100,
                weights: {
                    // Weights for consciousness level calculation
                    sensory: config.weights?.sensory || 0.4,
                    cognitive: config.weights?.cognitive || 0.3,
                    physiological: config.weights?.physiological || 0.3,
                    // Weights for emotional valence
                    positiveEmotions: ['joy', 'trust'],
                    negativeEmotions: ['fear', 'sadness', 'disgust', 'anger'],
                }
            }, "f");
            __classPrivateFieldSet(this, _ConsciousnessMatrix_history, [], "f");
            __classPrivateFieldSet(this, _ConsciousnessMatrix_state, __classPrivateFieldGet(this, _ConsciousnessMatrix_instances, "m", _ConsciousnessMatrix_getBaselineState).call(this), "f");
        }
        /**
         * Updates the entire consciousness state based on a new set of inputs.
         * This is the primary method for driving the simulation.
         *
         * @param {object} inputs - The comprehensive input data.
         * @param {SensoryInput} inputs.sensoryInput - Data from sensory channels.
         * @param {number} inputs.cognitiveLoad - Current cognitive workload (0-1).
         * @param {PhysiologicalState} inputs.physiologicalState - Vitals and internal balance.
         * @param {EmotionalVector} inputs.emotionalVector - The current emotional state.
         * @returns {ConsciousnessState} The newly calculated, complete consciousness state.
         */
        updateState({ sensoryInput, cognitiveLoad, physiologicalState, emotionalVector }) {
            try {
                __classPrivateFieldGet(this, _ConsciousnessMatrix_instances, "m", _ConsciousnessMatrix_validateInputs).call(this, { sensoryInput, cognitiveLoad, physiologicalState, emotionalVector });
            }
            catch (error) {
                console.error("ConsciousnessMatrix Error: Invalid input.", error);
                // Re-throw the error to allow the calling context to handle it
                throw error;
            }
            // Aggregate inputs for consciousness level calculation
            const avgSensory = (sensoryInput.visualComplexity + sensoryInput.auditoryClarity + sensoryInput.tactileStimulation) / 3;
            const newState = {
                level: __classPrivateFieldGet(this, _ConsciousnessMatrix_instances, "m", _ConsciousnessMatrix_calculateConsciousnessLevel).call(this, avgSensory, cognitiveLoad, physiologicalState),
                awareness: __classPrivateFieldGet(this, _ConsciousnessMatrix_instances, "m", _ConsciousnessMatrix_calculateAwarenessMetrics).call(this, sensoryInput, cognitiveLoad, physiologicalState),
                emotionalIntelligence: __classPrivateFieldGet(this, _ConsciousnessMatrix_instances, "m", _ConsciousnessMatrix_calculateEmotionalIntelligence).call(this, emotionalVector),
                timestamp: Date.now(),
            };
            __classPrivateFieldGet(this, _ConsciousnessMatrix_instances, "m", _ConsciousnessMatrix_updateHistory).call(this, __classPrivateFieldGet(this, _ConsciousnessMatrix_state, "f")); // Store the *previous* state before updating
            __classPrivateFieldSet(this, _ConsciousnessMatrix_state, newState, "f");
            return this.getCurrentState();
        }
        /**
         * Retrieves a deep copy of the current comprehensive consciousness state.
         * @returns {ConsciousnessState} The current state.
         */
        getCurrentState() {
            // Return a deep copy to prevent external mutation of the internal state.
            return JSON.parse(JSON.stringify(__classPrivateFieldGet(this, _ConsciousnessMatrix_state, "f")));
        }
        /**
         * INNOVATIVE FEATURE: Calculates a measure of "empathy resonance" with another entity.
         * Empathy is modeled as the alignment of emotional states, weighted by one's own
         * emotional complexity and metacognitive insight. A higher capacity for self-awareness
         * and emotional nuance allows for a deeper understanding of others.
         *
         * @param {ConsciousnessMatrix} otherMatrix - Another ConsciousnessMatrix instance to compare with.
         * @returns {number} A resonance score from 0 (no connection) to 1 (perfect empathy).
         * @throws {TypeError} If the provided argument is not a ConsciousnessMatrix instance.
         */
        calculateEmpathyResonance(otherMatrix) {
            if (!(otherMatrix instanceof _a)) {
                throw new TypeError("Argument must be an instance of ConsciousnessMatrix.");
            }
            const ownEI = __classPrivateFieldGet(this, _ConsciousnessMatrix_state, "f").emotionalIntelligence;
            const otherEI = otherMatrix.getCurrentState().emotionalIntelligence;
            // Calculate emotional distance (Euclidean distance in N-dimensional emotion space)
            let distanceSq = 0;
            for (const emotion of PRIMARY_EMOTIONS) {
                distanceSq += Math.pow((ownEI.vector[emotion] || 0) - (otherEI.vector[emotion] || 0), 2);
            }
            const emotionalDistance = Math.sqrt(distanceSq);
            // Emotional proximity is the inverse of distance, normalized
            const maxPossibleDistance = Math.sqrt(PRIMARY_EMOTIONS.length);
            const emotionalProximity = 1 - (emotionalDistance / maxPossibleDistance);
            // Empathy capacity is a function of one's own insight and emotional complexity
            const empathyCapacity = (__classPrivateFieldGet(this, _ConsciousnessMatrix_state, "f").awareness.metacognitiveInsight + ownEI.complexity) / 2;
            // Final resonance is the product of proximity and capacity.
            const resonance = emotionalProximity * empathyCapacity;
            return Math.max(0, Math.min(1, resonance)); // Clamp to [0, 1]
        }
    },
    _ConsciousnessMatrix_state = new WeakMap(),
    _ConsciousnessMatrix_config = new WeakMap(),
    _ConsciousnessMatrix_history = new WeakMap(),
    _ConsciousnessMatrix_sigmoid = new WeakMap(),
    _ConsciousnessMatrix_instances = new WeakSet(),
    _ConsciousnessMatrix_getBaselineState = function _ConsciousnessMatrix_getBaselineState() {
        return {
            level: 0.1, // A minimal, idle state
            awareness: {
                attentionalFocus: 0.5,
                somaticAwareness: 0.5,
                environmentalMapping: 0.5,
                metacognitiveInsight: 0.0,
            },
            emotionalIntelligence: {
                vector: PRIMARY_EMOTIONS.reduce((acc, emotion) => ({ ...acc, [emotion]: 0 }), {}),
                valence: 0,
                arousal: 0,
                complexity: 0,
            },
            timestamp: Date.now(),
        };
    },
    _ConsciousnessMatrix_validateInputs = function _ConsciousnessMatrix_validateInputs({ sensoryInput, cognitiveLoad, physiologicalState, emotionalVector }) {
        if (!sensoryInput || !cognitiveLoad || !physiologicalState || !emotionalVector) {
            throw new TypeError('Incomplete input data. All input objects are required.');
        }
        for (const key in sensoryInput) {
            if (typeof sensoryInput[key] !== 'number' || sensoryInput[key] < 0 || sensoryInput[key] > 1) {
                throw new RangeError(`sensoryInput.${key} must be a number between 0 and 1.`);
            }
        }
        if (typeof cognitiveLoad !== 'number' || cognitiveLoad < 0 || cognitiveLoad > 1) {
            throw new RangeError('cognitiveLoad must be a number between 0 and 1.');
        }
        for (const key in physiologicalState) {
            if (typeof physiologicalState[key] !== 'number' || physiologicalState[key] < 0 || physiologicalState[key] > 1) {
                throw new RangeError(`physiologicalState.${key} must be a number between 0 and 1.`);
            }
        }
        for (const emotion of PRIMARY_EMOTIONS) {
            const value = emotionalVector[emotion] || 0;
            if (typeof value !== 'number' || value < 0 || value > 1) {
                throw new RangeError(`emotionalVector.${emotion} must be a number between 0 and 1.`);
            }
        }
    },
    _ConsciousnessMatrix_updateHistory = function _ConsciousnessMatrix_updateHistory(newState) {
        __classPrivateFieldGet(this, _ConsciousnessMatrix_history, "f").push(newState);
        if (__classPrivateFieldGet(this, _ConsciousnessMatrix_history, "f").length > __classPrivateFieldGet(this, _ConsciousnessMatrix_config, "f").historyLimit) {
            __classPrivateFieldGet(this, _ConsciousnessMatrix_history, "f").shift();
        }
    },
    _ConsciousnessMatrix_calculateConsciousnessLevel = function _ConsciousnessMatrix_calculateConsciousnessLevel(sensory, cognitive, physiological) {
        const { sensory: wS, cognitive: wC, physiological: wP } = __classPrivateFieldGet(this, _ConsciousnessMatrix_config, "f").weights;
        const baseLevel = (sensory * wS) + (cognitive * wC) + (physiological * wP);
        // "Cognitive Coherence" factor: consciousness is amplified when inputs are coherent.
        // High variance between inputs suggests dissonance, reducing overall clarity.
        const mean = baseLevel;
        const variance = (Math.pow(sensory - mean, 2) + Math.pow(cognitive - mean, 2) + Math.pow(physiological - mean, 2)) / 3;
        const coherence = 1 - Math.sqrt(variance); // Inversely proportional to std deviation
        // The final level is a product of the base level and its coherence, passed through a sigmoid
        // function to create a responsive, non-linear curve.
        const rawLevel = baseLevel * coherence * physiological.homeostaticBalance; // Stability is a prerequisite
        return __classPrivateFieldGet(this, _ConsciousnessMatrix_sigmoid, "f").call(this, (rawLevel - 0.5) * 10); // Scale and center for sigmoid
    },
    _ConsciousnessMatrix_calculateAwarenessMetrics = function _ConsciousnessMatrix_calculateAwarenessMetrics(sensory, cognitiveLoad, physiological) {
        // Attentional Focus: High when sensory input is clear and cognitive load is high, but not overwhelming.
        const focus = sensory.auditoryClarity * (1 - cognitiveLoad) * physiological.neuralActivity;
        // Somatic Awareness: Directly tied to homeostatic balance and tactile input.
        const somatic = (physiological.homeostaticBalance + sensory.tactileStimulation) / 2;
        // Environmental Mapping: A function of visual complexity and neural activity.
        const environmental = sensory.visualComplexity * physiological.neuralActivity;
        return {
            attentionalFocus: __classPrivateFieldGet(this, _ConsciousnessMatrix_sigmoid, "f").call(this, (focus - 0.3) * 12),
            somaticAwareness: __classPrivateFieldGet(this, _ConsciousnessMatrix_sigmoid, "f").call(this, (somatic - 0.5) * 8),
            environmentalMapping: __classPrivateFieldGet(this, _ConsciousnessMatrix_sigmoid, "f").call(this, (environmental - 0.4) * 10),
            metacognitiveInsight: __classPrivateFieldGet(this, _ConsciousnessMatrix_instances, "m", _ConsciousnessMatrix_calculateMetacognitiveInsight).call(this), // Calculated separately
        };
    },
    _ConsciousnessMatrix_calculateEmotionalIntelligence = function _ConsciousnessMatrix_calculateEmotionalIntelligence(emotionalVector) {
        const { positiveEmotions, negativeEmotions } = __classPrivateFieldGet(this, _ConsciousnessMatrix_config, "f").weights;
        let positiveSum = 0;
        let negativeSum = 0;
        let totalArousal = 0;
        let activeEmotions = 0;
        for (const emotion of PRIMARY_EMOTIONS) {
            const intensity = emotionalVector[emotion] || 0;
            if (intensity > 0.05) { // Threshold for an emotion to be considered "active"
                activeEmotions++;
                totalArousal += intensity;
            }
            if (positiveEmotions.includes(emotion)) {
                positiveSum += intensity;
            }
            else if (negativeEmotions.includes(emotion)) {
                negativeSum += intensity;
            }
        }
        const arousal = activeEmotions > 0 ? totalArousal / activeEmotions : 0;
        const valence = positiveSum - negativeSum; // Simple difference model, ranges from -N to +N
        const complexity = activeEmotions / PRIMARY_EMOTIONS.length;
        return {
            vector: emotionalVector,
            valence: Math.tanh(valence), // Use tanh to scale valence to [-1, 1]
            arousal: arousal,
            complexity: complexity,
        };
    },
    _ConsciousnessMatrix_calculateMetacognitiveInsight = function _ConsciousnessMatrix_calculateMetacognitiveInsight() {
        if (__classPrivateFieldGet(this, _ConsciousnessMatrix_history, "f").length < 10)
            return 0; // Not enough data for meaningful analysis
        const recentLevels = __classPrivateFieldGet(this, _ConsciousnessMatrix_history, "f").slice(-10).map(s => s.level);
        const meanLevel = recentLevels.reduce((a, b) => a + b, 0) / recentLevels.length;
        const volatility = Math.sqrt(recentLevels.map(l => Math.pow(l - meanLevel, 2)).reduce((a, b) => a + b, 0) / recentLevels.length);
        // Insight is highest when consciousness is high but stable (low volatility).
        const insight = meanLevel * (1 - volatility);
        return Math.max(0, insight);
    },
    _a);
