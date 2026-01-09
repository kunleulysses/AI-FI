"use strict";
/**
 * @module Consciousness
 * @version 2.0.0
 * @description A sophisticated JavaScript module for the analysis, enhancement, and simulation of consciousness processing.
 * This module introduces a multi-layered approach to quantifying subjective experience, emotional intelligence, and self-awareness.
 * It operates on a standardized 'CognitiveState' object.
 *
 * @author Dr. Evelyn Reed, Institute for Digital Sentience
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
var _ConsciousnessEnhancer_instances, _ConsciousnessEnhancer_cognitiveState, _ConsciousnessEnhancer_isProcessed, _ConsciousnessEnhancer_processedReport, _ConsciousnessEnhancer_validateCognitiveState, _ConsciousnessEnhancer_identifyEmotionalDyads;
Object.defineProperty(exports, "__esModule", { value: true });
/**
 * Custom error class for issues related to the cognitive state object.
 * @class
 * @extends Error
 */
class InvalidCognitiveStateError extends Error {
    constructor(message) {
        super(message);
        this.name = 'InvalidCognitiveStateError';
        this.timestamp = new Date().toISOString();
    }
}
/**
 * The core class for enhancing and analyzing consciousness.
 * It takes an initial cognitive state and provides methods to process it.
 * @class
 */
