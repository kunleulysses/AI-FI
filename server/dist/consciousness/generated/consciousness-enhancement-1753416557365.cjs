"use strict";
/**
 * @module ConsciousnessEnhancer
 * @version 2.0.0
 * @description A sophisticated JavaScript module for the advanced processing, analysis,
 * and enhancement of consciousness-related data streams. This module introduces novel
 * metrics for awareness and emotional intelligence, operating on a conceptual model of
 * cognitive and sensory inputs. It is designed for high-performance, real-time
 * applications in simulated cognitive architectures or advanced wellness applications.
 *
 * @author AGI Collective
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
var _ConsciousnessProcessor_instances, _ConsciousnessProcessor_config, _ConsciousnessProcessor_neuroplasticityWeights, _ConsciousnessProcessor_normalize, _ConsciousnessProcessor_sigmoid, _ConsciousnessProcessor_updateNeuroplasticity, _a;
/**
 * Custom error class for module-specific issues.
 * This allows for more precise error handling by consumers of the module.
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
 * Defines the spectrum of consciousness states.
 * These are qualitative labels assigned based on quantitative analysis.
 * @readonly
 * @enum {string}
 */
const CONSCIOUSNESS_STATES = {
    DEEP_SLEEP: 'Deep Sleep (Non-REM)',
    DREAMING: 'Dreaming (REM)',
    HYPNAGOGIC: 'Hypnagogic State',
    WAKING_REST: 'Waking Rest',
    FOCUSED_AWARENESS: 'Focused Awareness',
    FLOW_STATE: 'Flow State',
    HEIGHTENED_CONSCIOUSNESS: 'Heightened Consciousness (Peak Experience)',
    DISSOCIATED: 'Dissociated State',
};
module.exports.CONSCIOUSNESS_STATES = CONSCIOUSNESS_STATES;
/**
 * Core class for processing and enhancing consciousness data.
 * It maintains an internal state, including neuroplasticity weights,
 * allowing it to adapt and refine its calculations over time.
 */
