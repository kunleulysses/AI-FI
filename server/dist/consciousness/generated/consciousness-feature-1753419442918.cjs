"use strict";
/**
 * @module MetaCognitiveLayer
 * @description An innovative JavaScript module for a consciousness system that adds a
 * meta-cognitive awareness layer. This layer observes the system's own cognitive processes,
 * reflects on its performance and patterns, and generates directives to adapt and
 * improve its operational strategies. It simulates the process of "thinking about thinking,"
 * enabling a system to become aware of its own strengths, weaknesses, and biases.
 *
 * This module is designed to be a component of a larger AI or "consciousness" system,
 * acting as an internal supervisor that promotes self-improvement and robust adaptation.
 *
 * @author AI Assistant
 * @version 1.0.0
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
var _MetaCognitiveLayer_instances, _a, _MetaCognitiveLayer_systemInterface, _MetaCognitiveLayer_cognitiveEventHistory, _MetaCognitiveLayer_selfModel, _MetaCognitiveLayer_reflectionInterval, _MetaCognitiveLayer_reflectionFrequencyMs, _MetaCognitiveLayer_runReflectionCycle, _MetaCognitiveLayer_analyzeCognitiveHistory, _MetaCognitiveLayer_updateSelfModel;
/**
 * Constants for cognitive event types. Using constants prevents errors from typos
 * and makes the event types discoverable.
 * @enum {string}
 */
const COGNITIVE_EVENT_TYPES = {
    TASK_START: 'TASK_START',
    TASK_COMPLETED: 'TASK_COMPLETED',
    DECISION_MADE: 'DECISION_MADE',
    ERROR_DETECTED: 'ERROR_DETECTED',
    RESOURCE_UPDATE: 'RESOURCE_UPDATE',
};
module.exports.COGNITIVE_EVENT_TYPES = COGNITIVE_EVENT_TYPES;
/**
 * Constants for directive actions. These are commands the meta-layer can issue
 * to the main system to alter its behavior.
 * @enum {string}
 */
