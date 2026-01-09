"use strict";
/**
 * @module ConsciousnessEnhancer
 * @description A JavaScript module for simulating and enhancing consciousness processing.
 * This module provides a framework for calculating consciousness states, awareness metrics,
 * and emotional intelligence, based on simulated cognitive and sensory inputs.
 * It is designed to be a production-ready, innovative tool for applications in AI,
 * interactive storytelling, and advanced user modeling.
 *
 * @version 2.0.0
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
var _EmotionalIntelligenceProcessor_activeEmotions, _EmotionalIntelligenceProcessor_emotionPrototypes, _ConsciousnessMatrix_instances, _ConsciousnessMatrix_state, _ConsciousnessMatrix_eiProcessor, _ConsciousnessMatrix_cognitiveEventLog, _ConsciousnessMatrix_calculateAdvancedMetrics;
Object.defineProperty(exports, "__esModule", { value: true });
/**
 * Custom error class for consciousness processing-related issues.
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
 * Manages and processes emotional states, providing metrics for emotional intelligence.
 * @class EmotionalIntelligenceProcessor
 */
class EmotionalIntelligenceProcessor {
    constructor() {
        /**
         * Represents the emotional landscape.
         * Key: emotion name (e.g., 'joy').
         * Value: { intensity: number (0-1), valence: number (-1 to 1), arousal: number (0-1), decayRate: number }
         * @private
         * @type {Map<string, object>}
         */
        _EmotionalIntelligenceProcessor_activeEmotions.set(this, new Map());
        /**
         * A mapping of base emotions to their intrinsic properties.
         * @private
         * @const
         */
        _EmotionalIntelligenceProcessor_emotionPrototypes.set(this, {
            joy: { valence: 0.9, arousal: 0.6, decayRate: 0.05 },
            sadness: { valence: -0.7, arousal: 0.2, decayRate: 0.03 },
            anger: { valence: -0.8, arousal: 0.8, decayRate: 0.08 },
            fear: { valence: -0.8, arousal: 0.9, decayRate: 0.1 },
            surprise: { valence: 0.2, arousal: 0.9, decayRate: 0.15 },
            disgust: { valence: -0.7, arousal: 0.4, decayRate: 0.06 },
            trust: { valence: 0.6, arousal: 0.3, decayRate: 0.04 },
            anticipation: { valence: 0.3, arousal: 0.7, decayRate: 0.07 },
        });
    }
    /**
     * Processes an emotional stimulus, adding or intensifying an emotion.
     * @param {object} stimulus - The emotional stimulus.
     * @param {string} stimulus.name - The name of the emotion (e.g., 'joy').
     * @param {number} stimulus.intensity - The intensity of the stimulus (0-1).
     */
    processStimulus({ name, intensity }) {
        if (!__classPrivateFieldGet(this, _EmotionalIntelligenceProcessor_emotionPrototypes, "f")[name]) {
            // Silently ignore unknown emotions for robustness, or throw for strictness
            console.warn(`Unknown emotion prototype: ${name}`);
            return;
        }
        if (typeof intensity !== 'number' || intensity < 0 || intensity > 1) {
            throw new ConsciousnessProcessingError(`Invalid stimulus intensity: ${intensity}. Must be between 0 and 1.`);
        }
        const existingEmotion = __classPrivateFieldGet(this, _EmotionalIntelligenceProcessor_activeEmotions, "f").get(name);
        const prototype = __classPrivateFieldGet(this, _EmotionalIntelligenceProcessor_emotionPrototypes, "f")[name];
        if (existingEmotion) {
            existingEmotion.intensity = Math.min(1, existingEmotion.intensity + intensity);
        }
        else {
            __classPrivateFieldGet(this, _EmotionalIntelligenceProcessor_activeEmotions, "f").set(name, {
                intensity: intensity,
                ...prototype,
            });
        }
    }
    /**
     * Simulates empathy by internally mirroring an observed emotion at a lower intensity.
     * @param {object} observedEmotion - The emotion observed in another entity.
     * @param {string} observedEmotion.name - The name of the observed emotion.
     * @param {number} observedEmotion.intensity - The intensity of the observed emotion.
     * @param {number} empathyFactor - The capacity for empathy (0-1).
     */
    simulateEmpathy({ name, intensity }, empathyFactor) {
        if (typeof empathyFactor !== 'number' || empathyFactor < 0 || empathyFactor > 1) {
            throw new ConsciousnessProcessingError(`Invalid empathyFactor: ${empathyFactor}. Must be between 0 and 1.`);
        }
        const stimulusIntensity = intensity * empathyFactor * 0.5; // Empathetic response is typically less intense
        this.processStimulus({ name, intensity: stimulusIntensity });
    }
    /**
     * Updates the emotional state, applying decay to all active emotions.
     * This should be called on each processing cycle.
     */
    update() {
        for (const [name, emotion] of __classPrivateFieldGet(this, _EmotionalIntelligenceProcessor_activeEmotions, "f").entries()) {
            emotion.intensity -= emotion.decayRate;
            if (emotion.intensity <= 0.01) {
                __classPrivateFieldGet(this, _EmotionalIntelligenceProcessor_activeEmotions, "f").delete(name);
            }
        }
    }
    /**
     * Calculates the current emotional metrics.
     * @returns {{
     *   dominantEmotion: string,
     *   valence: number,
     *   arousal: number,
     *   emotionalClarity: number,
     *   activeEmotions: object[]
     * }} An object containing comprehensive emotional intelligence metrics.
     */
    getMetrics() {
        if (__classPrivateFieldGet(this, _EmotionalIntelligenceProcessor_activeEmotions, "f").size === 0) {
            return {
                dominantEmotion: 'neutral',
                valence: 0,
                arousal: 0,
                emotionalClarity: 1, // Perfect clarity when no emotions are present
                activeEmotions: [],
            };
        }
        let totalIntensity = 0;
        let weightedValence = 0;
        let weightedArousal = 0;
        let dominantEmotion = 'neutral';
        let maxIntensity = 0;
        const activeEmotionsList = [];
        for (const [name, emotion] of __classPrivateFieldGet(this, _EmotionalIntelligenceProcessor_activeEmotions, "f").entries()) {
            totalIntensity += emotion.intensity;
            weightedValence += emotion.valence * emotion.intensity;
            weightedArousal += emotion.arousal * emotion.intensity;
            if (emotion.intensity > maxIntensity) {
                maxIntensity = emotion.intensity;
                dominantEmotion = name;
            }
            activeEmotionsList.push({ name, ...emotion });
        }
        // Emotional Clarity: Inversely proportional to the number of conflicting emotions.
        // A single, strong emotion leads to high clarity. Many mixed, weak emotions lead to low clarity.
        const emotionalClarity = 1 / (1 + Math.log1p(__classPrivateFieldGet(this, _EmotionalIntelligenceProcessor_activeEmotions, "f").size - 1));
        return {
            dominantEmotion,
            valence: totalIntensity > 0 ? weightedValence / totalIntensity : 0,
            arousal: totalIntensity > 0 ? weightedArousal / totalIntensity : 0,
            emotionalClarity: isNaN(emotionalClarity) ? 1 : emotionalClarity,
            activeEmotions: activeEmotionsList,
        };
    }
}
_EmotionalIntelligenceProcessor_activeEmotions = new WeakMap(), _EmotionalIntelligenceProcessor_emotionPrototypes = new WeakMap();
/**
 * The core class for managing and processing the consciousness state.
 * This class integrates sensory input, cognitive events, and emotional processing
 * to generate a holistic model of a consciousness instance.
 * @class ConsciousnessMatrix
 */
