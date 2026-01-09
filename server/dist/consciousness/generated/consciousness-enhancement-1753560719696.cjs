"use strict";
/**
 * @module ConsciousnessEnhancer
 * @description A JavaScript module designed to model and enhance cognitive and emotional processing.
 * This module provides a framework for quantifying abstract concepts like consciousness state,
 * awareness, and emotional intelligence based on textual input. It is intended for applications
 * in AI character development, mental wellness tracking, or advanced user state analysis.
 *
 * @version 1.0.0
 * @author AGI Model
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
var _ConsciousnessProcessor_instances, _ConsciousnessProcessor_currentState, _ConsciousnessProcessor_awarenessMetrics, _ConsciousnessProcessor_emotionalIntelligence, _ConsciousnessProcessor_contextHistory, _ConsciousnessProcessor_lastProcessingTimestamp, _ConsciousnessProcessor_initializeState, _ConsciousnessProcessor_validateInput, _ConsciousnessProcessor_applyStateDecay, _ConsciousnessProcessor_analyzeEmotionalContent, _ConsciousnessProcessor_updateEmotionalIntelligence, _ConsciousnessProcessor_updateConsciousnessState, _ConsciousnessProcessor_updateAwarenessMetrics, _ConsciousnessProcessor_updateContextHistory, _ConsciousnessProcessor_resetEmotionVector;
Object.defineProperty(exports, "__esModule", { value: true });
// --- Constants and Configuration ---
/**
 * @const {object} EMOTIONAL_LEXICON
 * @description A lexicon for basic emotion detection based on keywords.
 * Each root emotion contains keywords with associated intensity values (0 to 1).
 */
const EMOTIONAL_LEXICON = {
    JOY: { keywords: { 'happy': 0.8, 'joy': 1.0, 'pleased': 0.7, 'excited': 0.9, 'delight': 0.9 }, intensity: 0 },
    SADNESS: { keywords: { 'sad': 0.8, 'unhappy': 0.7, 'grief': 1.0, 'disappointed': 0.6, 'lost': 0.9 }, intensity: 0 },
    ANGER: { keywords: { 'angry': 0.8, 'furious': 1.0, 'irritated': 0.6, 'annoyed': 0.5, 'enraged': 1.0 }, intensity: 0 },
    FEAR: { keywords: { 'fear': 0.9, 'scared': 0.8, 'anxious': 0.7, 'terrified': 1.0, 'worried': 0.6 }, intensity: 0 },
    SURPRISE: { keywords: { 'surprise': 0.9, 'shocked': 1.0, 'amazed': 0.8, 'startled': 0.7 }, intensity: 0 },
    NEUTRAL: { keywords: {}, intensity: 0 },
};
/**
 * @const {number} CONTEXT_WINDOW_SIZE
 * @description The number of recent inputs to retain for situational awareness calculations.
 */
const CONTEXT_WINDOW_SIZE = 10;
/**
 * @const {number} STATE_DECAY_RATE
 * @description The rate at which consciousness state metrics (like focus) decay over time without new input.
 */
const STATE_DECAY_RATE = 0.05;
/**
 * @class ConsciousnessProcessor
 * @description The main class for processing and analyzing consciousness states.
 */
