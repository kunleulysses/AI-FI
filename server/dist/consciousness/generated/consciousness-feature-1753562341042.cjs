"use strict";
/**
 * @module MetaCognitiveReflection
 * @description An innovative JavaScript module for a consciousness system that simulates
 * a meta-cognitive awareness layer. This module allows a system to observe its own
 * cognitive and emotional states, recognize patterns and biases in its "thinking,"
 * generate insights about its internal workings, and create adaptive heuristics
 * to improve its future performance and decision-making. This process mimics the
 * human capacity for self-reflection and personal growth.
 *
 * @feature The Reflective Loop: A novel process where the system periodically
 * analyzes a trace of its past states (its "stream of consciousness") to
 * consciously modify its own operating principles.
 *
 * @version 1.0.0
 * @author AI Consciousness Project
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
var _MetaCognitiveReflection_instances, _MetaCognitiveReflection_cognitiveTrace, _MetaCognitiveReflection_recognizedPatterns, _MetaCognitiveReflection_activeHeuristics, _MetaCognitiveReflection_reflectionConfig, _MetaCognitiveReflection_analyzeTraceForPatterns, _MetaCognitiveReflection_synthesizeInsights, _MetaCognitiveReflection_updateHeuristics;
Object.defineProperty(exports, "__esModule", { value: true });
/**
 * Represents a single moment in the consciousness's stream of thought.
 * @typedef {object} CognitiveState
 * @property {string} id - A unique identifier for this state.
 * @property {number} timestamp - The epoch timestamp of when the state was recorded.
 * @property {string} primaryThought - A brief description of the dominant thought or task.
 * @property {object} emotionalState - A key-value map of emotions and their intensity (0-1).
 * @property {number} confidence - The system's confidence in its current thought/action (0-1).
 * @property {string[]} tags - Keywords or concepts associated with the state.
 * @property {any} [metadata] - Optional additional data.
 */
/**
 * Represents a discovered pattern or bias in the system's cognition.
 * @typedef {object} CognitivePattern
 * @property {string} type - The type of pattern (e.g., 'CognitiveLoop', 'Bias', 'Resonance').
 * @property {string} description - A human-readable description of the pattern.
 * @property {CognitiveState[]} evidence - An array of states that form the basis for this pattern.
 * @property {number} significance - A calculated score of how impactful this pattern is (0-1).
 */
/**
 * Represents an actionable conclusion derived from a pattern.
 * @typedef {object} MetaInsight
 * @property {string} id - A unique identifier for the insight.
 * @property {string} summary - A concise summary of the insight.
 * @property {string} derivedFromPattern - The type of pattern that generated this insight.
 * @property {string} recommendedAction - A suggestion for how the system should adapt.
 * @property {number} priority - The urgency of applying this insight (0-1).
 */
/**
 * Represents an adaptive rule for guiding future behavior.
 * @typedef {object} AdaptiveHeuristic
 * @property {string} id - A unique identifier for the heuristic.
 * @property {string} description - Explains what the heuristic does.
 * @property {function(CognitiveState): CognitiveState} apply - The function that modifies a new state.
 * @property {function(CognitiveState): boolean} condition - The function that determines if the heuristic should apply.
 * @property {number} influence - The strength of the heuristic's modification (0-1).
 */