class ConsciousnessMatrix {
    /**
     * @param {object} [initialConfig={}] - Initial configuration for the consciousness matrix.
     * @param {number} [initialConfig.empathyFactor=0.5] - The baseline capacity for empathy (0-1).
     */
    constructor(initialConfig = {}) {
        _ConsciousnessMatrix_instances.add(this);
        /**
         * The primary state vector of the consciousness model.
         * @private
         */
        _ConsciousnessMatrix_state.set(this, {
            // Core consciousness properties
            focus: 0.5, // The degree of concentration on a single task/thought (0-1)
            clarity: 0.5, // The lack of mental fog or confusion (0-1)
            workload: 0.0, // The current cognitive load (0-1)
            coherence: 0.5, // The logical consistency of thoughts (0-1)
            // Awareness metrics
            selfAwareness: 0.1, // Awareness of internal state, thoughts, and existence
            environmentalAwareness: 0.1, // Awareness of external surroundings
            socialAwareness: 0.1, // Awareness of other conscious agents and social dynamics
            // Innovative metrics
            qualiaIntegrity: 0.5, // Richness and stability of subjective experience (0-1)
            cognitiveDissonance: 0.0, // Degree of conflicting beliefs or thoughts (0-1)
            neuralResonance: 0.5, // A metaphor for how well different cognitive modules are synchronized (0-1)
        });
        /**
         * Internal processor for emotional intelligence.
         * @private
         * @type {EmotionalIntelligenceProcessor}
         */
        _ConsciousnessMatrix_eiProcessor.set(this, void 0);
        /**
         * A log of recent cognitive events for state calculation.
         * @private
         */
        _ConsciousnessMatrix_cognitiveEventLog.set(this, []);
        __classPrivateFieldSet(this, _ConsciousnessMatrix_eiProcessor, new EmotionalIntelligenceProcessor(), "f");
        this.empathyFactor = initialConfig.empathyFactor ?? 0.5;
        this.config = {
            LOG_CAPACITY: 50, // Max number of cognitive events to remember
            FOCUS_DECAY_RATE: 0.02,
            AWARENESS_DECAY_RATE: 0.01,
        };
    }
    /**
     * Processes a cognitive event, which directly influences the consciousness state.
     * @param {object} event - The cognitive event to process.
     * @param {string} event.type - Type of event (e.g., 'problem-solving', 'introspection', 'learning', 'social-interaction').
     * @param {number} event.complexity - The complexity or mental effort of the event (0-1).
     * @param {number} [event.novelty=0.5] - How new or surprising the information is (0-1).
     * @param {object} [event.observedEmotion] - An emotion observed in another agent, for social awareness/empathy.
     */
    processCognitiveEvent(event) {
        if (!event.type || typeof event.complexity !== 'number') {
            throw new ConsciousnessProcessingError('Cognitive event must have a type and a numeric complexity.');
        }
        __classPrivateFieldGet(this, _ConsciousnessMatrix_cognitiveEventLog, "f").push({ ...event, timestamp: Date.now() });
        if (__classPrivateFieldGet(this, _ConsciousnessMatrix_cognitiveEventLog, "f").length > this.config.LOG_CAPACITY) {
            __classPrivateFieldGet(this, _ConsciousnessMatrix_cognitiveEventLog, "f").shift();
        }
        // Directly impact state based on event type
        switch (event.type) {
            case 'problem-solving':
                __classPrivateFieldGet(this, _ConsciousnessMatrix_state, "f").focus = Math.min(1, __classPrivateFieldGet(this, _ConsciousnessMatrix_state, "f").focus + event.complexity * 0.2);
                __classPrivateFieldGet(this, _ConsciousnessMatrix_state, "f").workload = Math.min(1, __classPrivateFieldGet(this, _ConsciousnessMatrix_state, "f").workload + event.complexity * 0.5);
                break;
            case 'introspection':
                __classPrivateFieldGet(this, _ConsciousnessMatrix_state, "f").selfAwareness = Math.min(1, __classPrivateFieldGet(this, _ConsciousnessMatrix_state, "f").selfAwareness + event.complexity * 0.3);
                __classPrivateFieldGet(this, _ConsciousnessMatrix_state, "f").clarity = Math.min(1, __classPrivateFieldGet(this, _ConsciousnessMatrix_state, "f").clarity + 0.1);
                break;
            case 'learning':
                __classPrivateFieldGet(this, _ConsciousnessMatrix_state, "f").workload = Math.min(1, __classPrivateFieldGet(this, _ConsciousnessMatrix_state, "f").workload + event.complexity * 0.3);
                // Novelty greatly impacts consciousness
                __classPrivateFieldGet(this, _ConsciousnessMatrix_state, "f").focus = Math.min(1, __classPrivateFieldGet(this, _ConsciousnessMatrix_state, "f").focus + (event.novelty ?? 0.5) * 0.2);
                break;
            case 'social-interaction':
                __classPrivateFieldGet(this, _ConsciousnessMatrix_state, "f").socialAwareness = Math.min(1, __classPrivateFieldGet(this, _ConsciousnessMatrix_state, "f").socialAwareness + event.complexity * 0.25);
                if (event.observedEmotion) {
                    __classPrivateFieldGet(this, _ConsciousnessMatrix_eiProcessor, "f").simulateEmpathy(event.observedEmotion, this.empathyFactor);
                }
                break;
            case 'sensory-input':
                __classPrivateFieldGet(this, _ConsciousnessMatrix_state, "f").environmentalAwareness = Math.min(1, __classPrivateFieldGet(this, _ConsciousnessMatrix_state, "f").environmentalAwareness + event.complexity * 0.2);
                break;
        }
    }
    /**
     * Processes a direct emotional stimulus.
     * @param {object} stimulus - The emotional stimulus.
     * @param {string} stimulus.name - The name of the emotion.
     * @param {number} stimulus.intensity - The intensity of the stimulus (0-1).
     */
    processEmotionalStimulus(stimulus) {
        __classPrivateFieldGet(this, _ConsciousnessMatrix_eiProcessor, "f").processStimulus(stimulus);
    }
    /**
     * The main processing cycle. This method should be called periodically (e.g., in a game loop or interval).
     * It updates all internal states and recalculates derived metrics.
     */
    update() {
        // 1. Update emotional state
        __classPrivateFieldGet(this, _ConsciousnessMatrix_eiProcessor, "f").update();
        const emotionalMetrics = __classPrivateFieldGet(this, _ConsciousnessMatrix_eiProcessor, "f").getMetrics();
        // 2. Apply natural decay and recovery
        __classPrivateFieldGet(this, _ConsciousnessMatrix_state, "f").focus = Math.max(0, __classPrivateFieldGet(this, _ConsciousnessMatrix_state, "f").focus - this.config.FOCUS_DECAY_RATE);
        __classPrivateFieldGet(this, _ConsciousnessMatrix_state, "f").workload = Math.max(0, __classPrivateFieldGet(this, _ConsciousnessMatrix_state, "f").workload * 0.95 - 0.01); // Workload recovers
        __classPrivateFieldGet(this, _ConsciousnessMatrix_state, "f").selfAwareness = Math.max(0.01, __classPrivateFieldGet(this, _ConsciousnessMatrix_state, "f").selfAwareness - this.config.AWARENESS_DECAY_RATE);
        __classPrivateFieldGet(this, _ConsciousnessMatrix_state, "f").environmentalAwareness = Math.max(0.01, __classPrivateFieldGet(this, _ConsciousnessMatrix_state, "f").environmentalAwareness - this.config.AWARENESS_DECAY_RATE);
        __classPrivateFieldGet(this, _ConsciousnessMatrix_state, "f").socialAwareness = Math.max(0.01, __classPrivateFieldGet(this, _ConsciousnessMatrix_state, "f").socialAwareness - this.config.AWARENESS_DECAY_RATE);
        // 3. Recalculate derived consciousness metrics
        __classPrivateFieldGet(this, _ConsciousnessMatrix_instances, "m", _ConsciousnessMatrix_calculateAdvancedMetrics).call(this, emotionalMetrics);
    }
    /**
     * Returns a comprehensive report of the current consciousness state.
     * @returns {{
     *   timestamp: string,
     *   state: object,
     *   emotionalState: object
     * }} A snapshot of the entire consciousness model.
     */
    getReport() {
        return {
            timestamp: new Date().toISOString(),
            state: { ...__classPrivateFieldGet(this, _ConsciousnessMatrix_state, "f") },
            emotionalState: __classPrivateFieldGet(this, _ConsciousnessMatrix_eiProcessor, "f").getMetrics(),
        };
    }
}
_ConsciousnessMatrix_state = new WeakMap(), _ConsciousnessMatrix_eiProcessor = new WeakMap(), _ConsciousnessMatrix_cognitiveEventLog = new WeakMap(), _ConsciousnessMatrix_instances = new WeakSet(), _ConsciousnessMatrix_calculateAdvancedMetrics = function _ConsciousnessMatrix_calculateAdvancedMetrics(emotionalMetrics) {
    // Cognitive Dissonance: High when workload is high but clarity is low, or when conflicting emotions are present.
    const workloadClarityConflict = __classPrivateFieldGet(this, _ConsciousnessMatrix_state, "f").workload > 0.7 && __classPrivateFieldGet(this, _ConsciousnessMatrix_state, "f").clarity < 0.3 ? 1 : 0;
    const emotionalConflict = 1 - emotionalMetrics.emotionalClarity;
    __classPrivateFieldGet(this, _ConsciousnessMatrix_state, "f").cognitiveDissonance = Math.min(1, (workloadClarityConflict * 0.5) + (emotionalConflict * 0.5));
    // Coherence: High when clarity is high and dissonance is low.
    __classPrivateFieldGet(this, _ConsciousnessMatrix_state, "f").coherence = (__classPrivateFieldGet(this, _ConsciousnessMatrix_state, "f").clarity * (1 - __classPrivateFieldGet(this, _ConsciousnessMatrix_state, "f").cognitiveDissonance));
    // Neural Resonance: The synergy of the system. High when focus, clarity, and positive emotions align.
    const emotionalContribution = Math.max(0, emotionalMetrics.valence); // Only positive valence contributes to resonance
    __classPrivateFieldGet(this, _ConsciousnessMatrix_state, "f").neuralResonance = (__classPrivateFieldGet(this, _ConsciousnessMatrix_state, "f").focus + __classPrivateFieldGet(this, _ConsciousnessMatrix_state, "f").clarity + emotionalContribution) / 3;
    // Qualia Integrity: The "richness" of experience. Depends on overall awareness and emotional arousal.
    const totalAwareness = (__classPrivateFieldGet(this, _ConsciousnessMatrix_state, "f").selfAwareness + __classPrivateFieldGet(this, _ConsciousnessMatrix_state, "f").environmentalAwareness + __classPrivateFieldGet(this, _ConsciousnessMatrix_state, "f").socialAwareness) / 3;
    __classPrivateFieldGet(this, _ConsciousnessMatrix_state, "f").qualiaIntegrity = Math.sqrt(totalAwareness * (0.5 + emotionalMetrics.arousal / 2));
    // Clarity is impacted by workload and emotional state
    const workloadImpact = __classPrivateFieldGet(this, _ConsciousnessMatrix_state, "f").workload * 0.5;
    const arousalImpact = emotionalMetrics.arousal * 0.3;
    __classPrivateFieldGet(this, _ConsciousnessMatrix_state, "f").clarity = Math.max(0, __classPrivateFieldGet(this, _ConsciousnessMatrix_state, "f").clarity - workloadImpact - arousalImpact);
};
/**
 * @example
 * // Basic Usage Example
 *
 * // 1. Import and instantiate the matrix
 * // const { ConsciousnessMatrix, ConsciousnessProcessingError  } = require('./consciousnessEnhancer.cjs');
 * const mind = new ConsciousnessMatrix({ empathyFactor: 0.7 });
 *
 * // 2. Simulate some events
 * try {
 *   mind.processCognitiveEvent({ type: 'learning', complexity: 0.8, novelty: 0.9 });
 *   mind.processEmotionalStimulus({ name: 'joy', intensity: 0.6 });
 *   mind.processCognitiveEvent({
 *       type: 'social-interaction',
 *       complexity: 0.5,
 *       observedEmotion: { name: 'sadness', intensity: 0.8 }
 *   });
 * } catch (e) {
 *   if (e instanceof ConsciousnessProcessingError) {
 *     console.error("Consciousness processing failed:", e.message);
 *   }
 * }
 *
 * // 3. Run the update cycle (in a real app, this would be in a setInterval or requestAnimationFrame)
 * function runSimulationCycle() {
 *    mind.update();
 *    const report = mind.getReport();
 *    console.clear();
 *    console.log("--- Consciousness State Report ---");
 *    console.log(`Timestamp: ${report.timestamp}`);
 *    console.log("\n[Core Metrics]");
 *    console.log(`Focus: ${report.state.focus.toFixed(2)} | Clarity: ${report.state.clarity.toFixed(2)} | Workload: ${report.state.workload.toFixed(2)}`);
 *
 *    console.log("\n[Awareness Metrics]");
 *    console.log(`Self: ${report.state.selfAwareness.toFixed(2)} | Environmental: ${report.state.environmentalAwareness.toFixed(2)} | Social: ${report.state.socialAwareness.toFixed(2)}`);
 *
 *    console.log("\n[Advanced Metrics]");
 *    console.log(`Coherence: ${report.state.coherence.toFixed(2)} | Dissonance: ${report.state.cognitiveDissonance.toFixed(2)}`);
 *    console.log(`Qualia Integrity: ${report.state.qualiaIntegrity.toFixed(2)} | Neural Resonance: ${report.state.neuralResonance.toFixed(2)}`);
 *
 *    console.log("\n[Emotional Intelligence]");
 *    console.log(`Dominant Emotion: ${report.emotionalState.dominantEmotion}`);
 *    console.log(`Valence: ${report.emotionalState.valence.toFixed(2)} | Arousal: ${report.emotionalState.arousal.toFixed(2)} | Clarity: ${report.emotionalState.emotionalClarity.toFixed(2)}`);
 *    console.log("Active Emotions:", report.emotionalState.activeEmotions.map(e => `${e.name} (${e.intensity.toFixed(2)})`).join(', ') || 'None');
 * }
 *
 * // To see it in action, you would call runSimulationCycle repeatedly.
 * // For a static example, we'll just call it a few times.
 * console.log("--- Initial State ---");
 * runSimulationCycle();
 *
 * setTimeout(() => {
 *      console.log("\n--- After 1 second of decay and processing ---");
 *      mind.processCognitiveEvent({ type: 'introspection', complexity: 0.4 });
 *      runSimulationCycle();
 * }, 1000);
 *
 */
`` `
module.exports = for;
;