module.exports = (_a = class ConsciousnessProcessor {
        /**
         * Initializes the ConsciousnessProcessor.
         * @param {object} [config={}] - Configuration options.
         * @param {number} [config.learningRate=0.01] - The rate at which neuroplasticity weights adapt. Must be between 0 and 1.
         * @param {object} [config.initialWeights] - Optional initial weights for the model.
         * @param {number} [config.initialWeights.cognitive=1.0] - Weight for cognitive load.
         * @param {number} [config.initialWeights.sensory=1.0] - Weight for sensory input clarity.
         * @param {number} [config.initialWeights.internal=1.2] - Weight for internal focus (metacognition).
         */
        constructor(config = {}) {
            _ConsciousnessProcessor_instances.add(this);
            _ConsciousnessProcessor_config.set(this, void 0);
            _ConsciousnessProcessor_neuroplasticityWeights.set(this, void 0);
            /**
             * A sigmoid function to create non-linear transitions between states.
             * @private
             * @param {number} x - The input value.
             * @returns {number} The output value between 0 and 1.
             */
            _ConsciousnessProcessor_sigmoid.set(this, (x) => 1 / (1 + Math.exp(-x)));
            __classPrivateFieldSet(this, _ConsciousnessProcessor_config, {
                learningRate: 0.01,
                ...config,
            }, "f");
            if (typeof __classPrivateFieldGet(this, _ConsciousnessProcessor_config, "f").learningRate !== 'number' || __classPrivateFieldGet(this, _ConsciousnessProcessor_config, "f").learningRate < 0 || __classPrivateFieldGet(this, _ConsciousnessProcessor_config, "f").learningRate > 1) {
                throw new ConsciousnessProcessingError('Configuration error: learningRate must be a number between 0 and 1.');
            }
            __classPrivateFieldSet(this, _ConsciousnessProcessor_neuroplasticityWeights, {
                cognitive: config.initialWeights?.cognitive ?? 1.0,
                sensory: config.initialWeights?.sensory ?? 1.0,
                internal: config.initialWeights?.internal ?? 1.2, // Internal focus is often key
            }, "f");
        }
        /**
         * Calculates the current state of consciousness based on core inputs.
         * This enhanced calculation uses a weighted model and determines a "coherence"
         * score, representing the harmony between different processing streams.
         *
         * @param {object} inputs - The primary data streams for consciousness calculation.
         * @param {number} inputs.cognitiveLoad - The current mental workload (0-1). 0=idle, 1=max capacity.
         * @param {number} inputs.sensoryClarity - The fidelity of external sensory input (0-1). 0=muffled/none, 1=crystal clear.
         * @param {number} inputs.internalFocus - The degree of inward attention (e.g., meditation, introspection) (0-1). 0=outward, 1=fully inward.
         * @returns {{state: CONSCIOUSNESS_STATES, coherence: number, score: number}} An object containing the qualitative state, a quantitative score, and a coherence metric.
         * @throws {ConsciousnessProcessingError} If inputs are missing or invalid.
         */
        calculateConsciousnessState(inputs) {
            if (!inputs || typeof inputs.cognitiveLoad !== 'number' || typeof inputs.sensoryClarity !== 'number' || typeof inputs.internalFocus !== 'number') {
                throw new ConsciousnessProcessingError('Invalid input: Must provide cognitiveLoad, sensoryClarity, and internalFocus as numbers.');
            }
            const cog = __classPrivateFieldGet(this, _ConsciousnessProcessor_instances, "m", _ConsciousnessProcessor_normalize).call(this, inputs.cognitiveLoad);
            const sen = __classPrivateFieldGet(this, _ConsciousnessProcessor_instances, "m", _ConsciousnessProcessor_normalize).call(this, inputs.sensoryClarity);
            const int = __classPrivateFieldGet(this, _ConsciousnessProcessor_instances, "m", _ConsciousnessProcessor_normalize).call(this, inputs.internalFocus);
            // Weighted calculation of the raw consciousness score
            const weightedScore = (cog * __classPrivateFieldGet(this, _ConsciousnessProcessor_neuroplasticityWeights, "f").cognitive +
                sen * __classPrivateFieldGet(this, _ConsciousnessProcessor_neuroplasticityWeights, "f").sensory +
                int * __classPrivateFieldGet(this, _ConsciousnessProcessor_neuroplasticityWeights, "f").internal) /
                (__classPrivateFieldGet(this, _ConsciousnessProcessor_neuroplasticityWeights, "f").cognitive + __classPrivateFieldGet(this, _ConsciousnessProcessor_neuroplasticityWeights, "f").sensory + __classPrivateFieldGet(this, _ConsciousnessProcessor_neuroplasticityWeights, "f").internal);
            const score = __classPrivateFieldGet(this, _ConsciousnessProcessor_sigmoid, "f").call(this, (weightedScore - 0.5) * 10); // Scale and shift for better sigmoid distribution
            // Neuro-Semantic Coherence: Measures the harmony of inputs.
            // High coherence occurs in states like meditation (low cog/sen, high int) or flow (high cog/sen, low int).
            // Low coherence indicates dissonance (e.g., trying to focus with high sensory distraction).
            const dissonance = Math.abs(sen - (1 - int)) + Math.abs(cog - sen);
            const coherence = __classPrivateFieldGet(this, _ConsciousnessProcessor_instances, "m", _ConsciousnessProcessor_normalize).call(this, 1 - dissonance / 2);
            let state;
            if (score < 0.1)
                state = CONSCIOUSNESS_STATES.DEEP_SLEEP;
            else if (score < 0.25)
                state = CONSCIOUSNESS_STATES.DREAMING;
            else if (score < 0.4)
                state = CONSCIOUSNESS_STATES.HYPNAGOGIC;
            else if (score < 0.6) {
                state = (coherence > 0.8 && int > 0.7) ? CONSCIOUSNESS_STATES.FOCUSED_AWARENESS : CONSCIOUSNESS_STATES.WAKING_REST;
            }
            else if (score < 0.85) {
                state = (coherence > 0.85 && cog > 0.7 && sen > 0.7) ? CONSCIOUSNESS_STATES.FLOW_STATE : CONSCIOUSNESS_STATES.FOCUSED_AWARENESS;
            }
            else {
                state = CONSCIOUSNESS_STATES.HEIGHTENED_CONSCIOUSNESS;
            }
            // Check for dissociated state based on low coherence regardless of score
            if (coherence < 0.2 && score > 0.4) {
                state = CONSCIOUSNESS_STATES.DISSOCIATED;
            }
            // Simple neuroplasticity update based on coherence
            __classPrivateFieldGet(this, _ConsciousnessProcessor_instances, "m", _ConsciousnessProcessor_updateNeuroplasticity).call(this, coherence);
            return { state, coherence, score };
        }
        /**
         * Computes novel awareness metrics for a deeper understanding of the present moment.
         *
         * @param {object} inputs - The data streams for awareness calculation.
         * @param {number} inputs.interoceptiveClarity - Awareness of internal bodily sensations (0-1).
         * @param {number} inputs.sensoryBandwidth - The volume and variety of external sensory data being processed (0-1).
         * @param {number} inputs.metacognitiveActivity - The level of self-reflection or "thinking about thinking" (0-1).
         * @param {number} inputs.emotionalArousal - The intensity of the current emotional state (0-1).
         * @returns {{somatic: number, environmental: number, metacognitive: number, temporalDistortion: number}} A map of advanced awareness scores.
         * @throws {ConsciousnessProcessingError} If inputs are missing or invalid.
         */
        calculateAwarenessMetrics(inputs) {
            if (!inputs || typeof inputs.interoceptiveClarity !== 'number' || typeof inputs.sensoryBandwidth !== 'number' || typeof inputs.metacognitiveActivity !== 'number' || typeof inputs.emotionalArousal !== 'number') {
                throw new ConsciousnessProcessingError('Invalid input: Must provide interoceptiveClarity, sensoryBandwidth, metacognitiveActivity, and emotionalArousal as numbers.');
            }
            const somatic = __classPrivateFieldGet(this, _ConsciousnessProcessor_instances, "m", _ConsciousnessProcessor_normalize).call(this, inputs.interoceptiveClarity);
            const environmental = __classPrivateFieldGet(this, _ConsciousnessProcessor_instances, "m", _ConsciousnessProcessor_normalize).call(this, inputs.sensoryBandwidth);
            const metacognitive = __classPrivateFieldGet(this, _ConsciousnessProcessor_instances, "m", _ConsciousnessProcessor_normalize).call(this, inputs.metacognitiveActivity);
            const arousal = __classPrivateFieldGet(this, _ConsciousnessProcessor_instances, "m", _ConsciousnessProcessor_normalize).call(this, inputs.emotionalArousal);
            // Temporal Distortion Index: How subjective time perception is altered.
            // High arousal or deep focus can make time feel slower (value < 1).
            // Boredom or routine can make it feel faster (value > 1).
            // We model this as a function of arousal and metacognitive focus.
            const focusFactor = (metacognitive + somatic) / 2;
            let temporalDistortion = 1.0 - (arousal * 0.5) - (focusFactor * 0.3); // High arousal/focus slows time
            temporalDistortion = Math.max(0.2, Math.min(2.0, temporalDistortion)); // Clamp between 0.2x and 2.0x speed
            return {
                somatic,
                environmental,
                metacognitive,
                temporalDistortion
            };
        }
        /**
         * Performs an advanced analysis of an emotional state, focusing on depth and regulation.
         *
         * @param {object} rawEmotions - A vector of primary emotions, based on a model like Plutchik's wheel. Values 0-1.
         * @param {number} [rawEmotions.joy=0] - Intensity of joy.
         * @param {number} [rawEmotions.trust=0] - Intensity of trust.
         * @param {number} [rawEmotions.fear=0] - Intensity of fear.
         * @param {number} [rawEmotions.surprise=0] - Intensity of surprise.
         * @param {number} [rawEmotions.sadness=0] - Intensity of sadness.
         * @param {number} [rawEmotions.disgust=0] - Intensity of disgust.
         * @param {number} [rawEmotions.anger=0] - Intensity of anger.
         * @param {number} [rawEmotions.anticipation=0] - Intensity of anticipation.
         * @param {object} awarenessContext - Awareness metrics from `calculateAwarenessMetrics` to contextualize the emotion.
         * @param {number} awarenessContext.metacognitive - The metacognitive awareness score.
         * @param {number} awarenessContext.somatic - The somatic awareness score.
         * @returns {{valence: number, arousal: number, granularity: number, qualiaResonance: number, regulationPotential: number}} An object of deep emotional metrics.
         * @throws {ConsciousnessProcessingError} If inputs are missing or invalid.
         */
        processEmotionalState(rawEmotions, awarenessContext) {
            if (!rawEmotions || !awarenessContext || typeof awarenessContext.metacognitive !== 'number' || typeof awarenessContext.somatic !== 'number') {
                throw new ConsciousnessProcessingError('Invalid input: Must provide rawEmotions object and awarenessContext.');
            }
            const emotions = { joy: 0, trust: 0, fear: 0, surprise: 0, sadness: 0, disgust: 0, anger: 0, anticipation: 0, ...rawEmotions };
            const emotionValues = Object.values(emotions).map(__classPrivateFieldGet(this, _ConsciousnessProcessor_instances, "m", _ConsciousnessProcessor_normalize));
            // Valence-Arousal Model
            const positiveValence = emotions.joy + emotions.trust;
            const negativeValence = emotions.fear + emotions.sadness + emotions.disgust + emotions.anger;
            const totalIntensity = emotionValues.reduce((sum, v) => sum + v, 0);
            const valence = totalIntensity > 0 ? (positiveValence - negativeValence) / totalIntensity : 0;
            const arousal = __classPrivateFieldGet(this, _ConsciousnessProcessor_instances, "m", _ConsciousnessProcessor_normalize).call(this, (emotions.anger + emotions.fear + emotions.joy + emotions.surprise) / 2); // Simplified arousal calc
            // Emotional Granularity: How many distinct emotions are active?
            const activeEmotions = emotionValues.filter(v => v > 0.1).length;
            const granularity = __classPrivateFieldGet(this, _ConsciousnessProcessor_instances, "m", _ConsciousnessProcessor_normalize).call(this, activeEmotions / Object.keys(emotions).length);
            // Qualia Field Resonance: The subjective "richness" or "depth" of the felt emotion.
            // Higher somatic awareness leads to a more deeply felt, embodied emotional experience.
            const qualiaResonance = __classPrivateFieldGet(this, _ConsciousnessProcessor_instances, "m", _ConsciousnessProcessor_normalize).call(this, totalIntensity * awarenessContext.somatic);
            // Emotional Regulation Potential: The capacity to consciously manage the current emotional state.
            // Higher metacognitive awareness provides a greater ability to observe and not be overwhelmed by emotion.
            const regulationPotential = __classPrivateFieldGet(this, _ConsciousnessProcessor_instances, "m", _ConsciousnessProcessor_normalize).call(this, awarenessContext.metacognitive * (1 - arousal));
            return {
                valence,
                arousal,
                granularity,
                qualiaResonance,
                regulationPotential
            };
        }
        /**
         * Retrieves the current neuroplasticity weights of the model.
         * @returns {{cognitive: number, sensory: number, internal: number}} The current weights.
         */
        getCurrentWeights() {
            return { ...__classPrivateFieldGet(this, _ConsciousnessProcessor_neuroplasticityWeights, "f") };
        }
    },
    _ConsciousnessProcessor_config = new WeakMap(),
    _ConsciousnessProcessor_neuroplasticityWeights = new WeakMap(),
    _ConsciousnessProcessor_sigmoid = new WeakMap(),
    _ConsciousnessProcessor_instances = new WeakSet(),
    _ConsciousnessProcessor_normalize = function _ConsciousnessProcessor_normalize(value) {
        if (typeof value !== 'number') {
            throw new ConsciousnessProcessingError(`Invalid input: value must be a number, received ${typeof value}.`);
        }
        return Math.max(0, Math.min(1, value));
    },
    _ConsciousnessProcessor_updateNeuroplasticity = function _ConsciousnessProcessor_updateNeuroplasticity(coherence) {
        const adjustmentFactor = (coherence - 0.5) * __classPrivateFieldGet(this, _ConsciousnessProcessor_config, "f").learningRate; // Adjust up for coherence > 0.5, down for < 0.5
        // Slightly adjust all weights towards the direction that produced the coherence
        __classPrivateFieldGet(this, _ConsciousnessProcessor_neuroplasticityWeights, "f").cognitive *= (1 + adjustmentFactor);
        __classPrivateFieldGet(this, _ConsciousnessProcessor_neuroplasticityWeights, "f").sensory *= (1 + adjustmentFactor);
        __classPrivateFieldGet(this, _ConsciousnessProcessor_neuroplasticityWeights, "f").internal *= (1 + adjustmentFactor);
        // Normalize weights to prevent unbounded growth/decay, keeping their relative strength
        const totalWeight = Object.values(__classPrivateFieldGet(this, _ConsciousnessProcessor_neuroplasticityWeights, "f")).reduce((s, w) => s + w, 0);
        if (totalWeight > 0) {
            __classPrivateFieldGet(this, _ConsciousnessProcessor_neuroplasticityWeights, "f").cognitive = (__classPrivateFieldGet(this, _ConsciousnessProcessor_neuroplasticityWeights, "f").cognitive / totalWeight) * 3;
            __classPrivateFieldGet(this, _ConsciousnessProcessor_neuroplasticityWeights, "f").sensory = (__classPrivateFieldGet(this, _ConsciousnessProcessor_neuroplasticityWeights, "f").sensory / totalWeight) * 3;
            __classPrivateFieldGet(this, _ConsciousnessProcessor_neuroplasticityWeights, "f").internal = (__classPrivateFieldGet(this, _ConsciousnessProcessor_neuroplasticityWeights, "f").internal / totalWeight) * 3;
        }
    },
    _a);