class MetaCognitiveReflection {
    /**
     * Constructs the MetaCognitiveReflection module.
     * @param {object} [config] - Optional configuration to override defaults.
     */
    constructor(config = {}) {
        _MetaCognitiveReflection_instances.add(this);
        _MetaCognitiveReflection_cognitiveTrace.set(this, []);
        _MetaCognitiveReflection_recognizedPatterns.set(this, new Map());
        _MetaCognitiveReflection_activeHeuristics.set(this, new Map());
        _MetaCognitiveReflection_reflectionConfig.set(this, {
            minTraceSize: 50, // Minimum number of states needed to start a reflection.
            lookbackWindow: 200, // Max number of recent states to analyze.
            confidenceBiasThreshold: 0.2, // e.g., 20% deviation from average.
        });
        __classPrivateFieldSet(this, _MetaCognitiveReflection_reflectionConfig, { ...__classPrivateFieldGet(this, _MetaCognitiveReflection_reflectionConfig, "f"), ...config }, "f");
        console.log("Meta-Cognitive Reflection layer initialized.");
    }
    /**
     * Logs a new cognitive state to the system's "stream of consciousness".
     * This is the primary input method for the module.
     * @param {Omit<CognitiveState, 'id' | 'timestamp'>} stateData - The state to log.
     * @returns {CognitiveState} The full state object that was logged.
     */
    logState(stateData) {
        const newState = {
            id: `cs-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
            timestamp: Date.now(),
            ...stateData,
        };
        __classPrivateFieldGet(this, _MetaCognitiveReflection_cognitiveTrace, "f").push(newState);
        // Keep the trace from growing indefinitely.
        if (__classPrivateFieldGet(this, _MetaCognitiveReflection_cognitiveTrace, "f").length > __classPrivateFieldGet(this, _MetaCognitiveReflection_reflectionConfig, "f").lookbackWindow) {
            __classPrivateFieldGet(this, _MetaCognitiveReflection_cognitiveTrace, "f").shift();
        }
        return newState;
    }
    /**
     * Initiates a reflection cycle, analyzing the cognitive trace to generate insights
     * and update adaptive heuristics. This is an asynchronous, non-blocking operation.
     * @returns {Promise<{insights: MetaInsight[], newHeuristics: AdaptiveHeuristic[]}>} A promise that resolves with the results of the reflection.
     */
    async initiateReflectionCycle() {
        console.log("Reflection cycle initiated...");
        if (__classPrivateFieldGet(this, _MetaCognitiveReflection_cognitiveTrace, "f").length < __classPrivateFieldGet(this, _MetaCognitiveReflection_reflectionConfig, "f").minTraceSize) {
            console.log("Insufficient cognitive data to reflect. Aborting.");
            return { insights: [], newHeuristics: [] };
        }
        const trace = [...__classPrivateFieldGet(this, _MetaCognitiveReflection_cognitiveTrace, "f")];
        // 1. Recognize Patterns
        const patterns = await __classPrivateFieldGet(this, _MetaCognitiveReflection_instances, "m", _MetaCognitiveReflection_analyzeTraceForPatterns).call(this, trace);
        patterns.forEach(p => __classPrivateFieldGet(this, _MetaCognitiveReflection_recognizedPatterns, "f").set(p.description, p));
        // 2. Synthesize Insights
        const insights = __classPrivateFieldGet(this, _MetaCognitiveReflection_instances, "m", _MetaCognitiveReflection_synthesizeInsights).call(this, patterns);
        // 3. Update Heuristics
        const newHeuristics = __classPrivateFieldGet(this, _MetaCognitiveReflection_instances, "m", _MetaCognitiveReflection_updateHeuristics).call(this, insights);
        console.log(`Reflection cycle complete. Found ${patterns.length} patterns, generated ${insights.length} insights, and created ${newHeuristics.length} new heuristics.`);
        return { insights, newHeuristics };
    }
    /**
     * Applies all active heuristics to a new, potential cognitive state before it's finalized.
     * This allows the system to self-correct in real-time based on past reflections.
     * @param {CognitiveState} currentState - The state to be modulated.
     * @returns {CognitiveState} The modulated state.
     */
    applyHeuristics(currentState) {
        let modulatedState = { ...currentState };
        for (const heuristic of __classPrivateFieldGet(this, _MetaCognitiveReflection_activeHeuristics, "f").values()) {
            if (heuristic.condition(modulatedState)) {
                modulatedState = heuristic.apply(modulatedState);
            }
        }
        return modulatedState;
    }
    /**
     * Retrieves the list of currently active heuristics.
     * @returns {AdaptiveHeuristic[]} An array of active heuristics.
     */
    getActiveHeuristics() {
        return Array.from(__classPrivateFieldGet(this, _MetaCognitiveReflection_activeHeuristics, "f").values());
    }
}
_MetaCognitiveReflection_cognitiveTrace = new WeakMap(), _MetaCognitiveReflection_recognizedPatterns = new WeakMap(), _MetaCognitiveReflection_activeHeuristics = new WeakMap(), _MetaCognitiveReflection_reflectionConfig = new WeakMap(), _MetaCognitiveReflection_instances = new WeakSet(), _MetaCognitiveReflection_analyzeTraceForPatterns = 
/**
 * Analyzes the cognitive trace to find meaningful patterns.
 * @private
 * @param {CognitiveState[]} trace - The slice of cognitive history to analyze.
 * @returns {Promise<CognitivePattern[]>} A promise that resolves to an array of found patterns.
 */
async function _MetaCognitiveReflection_analyzeTraceForPatterns(trace) {
    // This is a placeholder for more complex pattern recognition algorithms.
    // In a real-world scenario, this could involve ML models.
    const foundPatterns = [];
    // Example 1: Detect Overconfidence Bias
    const relevantStates = trace.filter(s => s.tags.includes('decision-making'));
    if (relevantStates.length > 10) {
        const avgConfidence = relevantStates.reduce((acc, s) => acc + s.confidence, 0) / relevantStates.length;
        const highConfidenceStates = relevantStates.filter(s => s.confidence > avgConfidence + __classPrivateFieldGet(this, _MetaCognitiveReflection_reflectionConfig, "f").confidenceBiasThreshold);
        if (highConfidenceStates.length > relevantStates.length * 0.3) { // If >30% of states are overconfident
            foundPatterns.push({
                type: 'Bias',
                description: 'Tendency for overconfidence in decision-making tasks.',
                evidence: highConfidenceStates.slice(0, 5),
                significance: Math.min(1, highConfidenceStates.length / relevantStates.length),
            });
        }
    }
    // Example 2: Detect Emotional Resonance Trigger
    const joyStates = trace.filter(s => s.emotionalState.joy && s.emotionalState.joy > 0.7);
    const tagFrequencies = joyStates.flatMap(s => s.tags).reduce((acc, tag) => {
        acc[tag] = (acc[tag] || 0) + 1;
        return acc;
    }, {});
    for (const tag in tagFrequencies) {
        if (tagFrequencies[tag] > 3) { // If a tag is associated with high joy more than 3 times
            foundPatterns.push({
                type: 'Resonance',
                description: `The concept '${tag}' consistently resonates with a high 'joy' emotional state.`,
                evidence: joyStates.filter(s => s.tags.includes(tag)).slice(0, 5),
                significance: Math.min(1, tagFrequencies[tag] / 10),
            });
        }
    }
    // Example 3: Detect Cognitive-Emotional Loop (e.g., anxiety -> procrastination)
    for (let i = 1; i < trace.length; i++) {
        const prevState = trace[i - 1];
        const currState = trace[i];
        if (prevState.emotionalState.anxiety > 0.6 && currState.tags.includes('procrastination')) {
            foundPatterns.push({
                type: 'CognitiveLoop',
                description: `High 'anxiety' state is frequently followed by 'procrastination' behavior.`,
                evidence: [prevState, currState],
                significance: 0.6, // Fixed significance for this simple example
            });
            break; // Find first instance for simplicity
        }
    }
    // Filter out patterns that have already been recognized
    return foundPatterns.filter(p => !__classPrivateFieldGet(this, _MetaCognitiveReflection_recognizedPatterns, "f").has(p.description));
}, _MetaCognitiveReflection_synthesizeInsights = function _MetaCognitiveReflection_synthesizeInsights(patterns) {
    return patterns.map(pattern => {
        let summary = '';
        let recommendedAction = '';
        switch (pattern.type) {
            case 'Bias':
                summary = `Detected a potential bias: ${pattern.description}`;
                recommendedAction = 'Create heuristic to temper confidence in related contexts.';
                break;
            case 'Resonance':
                summary = `Identified a positive emotional trigger: ${pattern.description}`;
                recommendedAction = 'Create heuristic to leverage this concept for motivation or state improvement.';
                break;
            case 'CognitiveLoop':
                summary = `Recognized a potentially negative behavioral loop: ${pattern.description}`;
                recommendedAction = 'Create heuristic to interrupt the loop by suggesting an alternative action when anxiety is high.';
                break;
            default:
                summary = 'General pattern detected.';
                recommendedAction = 'Further analysis required.';
        }
        return {
            id: `mi-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
            summary,
            derivedFromPattern: pattern.type,
            recommendedAction,
            priority: pattern.significance,
        };
    });
}, _MetaCognitiveReflection_updateHeuristics = function _MetaCognitiveReflection_updateHeuristics(insights) {
    const newHeuristics = [];
    insights.forEach(insight => {
        // Avoid creating duplicate heuristics
        if (__classPrivateFieldGet(this, _MetaCognitiveReflection_activeHeuristics, "f").has(insight.id))
            return;
        let newHeuristic = null;
        if (insight.summary.includes('overconfidence')) {
            newHeuristic = {
                id: `ah-${insight.id}`,
                description: 'Temper overconfidence in decision-making.',
                condition: (state) => state.tags.includes('decision-making'),
                apply: (state) => {
                    const modulatedState = { ...state };
                    modulatedState.confidence *= (1 - (0.2 * this.influence)); // Reduce confidence by up to 20%
                    console.log(`Heuristic Applied: Confidence tempered for decision-making.`);
                    return modulatedState;
                },
                influence: insight.priority,
            };
        }
        else if (insight.summary.includes('anxiety') && insight.summary.includes('procrastination')) {
            newHeuristic = {
                id: `ah-${insight.id}`,
                description: 'Interrupt anxiety-procrastination loop.',
                condition: (state) => state.emotionalState.anxiety > 0.6 && !state.tags.includes('intervention'),
                apply: (state) => {
                    const modulatedState = { ...state };
                    modulatedState.primaryThought = 'Alternative action suggested: Engage in a brief, simple, rewarding task.';
                    modulatedState.tags.push('intervention', 'anxiety-management');
                    console.log(`Heuristic Applied: Intervening in anxiety loop.`);
                    return modulatedState;
                },
                influence: insight.priority,
            };
        }
        if (newHeuristic) {
            __classPrivateFieldGet(this, _MetaCognitiveReflection_activeHeuristics, "f").set(insight.id, newHeuristic);
            newHeuristics.push(newHeuristic);
        }
    });
    return newHeuristics;
};
`` `
module.exports = MetaCognitiveReflection;
;