class ConsciousnessProcessor {
    /**
     * Initializes a new instance of the ConsciousnessProcessor.
     * @param {object} [initialState] - Optional initial state configuration.
     * @param {object} [initialState.consciousness={ focus: 0.5, clarity: 0.5, arousal: 0.5 }] - Initial consciousness values.
     * @param {object} [initialState.emotions=null] - Initial emotional state.
     */
    constructor(initialState = {}) {
        _ConsciousnessProcessor_instances.add(this);
        // --- Private Fields ---
        _ConsciousnessProcessor_currentState.set(this, void 0);
        _ConsciousnessProcessor_awarenessMetrics.set(this, void 0);
        _ConsciousnessProcessor_emotionalIntelligence.set(this, void 0);
        _ConsciousnessProcessor_contextHistory.set(this, void 0);
        _ConsciousnessProcessor_lastProcessingTimestamp.set(this, void 0);
        __classPrivateFieldGet(this, _ConsciousnessProcessor_instances, "m", _ConsciousnessProcessor_initializeState).call(this, initialState);
        __classPrivateFieldSet(this, _ConsciousnessProcessor_contextHistory, [], "f");
        __classPrivateFieldSet(this, _ConsciousnessProcessor_lastProcessingTimestamp, Date.now(), "f");
    }
    // --- Public API ---
    /**
     * Processes a new input to update the consciousness model.
     * @param {object} input - The input data to process.
     * @param {string} input.text - The primary textual content (e.g., a journal entry, a thought, a message).
     * @param {string} [input.userReportedEmotion] - An optional emotion label provided by the user (e.g., 'happy', 'sad').
     * @param {object} [input.metadata={}] - Optional metadata, e.g., { source: 'user_journal' }.
     * @returns {object} The full, updated state of the consciousness model.
     * @throws {Error} If the input or its text property is invalid.
     */
    processInput(input) {
        __classPrivateFieldGet(this, _ConsciousnessProcessor_instances, "m", _ConsciousnessProcessor_validateInput).call(this, input);
        __classPrivateFieldGet(this, _ConsciousnessProcessor_instances, "m", _ConsciousnessProcessor_applyStateDecay).call(this);
        const { text, userReportedEmotion, metadata = {} } = input;
        const normalizedText = text.toLowerCase();
        // 1. Emotional Intelligence Processing
        const detectedEmotions = __classPrivateFieldGet(this, _ConsciousnessProcessor_instances, "m", _ConsciousnessProcessor_analyzeEmotionalContent).call(this, normalizedText);
        __classPrivateFieldGet(this, _ConsciousnessProcessor_instances, "m", _ConsciousnessProcessor_updateEmotionalIntelligence).call(this, detectedEmotions, userReportedEmotion);
        // 2. Consciousness State Calculation
        __classPrivateFieldGet(this, _ConsciousnessProcessor_instances, "m", _ConsciousnessProcessor_updateConsciousnessState).call(this, normalizedText, detectedEmotions);
        // 3. Awareness Metrics Calculation
        __classPrivateFieldGet(this, _ConsciousnessProcessor_instances, "m", _ConsciousnessProcessor_updateAwarenessMetrics).call(this, normalizedText, metadata);
        // 4. Update context and timestamp
        __classPrivateFieldGet(this, _ConsciousnessProcessor_instances, "m", _ConsciousnessProcessor_updateContextHistory).call(this, { text, detectedEmotions, timestamp: Date.now() });
        __classPrivateFieldSet(this, _ConsciousnessProcessor_lastProcessingTimestamp, Date.now(), "f");
        return this.getFullState();
    }
    /**
     * Retrieves the complete current state of the consciousness model.
     * @returns {object} An object containing consciousness, awareness, and emotional intelligence metrics.
     */
    getFullState() {
        return {
            consciousness: { ...__classPrivateFieldGet(this, _ConsciousnessProcessor_currentState, "f") },
            awareness: { ...__classPrivateFieldGet(this, _ConsciousnessProcessor_awarenessMetrics, "f") },
            emotionalIntelligence: { ...__classPrivateFieldGet(this, _ConsciousnessProcessor_emotionalIntelligence, "f") },
            lastUpdate: new Date(__classPrivateFieldGet(this, _ConsciousnessProcessor_lastProcessingTimestamp, "f")).toISOString()
        };
    }
}
_ConsciousnessProcessor_currentState = new WeakMap(), _ConsciousnessProcessor_awarenessMetrics = new WeakMap(), _ConsciousnessProcessor_emotionalIntelligence = new WeakMap(), _ConsciousnessProcessor_contextHistory = new WeakMap(), _ConsciousnessProcessor_lastProcessingTimestamp = new WeakMap(), _ConsciousnessProcessor_instances = new WeakSet(), _ConsciousnessProcessor_initializeState = function _ConsciousnessProcessor_initializeState(initialState) {
    // Core consciousness state
    __classPrivateFieldSet(this, _ConsciousnessProcessor_currentState, {
        focus: initialState.consciousness?.focus ?? 0.5, // Attentional concentration (0-1)
        clarity: initialState.consciousness?.clarity ?? 0.5, // Coherence of thought (0-1)
        arousal: initialState.consciousness?.arousal ?? 0.5, // Mental activation level (0-1)
    }, "f");
    // Advanced awareness metrics
    __classPrivateFieldSet(this, _ConsciousnessProcessor_awarenessMetrics, {
        selfAwareness: 0.5, // Accuracy of recognizing one's own emotional state (0-1)
        situationalAwareness: 0.5, // Understanding of the current context (0-1)
        metacognitiveReflection: 0.0, // Degree of "thinking about thinking" (0-1)
    }, "f");
    // Emotional intelligence profile
    __classPrivateFieldSet(this, _ConsciousnessProcessor_emotionalIntelligence, {
        dominantEmotion: 'NEUTRAL',
        emotionVector: __classPrivateFieldGet(this, _ConsciousnessProcessor_instances, "m", _ConsciousnessProcessor_resetEmotionVector).call(this),
        emotionalResilience: 0.5, // Ability to recover from strong emotional states (0-1)
        empathyPotential: 0.5, // Potential to understand others' emotions from text (0-1)
    }, "f");
}, _ConsciousnessProcessor_validateInput = function _ConsciousnessProcessor_validateInput(input) {
    if (!input || typeof input !== 'object') {
        throw new Error('Input must be a non-null object.');
    }
    if (typeof input.text !== 'string' || input.text.trim() === '') {
        throw new Error('Input must have a non-empty "text" property of type string.');
    }
}, _ConsciousnessProcessor_applyStateDecay = function _ConsciousnessProcessor_applyStateDecay() {
    const now = Date.now();
    const secondsPassed = (now - __classPrivateFieldGet(this, _ConsciousnessProcessor_lastProcessingTimestamp, "f")) / 1000;
    const decayFactor = Math.pow(1 - STATE_DECAY_RATE, secondsPassed);
    __classPrivateFieldGet(this, _ConsciousnessProcessor_currentState, "f").focus *= decayFactor;
    // Arousal moves towards a baseline of 0.5
    __classPrivateFieldGet(this, _ConsciousnessProcessor_currentState, "f").arousal = 0.5 + (__classPrivateFieldGet(this, _ConsciousnessProcessor_currentState, "f").arousal - 0.5) * decayFactor;
    // Clarity decays slower
    __classPrivateFieldGet(this, _ConsciousnessProcessor_currentState, "f").clarity *= Math.pow(1 - (STATE_DECAY_RATE / 2), secondsPassed);
    // Clamp values
    __classPrivateFieldGet(this, _ConsciousnessProcessor_currentState, "f").focus = Math.max(0, __classPrivateFieldGet(this, _ConsciousnessProcessor_currentState, "f").focus);
    __classPrivateFieldGet(this, _ConsciousnessProcessor_currentState, "f").clarity = Math.max(0, __classPrivateFieldGet(this, _ConsciousnessProcessor_currentState, "f").clarity);
}, _ConsciousnessProcessor_analyzeEmotionalContent = function _ConsciousnessProcessor_analyzeEmotionalContent(text) {
    const emotionVector = __classPrivateFieldGet(this, _ConsciousnessProcessor_instances, "m", _ConsciousnessProcessor_resetEmotionVector).call(this);
    const words = text.split(/\s+/);
    let totalIntensity = 0;
    for (const [emotion, data] of Object.entries(EMOTIONAL_LEXICON)) {
        if (emotion === 'NEUTRAL')
            continue;
        for (const word of words) {
            if (data.keywords[word]) {
                emotionVector[emotion] += data.keywords[word];
                totalIntensity += data.keywords[word];
            }
        }
    }
    // Normalize the vector if emotions were found
    if (totalIntensity > 0) {
        for (const emotion in emotionVector) {
            emotionVector[emotion] /= totalIntensity;
        }
    }
    else {
        emotionVector.NEUTRAL = 1.0;
    }
    return emotionVector;
}, _ConsciousnessProcessor_updateEmotionalIntelligence = function _ConsciousnessProcessor_updateEmotionalIntelligence(detectedEmotions, userReportedEmotion) {
    const previousDominantEmotion = __classPrivateFieldGet(this, _ConsciousnessProcessor_emotionalIntelligence, "f").dominantEmotion;
    let maxIntensity = 0;
    let dominantEmotion = 'NEUTRAL';
    for (const [emotion, intensity] of Object.entries(detectedEmotions)) {
        if (intensity > maxIntensity) {
            maxIntensity = intensity;
            dominantEmotion = emotion;
        }
    }
    // Update resilience: high resilience means recovering faster from negative states.
    if (['SADNESS', 'ANGER', 'FEAR'].includes(previousDominantEmotion) && dominantEmotion === 'JOY') {
        __classPrivateFieldGet(this, _ConsciousnessProcessor_emotionalIntelligence, "f").emotionalResilience = Math.min(1, __classPrivateFieldGet(this, _ConsciousnessProcessor_emotionalIntelligence, "f").emotionalResilience + 0.1);
    }
    else if (['SADNESS', 'ANGER', 'FEAR'].includes(dominantEmotion)) {
        __classPrivateFieldGet(this, _ConsciousnessProcessor_emotionalIntelligence, "f").emotionalResilience = Math.max(0, __classPrivateFieldGet(this, _ConsciousnessProcessor_emotionalIntelligence, "f").emotionalResilience - 0.05 * maxIntensity);
    }
    // Update empathy potential based on the complexity and clarity of emotional expression.
    const emotionalComplexity = Object.values(detectedEmotions).filter(v => v > 0.1).length;
    __classPrivateFieldGet(this, _ConsciousnessProcessor_emotionalIntelligence, "f").empathyPotential = Math.min(1, (__classPrivateFieldGet(this, _ConsciousnessProcessor_emotionalIntelligence, "f").empathyPotential + (emotionalComplexity / 5)) / 2);
    __classPrivateFieldGet(this, _ConsciousnessProcessor_emotionalIntelligence, "f").dominantEmotion = dominantEmotion;
    __classPrivateFieldGet(this, _ConsciousnessProcessor_emotionalIntelligence, "f").emotionVector = detectedEmotions;
    // Update self-awareness if user provided a report
    if (userReportedEmotion) {
        const reported = userReportedEmotion.toUpperCase();
        if (EMOTIONAL_LEXICON[reported]) {
            // High score if dominant emotion matches user report
            const matchScore = (reported === dominantEmotion) ? 0.9 : 0.1;
            // Blend with previous value for smooth transition
            __classPrivateFieldGet(this, _ConsciousnessProcessor_awarenessMetrics, "f").selfAwareness = (__classPrivateFieldGet(this, _ConsciousnessProcessor_awarenessMetrics, "f").selfAwareness * 0.7) + (matchScore * 0.3);
        }
    }
}, _ConsciousnessProcessor_updateConsciousnessState = function _ConsciousnessProcessor_updateConsciousnessState(text, detectedEmotions) {
    const prevState = { ...__classPrivateFieldGet(this, _ConsciousnessProcessor_currentState, "f") };
    const words = text.split(/\s+/);
    // 1. Update Focus: Longer, more structured text implies higher focus.
    const focusBoost = Math.min(0.5, words.length / 100);
    __classPrivateFieldGet(this, _ConsciousnessProcessor_currentState, "f").focus = Math.min(1, __classPrivateFieldGet(this, _ConsciousnessProcessor_currentState, "f").focus + focusBoost);
    // 2. Update Clarity: Clarity is reduced by emotional volatility and conflicting emotions.
    const emotionalComplexity = Object.values(detectedEmotions).filter(v => v > 0.1).length;
    const clarityModifier = 1 - (emotionalComplexity - 1) * 0.2; // Penalty for more than one strong emotion
    __classPrivateFieldGet(this, _ConsciousnessProcessor_currentState, "f").clarity = Math.max(0.1, Math.min(1, (__classPrivateFieldGet(this, _ConsciousnessProcessor_currentState, "f").clarity + 0.1) * clarityModifier));
    // 3. Update Arousal: Strong emotions (positive or negative) increase arousal.
    const emotionalIntensity = Math.max(...Object.values(detectedEmotions));
    let arousalTarget = 0.5; // Baseline
    if (__classPrivateFieldGet(this, _ConsciousnessProcessor_emotionalIntelligence, "f").dominantEmotion !== 'NEUTRAL') {
        arousalTarget = 0.5 + (emotionalIntensity * 0.5) * (['ANGER', 'FEAR', 'JOY', 'SURPRISE'].includes(__classPrivateFieldGet(this, _ConsciousnessProcessor_emotionalIntelligence, "f").dominantEmotion) ? 1 : -0.5);
    }
    // Move towards the target
    __classPrivateFieldGet(this, _ConsciousnessProcessor_currentState, "f").arousal = (__classPrivateFieldGet(this, _ConsciousnessProcessor_currentState, "f").arousal * 0.8) + (arousalTarget * 0.2);
    __classPrivateFieldGet(this, _ConsciousnessProcessor_currentState, "f").arousal = Math.max(0, Math.min(1, __classPrivateFieldGet(this, _ConsciousnessProcessor_currentState, "f").arousal));
    // Calculate metacognitive reflection based on the magnitude of state change
    const stateDelta = Math.abs(prevState.focus - __classPrivateFieldGet(this, _ConsciousnessProcessor_currentState, "f").focus) +
        Math.abs(prevState.clarity - __classPrivateFieldGet(this, _ConsciousnessProcessor_currentState, "f").clarity) +
        Math.abs(prevState.arousal - __classPrivateFieldGet(this, _ConsciousnessProcessor_currentState, "f").arousal);
    // A significant change in internal state triggers reflection.
    __classPrivateFieldGet(this, _ConsciousnessProcessor_awarenessMetrics, "f").metacognitiveReflection = (__classPrivateFieldGet(this, _ConsciousnessProcessor_awarenessMetrics, "f").metacognitiveReflection * 0.9) + (stateDelta * 0.1);
}, _ConsciousnessProcessor_updateAwarenessMetrics = function _ConsciousnessProcessor_updateAwarenessMetrics(text) {
    if (__classPrivateFieldGet(this, _ConsciousnessProcessor_contextHistory, "f").length === 0) {
        __classPrivateFieldGet(this, _ConsciousnessProcessor_awarenessMetrics, "f").situationalAwareness = 0.5;
        return;
    }
    // Calculate situational awareness by checking for thematic links to recent history.
    const currentWords = new Set(text.split(/\s+/));
    let connectionScore = 0;
    const recentHistory = __classPrivateFieldGet(this, _ConsciousnessProcessor_contextHistory, "f").slice(-5); // Check against last 5 entries
    for (const pastEntry of recentHistory) {
        const pastWords = new Set(pastEntry.text.toLowerCase().split(/\s+/));
        const intersection = new Set([...currentWords].filter(x => pastWords.has(x)));
        connectionScore += intersection.size / currentWords.size;
    }
    const avgConnection = recentHistory.length > 0 ? connectionScore / recentHistory.length : 0;
    __classPrivateFieldGet(this, _ConsciousnessProcessor_awarenessMetrics, "f").situationalAwareness = (__classPrivateFieldGet(this, _ConsciousnessProcessor_awarenessMetrics, "f").situationalAwareness * 0.8) + (avgConnection * 0.2);
    __classPrivateFieldGet(this, _ConsciousnessProcessor_awarenessMetrics, "f").situationalAwareness = Math.min(1, __classPrivateFieldGet(this, _ConsciousnessProcessor_awarenessMetrics, "f").situationalAwareness);
}, _ConsciousnessProcessor_updateContextHistory = function _ConsciousnessProcessor_updateContextHistory(entry) {
    __classPrivateFieldGet(this, _ConsciousnessProcessor_contextHistory, "f").push(entry);
    if (__classPrivateFieldGet(this, _ConsciousnessProcessor_contextHistory, "f").length > CONTEXT_WINDOW_SIZE) {
        __classPrivateFieldGet(this, _ConsciousnessProcessor_contextHistory, "f").shift(); // Remove the oldest entry
    }
}, _ConsciousnessProcessor_resetEmotionVector = function _ConsciousnessProcessor_resetEmotionVector() {
    return Object.keys(EMOTIONAL_LEXICON).reduce((acc, emotion) => {
        acc[emotion] = 0;
        return acc;
    }, {});
};
`` `
module.exports = ConsciousnessProcessor;
;