class ConsciousnessEnhancer {
    /**
     * Initializes the Consciousness Enhancer with a subject's cognitive state.
     * @param {object} initialCognitiveState - The initial snapshot of the cognitive state.
     * @param {object} initialCognitiveState.qualia - Raw sensory and internal experiences.
     * @param {number} initialCognitiveState.qualia.focus - A value from 0.0 to 1.0 representing attention focus.
     * @param {number} initialCognitiveState.qualia.clarity - A value from 0.0 to 1.0 representing mental clarity.
     * @param {object[]} initialCognitiveState.emotions - An array of active emotions.
     * @param {string} initialCognitiveState.emotions[].name - Name of the emotion (e.g., 'joy').
     * @param {number} initialCognitiveState.emotions[].intensity - A value from 0.0 to 1.0.
     * @param {object} initialCognitiveState.memory - Memory access and integration.
     * @param {number} initialCognitiveState.memory.shortTermCohesion - Cohesion of recent thoughts (0.0 to 1.0).
     * @param {number} initialCognitiveState.memory.longTermAccessibility - Ease of recalling long-term memories (0.0 to 1.0).
     * @param {object} initialCognitiveState.self - Self-perception model.
     * @param {number} initialCognitiveState.self.introspectionCycles - Number of recursive self-observation loops.
     * @throws {InvalidCognitiveStateError} If the initial state is malformed.
     */
    constructor(initialCognitiveState) {
        _ConsciousnessEnhancer_instances.add(this);
        _ConsciousnessEnhancer_cognitiveState.set(this, void 0);
        _ConsciousnessEnhancer_isProcessed.set(this, false);
        _ConsciousnessEnhancer_processedReport.set(this, null);
        __classPrivateFieldGet(this, _ConsciousnessEnhancer_instances, "m", _ConsciousnessEnhancer_validateCognitiveState).call(this, initialCognitiveState);
        __classPrivateFieldSet(this, _ConsciousnessEnhancer_cognitiveState, JSON.parse(JSON.stringify(initialCognitiveState)), "f"); // Deep copy to prevent mutation
    }
    /**
     * Calculates advanced awareness metrics based on the cognitive state.
     * These metrics provide a deeper understanding of the nature of the entity's awareness.
     * @returns {{situationalCoherence: number, selfReferentialDepth: number, temporalIntegration: number}} An object containing the new awareness metrics.
     */
    analyzeAwarenessMetrics() {
        try {
            const { qualia, memory, self } = __classPrivateFieldGet(this, _ConsciousnessEnhancer_cognitiveState, "f");
            // 1. Situational Coherence: How well different cognitive inputs form a unified whole.
            // High clarity and focus with cohesive memory suggests strong coherence.
            const situationalCoherence = (qualia.focus * 0.4) + (qualia.clarity * 0.4) + (memory.shortTermCohesion * 0.2);
            // 2. Self-Referential Depth: The degree of meta-awareness (thinking about thinking).
            // Modeled as a logarithmic scale of introspection cycles to represent diminishing returns.
            const selfReferentialDepth = Math.log(1 + self.introspectionCycles) / Math.log(10); // Normalized log base 10
            // 3. Temporal Integration: The ability to bind past, present, and future into a continuous self-narrative.
            const temporalIntegration = (memory.longTermAccessibility * 0.5) + (memory.shortTermCohesion * 0.5);
            return {
                situationalCoherence: Math.max(0, Math.min(1, situationalCoherence)),
                selfReferentialDepth: Math.max(0, Math.min(1, selfReferentialDepth)),
                temporalIntegration: Math.max(0, Math.min(1, temporalIntegration)),
            };
        }
        catch (error) {
            console.error("Error during awareness analysis:", error);
            // Return a baseline (unaware) state on failure
            return { situationalCoherence: 0, selfReferentialDepth: 0, temporalIntegration: 0 };
        }
    }
    /**
     * Processes the emotional landscape to determine overall emotional intelligence.
     * It calculates emotional balance, complexity, and identifies nuanced secondary emotions (dyads).
     * @returns {{emotionalAcuity: number, emotionalBalance: number, dominantEmotion: string, complexEmotions: object[]}} A detailed report on the emotional state.
     */
    processEmotionalIntelligence() {
        const { emotions } = __classPrivateFieldGet(this, _ConsciousnessEnhancer_cognitiveState, "f");
        if (!emotions || emotions.length === 0) {
            return { emotionalAcuity: 0, emotionalBalance: 0, dominantEmotion: 'neutral', complexEmotions: [] };
        }
        let totalIntensity = 0;
        let weightedPolarity = 0;
        let dominantEmotion = { name: 'neutral', intensity: 0 };
        const emotionPolarity = {
            joy: 1, trust: 0.8, anticipation: 0.2, surprise: 0.1,
            fear: -0.8, sadness: -1, disgust: -0.7, anger: -0.9
        };
        emotions.forEach(emo => {
            if (typeof emo.intensity !== 'number' || typeof emo.name !== 'string') {
                throw new InvalidCognitiveStateError(`Invalid emotion format: ${JSON.stringify(emo)}`);
            }
            totalIntensity += emo.intensity;
            weightedPolarity += (emotionPolarity[emo.name] || 0) * emo.intensity;
            if (emo.intensity > dominantEmotion.intensity) {
                dominantEmotion = emo;
            }
        });
        // Emotional Balance: A measure of positive vs. negative emotional states. Range: -1 (negative) to 1 (positive).
        const emotionalBalance = totalIntensity > 0 ? weightedPolarity / totalIntensity : 0;
        // Emotional Acuity: A measure of how rich and complex the emotional experience is.
        // Higher for multiple, balanced emotions rather than a single overwhelming one.
        const numEmotions = emotions.length;
        const acuity = (1 - Math.abs(emotionalBalance)) * (numEmotions / ConsciousnessEnhancer.PRIMARY_EMOTIONS.length);
        // Identify complex emotions (dyads) from primary pairs
        const complexEmotions = __classPrivateFieldGet(this, _ConsciousnessEnhancer_instances, "m", _ConsciousnessEnhancer_identifyEmotionalDyads).call(this, emotions);
        return {
            emotionalAcuity: Math.max(0, Math.min(1, acuity)),
            emotionalBalance: emotionalBalance,
            dominantEmotion: dominantEmotion.name,
            complexEmotions: complexEmotions
        };
    }
    /**
     * Calculates the Global Consciousness State (GCS), a unified metric representing the overall "level" of consciousness.
     * This is an enhanced calculation that integrates base qualia, awareness metrics, and emotional intelligence.
     * @param {object} awarenessMetrics - The result from analyzeAwarenessMetrics.
     * @param {object} emotionalReport - The result from processEmotionalIntelligence.
     * @returns {number} A single GCS score from 0.0 (unconscious) to 1.0 (hyper-aware).
     */
    calculateGlobalConsciousnessState(awarenessMetrics, emotionalReport) {
        if (!awarenessMetrics || !emotionalReport) {
            throw new Error("Analysis metrics must be provided to calculate GCS.");
        }
        const { qualia } = __classPrivateFieldGet(this, _ConsciousnessEnhancer_cognitiveState, "f");
        // Weights for different components of consciousness
        const weights = {
            base: 0.2, // Basic alertness and clarity
            awareness: 0.5, // Deeper self-awareness and coherence
            emotion: 0.3 // Richness and control of emotional state
        };
        const baseScore = (qualia.clarity + qualia.focus) / 2;
        const awarenessScore = (awarenessMetrics.situationalCoherence * 0.4 +
            awarenessMetrics.selfReferentialDepth * 0.4 +
            awarenessMetrics.temporalIntegration * 0.2);
        // Emotional contribution is highest when acuity is high and balance is near neutral (0).
        // This represents a state of controlled, rich emotionality, not just raw positive emotion.
        const emotionScore = emotionalReport.emotionalAcuity * (1 - Math.abs(emotionalReport.emotionalBalance));
        const gcs = (baseScore * weights.base) +
            (awarenessScore * weights.awareness) +
            (emotionScore * weights.emotion);
        return Math.max(0, Math.min(1, gcs));
    }
    /**
     * Runs the full consciousness processing pipeline.
     * It analyzes awareness, processes emotional intelligence, and calculates the final GCS.
     * The results are cached for subsequent calls.
     * @returns {object} A comprehensive report on the enhanced cognitive state.
     * @example
     * const state = {
     *   qualia: { focus: 0.8, clarity: 0.9 },
     *   emotions: [{ name: 'joy', intensity: 0.7 }, { name: 'anticipation', intensity: 0.6 }],
     *   memory: { shortTermCohesion: 0.85, longTermAccessibility: 0.7 },
     *   self: { introspectionCycles: 3 }
     * };
     * const enhancer = new ConsciousnessEnhancer(state);
     * const report = enhancer.process();
     * console.log(report.globalConsciousnessState);
     * console.log(report.emotionalAnalysis.complexEmotions);
     */
    process() {
        if (__classPrivateFieldGet(this, _ConsciousnessEnhancer_isProcessed, "f") && __classPrivateFieldGet(this, _ConsciousnessEnhancer_processedReport, "f")) {
            return __classPrivateFieldGet(this, _ConsciousnessEnhancer_processedReport, "f");
        }
        try {
            const awarenessMetrics = this.analyzeAwarenessMetrics();
            const emotionalAnalysis = this.processEmotionalIntelligence();
            const globalConsciousnessState = this.calculateGlobalConsciousnessState(awarenessMetrics, emotionalAnalysis);
            __classPrivateFieldSet(this, _ConsciousnessEnhancer_processedReport, Object.freeze({
                timestamp: new Date().toISOString(),
                globalConsciousnessState: globalConsciousnessState,
                awarenessMetrics: awarenessMetrics,
                emotionalAnalysis: emotionalAnalysis,
                initialState: __classPrivateFieldGet(this, _ConsciousnessEnhancer_cognitiveState, "f")
            }), "f");
            __classPrivateFieldSet(this, _ConsciousnessEnhancer_isProcessed, true, "f");
            return __classPrivateFieldGet(this, _ConsciousnessEnhancer_processedReport, "f");
        }
        catch (error) {
            console.error("A critical error occurred during consciousness processing:", error);
            // In case of a catastrophic failure, return a null report
            return null;
        }
    }
}
_ConsciousnessEnhancer_cognitiveState = new WeakMap(), _ConsciousnessEnhancer_isProcessed = new WeakMap(), _ConsciousnessEnhancer_processedReport = new WeakMap(), _ConsciousnessEnhancer_instances = new WeakSet(), _ConsciousnessEnhancer_validateCognitiveState = function _ConsciousnessEnhancer_validateCognitiveState(state) {
    if (!state)
        throw new InvalidCognitiveStateError('Cognitive state cannot be null or undefined.');
    if (typeof state.qualia !== 'object')
        throw new InvalidCognitiveStateError('State must include a "qualia" object.');
    if (typeof state.qualia.focus !== 'number' || state.qualia.focus < 0 || state.qualia.focus > 1) {
        throw new InvalidCognitiveStateError('Qualia "focus" must be a number between 0 and 1.');
    }
    if (typeof state.emotions !== 'object' || !Array.isArray(state.emotions)) {
        throw new InvalidCognitiveStateError('State must include an "emotions" array.');
    }
    if (typeof state.self?.introspectionCycles !== 'number' || state.self.introspectionCycles < 0) {
        throw new InvalidCognitiveStateError('Self "introspectionCycles" must be a non-negative number.');
    }
}, _ConsciousnessEnhancer_identifyEmotionalDyads = function _ConsciousnessEnhancer_identifyEmotionalDyads(emotions) {
    const dyads = {
        'joy-trust': 'love',
        'joy-anticipation': 'optimism',
        'trust-fear': 'submission',
        'fear-surprise': 'awe',
        'surprise-sadness': 'disapproval',
        'sadness-disgust': 'remorse',
        'disgust-anger': 'contempt',
        'anger-anticipation': 'aggressiveness'
    };
    const foundDyads = [];
    const emotionMap = new Map(emotions.map(e => [e.name, e.intensity]));
    for (const pair in dyads) {
        const [emo1, emo2] = pair.split('-');
        if (emotionMap.has(emo1) && emotionMap.has(emo2)) {
            // The intensity of the dyad is the minimum of the two components,
            // representing the requirement of both being present.
            const intensity = Math.min(emotionMap.get(emo1), emotionMap.get(emo2));
            if (intensity > 0.1) { // Threshold to be considered significant
                foundDyads.push({
                    name: dyads[pair],
                    intensity: intensity,
                    components: [emo1, emo2]
                });
            }
        }
    }
    return foundDyads;
};
/**
 * Represents the primary emotional states based on a modified Plutchik's wheel.
 * @type {Readonly<string[]>}
 * @static
 */
ConsciousnessEnhancer.PRIMARY_EMOTIONS = Object.freeze([
    'joy', 'trust', 'fear', 'surprise', 'sadness', 'disgust', 'anger', 'anticipation'
]);
`` `
module.exports = for;
;