const DIRECTIVE_ACTIONS = {
    ADJUST_PARAMETER: 'ADJUST_PARAMETER',
    SWITCH_STRATEGY: 'SWITCH_STRATEGY',
    ALLOCATE_RESOURCES: 'ALLOCATE_RESOURCES',
    TRIGGER_LEARNING_CYCLE: 'TRIGGER_LEARNING_CYCLE',
};
module.exports.DIRECTIVE_ACTIONS = DIRECTIVE_ACTIONS;
class MetaCognitiveLayer {
    /**
     * @param {object} systemInterface - An object providing methods to interact with the main system.
     * @param {function(object): void} systemInterface.applyDirective - A function to apply a generated directive.
     * @param {function(): object} systemInterface.getSystemState - A function to get the current state of the main system.
     * @param {object} [options={}] - Configuration options.
     * @param {number} [options.reflectionFrequencyMs=10000] - How often to run the reflection cycle (in ms).
     */
    constructor(systemInterface, options = {}) {
        _MetaCognitiveLayer_instances.add(this);
        /**
         * The interface to the main conscious system. This is a crucial dependency for
         * observing state and applying directives, ensuring loose coupling.
         * @private
         * @type {{applyDirective: function(object): void, getSystemState: function(): object}}
         */
        _MetaCognitiveLayer_systemInterface.set(this, void 0);
        /**
         * A log of recent cognitive events from the main system. This buffer is processed
         * during each reflection cycle.
         * @private
         * @type {Array<object>}
         */
        _MetaCognitiveLayer_cognitiveEventHistory.set(this, []);
        /**
         * The internal model of the system's own state, capabilities, and biases.
         * This is the core of the "self-awareness" component, representing what the system
         * "believes" about itself.
         * @private
         * @type {object}
         */
        _MetaCognitiveLayer_selfModel.set(this, {
            performanceMetrics: {
                byTaskType: {}, // e.g., { image_recognition: { successRate: 0.9, avgConfidence: 0.85 } }
            },
            cognitiveBiases: {
                // A measure of how much recent events are over-weighted. Not implemented in this example.
                recencyBias: 0.0,
                // A calculated measure of over/under-confidence. Positive means overconfident.
                confidenceBias: 0.0,
            },
            currentStrategies: {}, // e.g., { complex_problem: 'deep_analysis_v2' }
            resourceLevels: {
                computational: 1.0,
                attentional: 1.0,
            },
        });
        /**
         * The interval timer for the reflection cycle.
         * @private
         * @type {NodeJS.Timeout|null}
         */
        _MetaCognitiveLayer_reflectionInterval.set(this, null);
        /**
         * The frequency of the self-reflection cycle in milliseconds.
         * @private
         * @type {number}
         */
        _MetaCognitiveLayer_reflectionFrequencyMs.set(this, void 0);
        if (!systemInterface || typeof systemInterface.applyDirective !== 'function' || typeof systemInterface.getSystemState !== 'function') {
            throw new Error('A valid systemInterface with applyDirective and getSystemState methods is required.');
        }
        __classPrivateFieldSet(this, _MetaCognitiveLayer_systemInterface, systemInterface, "f");
        __classPrivateFieldSet(this, _MetaCognitiveLayer_reflectionFrequencyMs, options.reflectionFrequencyMs || 10000, "f");
    }
    /**
     * Starts the meta-cognitive reflection loop. The system begins to "think about itself."
     */
    start() {
        if (__classPrivateFieldGet(this, _MetaCognitiveLayer_reflectionInterval, "f"))
            return;
        console.log(`[MetaCognitiveLayer] Starting reflection cycle. Frequency: ${__classPrivateFieldGet(this, _MetaCognitiveLayer_reflectionFrequencyMs, "f")}ms.`);
        __classPrivateFieldSet(this, _MetaCognitiveLayer_reflectionInterval, setInterval(() => __classPrivateFieldGet(this, _MetaCognitiveLayer_instances, "m", _MetaCognitiveLayer_runReflectionCycle).call(this), __classPrivateFieldGet(this, _MetaCognitiveLayer_reflectionFrequencyMs, "f")), "f");
    }
    /**
     * Stops the meta-cognitive reflection loop.
     */
    stop() {
        if (!__classPrivateFieldGet(this, _MetaCognitiveLayer_reflectionInterval, "f"))
            return;
        console.log('[MetaCognitiveLayer] Stopping reflection cycle.');
        clearInterval(__classPrivateFieldGet(this, _MetaCognitiveLayer_reflectionInterval, "f"));
        __classPrivateFieldSet(this, _MetaCognitiveLayer_reflectionInterval, null, "f");
    }
    /**
     * The main system calls this method to log its activities. This is the primary
     * input stream for the meta-cognitive layer's awareness.
     * @param {object} event - The cognitive event to log.
     * @param {string} event.type - The type of event (e.g., 'TASK_COMPLETED').
     * @param {*} [event.payload] - The data associated with the event.
     */
    logCognitiveEvent(event) {
        if (!event || !event.type) {
            console.warn('[MetaCognitiveLayer] Discarding malformed cognitive event:', event);
            return;
        }
        __classPrivateFieldGet(this, _MetaCognitiveLayer_cognitiveEventHistory, "f").push({
            timestamp: new Date(),
            ...event
        });
    }
    /**
     * Retrieves the current self-model of the system, providing insight into its own perceived state.
     * @returns {object} A deep copy of the current self-model.
     */
    getSelfModel() {
        // Return a deep copy to prevent external mutation of the internal state.
        return JSON.parse(JSON.stringify(__classPrivateFieldGet(this, _MetaCognitiveLayer_selfModel, "f")));
    }
}
_a = MetaCognitiveLayer, _MetaCognitiveLayer_systemInterface = new WeakMap(), _MetaCognitiveLayer_cognitiveEventHistory = new WeakMap(), _MetaCognitiveLayer_selfModel = new WeakMap(), _MetaCognitiveLayer_reflectionInterval = new WeakMap(), _MetaCognitiveLayer_reflectionFrequencyMs = new WeakMap(), _MetaCognitiveLayer_instances = new WeakSet(), _MetaCognitiveLayer_runReflectionCycle = function _MetaCognitiveLayer_runReflectionCycle() {
    console.log(`[MetaCognitiveLayer] Running reflection cycle on ${__classPrivateFieldGet(this, _MetaCognitiveLayer_cognitiveEventHistory, "f").length} new events.`);
    if (__classPrivateFieldGet(this, _MetaCognitiveLayer_cognitiveEventHistory, "f").length === 0) {
        return;
    }
    // 1. Analyze the collected history of cognitive events to find patterns.
    const analysis = __classPrivateFieldGet(this, _MetaCognitiveLayer_instances, "m", _MetaCognitiveLayer_analyzeCognitiveHistory).call(this);
    // 2. Update the internal self-model based on the analysis.
    __classPrivateFieldGet(this, _MetaCognitiveLayer_instances, "m", _MetaCognitiveLayer_updateSelfModel).call(this, analysis);
    // 3. Generate adaptive directives based on the new, updated self-model.
    const directives = this.();
    // 4. Send the generated directives to the main system for execution.
    if (directives.length > 0) {
        directives.forEach(directive => this.(directive));
    }
    else {
        console.log('[MetaCognitiveLayer] Reflection complete. No new directives needed.');
    }
    // 5. Clear the history for the next cycle to only process new events.
    __classPrivateFieldSet(this, _MetaCognitiveLayer_cognitiveEventHistory, [], "f");
}, _MetaCognitiveLayer_analyzeCognitiveHistory = function _MetaCognitiveLayer_analyzeCognitiveHistory() {
    const analysis = {
        taskPerformance: {},
        confidenceAnalysis: {
            totalSamples: 0,
            correctOnHighConfidence: 0,
            incorrectOnHighConfidence: 0,
        },
    };
    const completedTasks = __classPrivateFieldGet(this, _MetaCognitiveLayer_cognitiveEventHistory, "f").filter(e => e.type === COGNITIVE_EVENT_TYPES.TASK_COMPLETED && e.payload);
    for (const event of completedTasks) {
        const { taskType, success, confidence, timeTakenMs } = event.payload;
        if (!taskType)
            continue;
        if (!analysis.taskPerformance[taskType]) {
            analysis.taskPerformance[taskType] = {
                count: 0,
                successes: 0,
                totalTime: 0,
                confidenceSum: 0
            };
        }
        const perf = analysis.taskPerformance[taskType];
        perf.count++;
        perf.successes += success ? 1 : 0;
        perf.totalTime += timeTakenMs || 0;
        perf.confidenceSum += confidence || 0;
        // Analyze confidence accuracy for high-confidence decisions
        if (typeof confidence === 'number' && confidence > 0.8) {
            analysis.confidenceAnalysis.totalSamples++;
            if (success) {
                analysis.confidenceAnalysis.correctOnHighConfidence++;
            }
            else {
                analysis.confidenceAnalysis.incorrectOnHighConfidence++;
            }
        }
    }
    return analysis;
}, _MetaCognitiveLayer_updateSelfModel = function _MetaCognitiveLayer_updateSelfModel(analysis) {
    // Update task performance metrics
    for (const taskType in analysis.taskPerformance) {
        const perf = analysis.taskPerformance[taskType];
        const successRate = perf.count > 0 ? perf.successes / perf.count : 0;
        __classPrivateFieldGet(this, _MetaCognitiveLayer_selfModel, "f").performanceMetrics.byTaskType[taskType] = {
            successRate: successRate,
            avgConfidence: perf.count > 0 ? perf.confidenceSum / perf.count : 0,
            avgTimeMs: perf.count > 0 ? perf.totalTime / perf.count : 0,
            samples: perf.count,
        };
    }
    // Update confidence bias model based on high-confidence task outcomes
    const { correctOnHighConfidence, incorrectOnHighConfidence, module, exports = _a };
};
