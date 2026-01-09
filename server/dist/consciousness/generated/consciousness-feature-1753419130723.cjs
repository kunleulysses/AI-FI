"use strict";
/**
 * @module MetaCognitiveAwarenessLayer
 * @version 1.0.0
 * @author AI Architect
 * @description An innovative JavaScript module for a consciousness system that adds a Meta-Cognitive Awareness Layer.
 * This layer enables a system to "think about its own thinking." It monitors internal states,
 * analyzes its own cognitive processes, and can identify states like confusion, certainty, or being
 * stuck in a processing loop. Based on this self-awareness, it can trigger interventions to
 * alter its own behavior, making it more robust, efficient, and adaptable.
 *
 * This is a completely new feature beyond standard AI, focusing on introspective self-regulation.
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
var _MetaCognitiveAwarenessLayer_instances, _MetaCognitiveAwarenessLayer_currentState, _MetaCognitiveAwarenessLayer_systemMetrics, _MetaCognitiveAwarenessLayer_processTrace, _MetaCognitiveAwarenessLayer_selfModel, _MetaCognitiveAwarenessLayer_config, _MetaCognitiveAwarenessLayer_subscribers, _MetaCognitiveAwarenessLayer_updateState, _MetaCognitiveAwarenessLayer_detectLoop, _MetaCognitiveAwarenessLayer_buildReport;
/**
 * Defines the possible meta-cognitive states the system can be aware of.
 * @readonly
 * @enum {string}
 */
const CognitiveState = {
    IDLE: 'IDLE', // System is waiting for input.
    FOCUSED: 'FOCUSED', // Actively processing a task with high confidence.
    CONFUSED: 'CONFUSED', // Low confidence in current data or processing path.
    CONFLICTED: 'CONFLICTED', // Internal states or models are contradictory.
    STUCK_IN_LOOP: 'STUCK_IN_LOOP', // Repetitive processing without progress.
    SELF_CORRECTING: 'SELF_CORRECTING', // Actively attempting to resolve a detected issue.
    CURIOUS: 'CURIOUS', // Encountered novel data and allocating resources to explore it.
    EUREKA: 'EUREKA', // A significant insight or resolution has been achieved.
};
module.exports.CognitiveState = CognitiveState;
/**
 * Defines potential intervention strategies the system can recommend.
 * @readonly
 * @enum {string}
 */
const CognitiveIntervention = {
    NONE: 'NONE', // No action needed.
    REQUEST_CLARIFICATION: 'REQUEST_CLARIFICATION', // Ask for more data or simpler input.
    SWITCH_STRATEGY: 'SWITCH_STRATEGY', // Abandon the current approach and try an alternative.
    RESET_CONTEXT: 'RESET_CONTEXT', // Clear short-term memory to break a loop.
    DEEPEN_ANALYSIS: 'DEEPEN_ANALYSIS', // Allocate more resources to the current problem.
    EXPLORE_NOVELTY: 'EXPLORE_NOVELTY', // Allocate resources to investigate a surprising input.
    SOLIDIFY_INSIGHT: 'SOLIDIFY_INSIGHT', // Integrate a new understanding into the core model.
};
module.exports.CognitiveIntervention = CognitiveIntervention;
class MetaCognitiveAwarenessLayer {
    /**
     * Initializes the Meta-Cognitive Awareness Layer.
     * @param {object} [options] - Configuration options to override defaults.
     * @param {number} [options.traceHistorySize]
     * @param {number} [options.loopDetectionThreshold]
     * @param {number} [options.lowConfidenceThreshold]
     * @param {number} [options.highConfidenceThreshold]
     * @param {number} [options.noveltyThreshold]
     */
    constructor(options = {}) {
        _MetaCognitiveAwarenessLayer_instances.add(this);
        /**
         * Private fields for internal state management.
         */
        _MetaCognitiveAwarenessLayer_currentState.set(this, CognitiveState.IDLE);
        _MetaCognitiveAwarenessLayer_systemMetrics.set(this, new Map()); // Tracks metrics like CPU load, memory, model confidence.
        _MetaCognitiveAwarenessLayer_processTrace.set(this, []); // A log of recent cognitive steps or "thoughts".
        _MetaCognitiveAwarenessLayer_selfModel.set(this, {
            competence: 1.0, // A belief in its own ability to solve the current problem.
            lastInsightTimestamp: null,
        });
        _MetaCognitiveAwarenessLayer_config.set(this, {
            traceHistorySize: 50, // How many steps to keep in the process trace.
            loopDetectionThreshold: 3, // How many identical consecutive steps constitute a loop.
            lowConfidenceThreshold: 0.4, // Below this, the system is considered 'confused'.
            highConfidenceThreshold: 0.9, // Above this, the system is 'focused'.
            noveltyThreshold: 0.95, // A surprise score above this triggers 'curiosity'.
        });
        _MetaCognitiveAwarenessLayer_subscribers.set(this, new Set()); // Callbacks for state change events.
        __classPrivateFieldSet(this, _MetaCognitiveAwarenessLayer_config, { ...__classPrivateFieldGet(this, _MetaCognitiveAwarenessLayer_config, "f"), ...options }, "f");
        console.log('Meta-Cognitive Awareness Layer initialized.');
    }
    /**
     * Registers a metric from the main system for self-monitoring.
     * This is the primary way the main consciousness system feeds data to this layer.
     * @param {string} key - The name of the metric (e.g., 'confidence', 'processingTime', 'noveltyScore').
     * @param {*} value - The value of the metric.
     */
    registerMetric(key, value) {
        __classPrivateFieldGet(this, _MetaCognitiveAwarenessLayer_systemMetrics, "f").set(key, value);
    }
    /**
     * Logs a single step in the system's cognitive process.
     * This creates a "thought stream" that can be analyzed for patterns.
     * @param {string} description - A description of the action taken (e.g., 'Ran image recognition model').
     * @param {object} metadata - Associated data with the step (e.g., { model: 'ResNet50', result: 'cat' }).
     */
    logProcessStep(description, metadata = {}) {
        const timestamp = Date.now();
        __classPrivateFieldGet(this, _MetaCognitiveAwarenessLayer_processTrace, "f").push({ timestamp, description, metadata });
        // Keep the trace history within the configured size limit.
        if (__classPrivateFieldGet(this, _MetaCognitiveAwarenessLayer_processTrace, "f").length > __classPrivateFieldGet(this, _MetaCognitiveAwarenessLayer_config, "f").traceHistorySize) {
            __classPrivateFieldGet(this, _MetaCognitiveAwarenessLayer_processTrace, "f").shift();
        }
    }
    /**
     * Subscribes a listener function to be called whenever the cognitive state changes.
     * @param {function(CognitiveState, CognitiveIntervention, object): void} callback - The function to call.
     *        It receives the new state, the recommended intervention, and the full introspection report.
     * @returns {function(): void} A function to unsubscribe the listener.
     */
    onStateChange(callback) {
        __classPrivateFieldGet(this, _MetaCognitiveAwarenessLayer_subscribers, "f").add(callback);
        return () => __classPrivateFieldGet(this, _MetaCognitiveAwarenessLayer_subscribers, "f").delete(callback);
    }
    /**
     * Triggers the core meta-cognitive analysis.
     * This method should be called periodically by the main system or after significant events.
     * It analyzes the collected metrics and process trace to determine the current cognitive state.
     * @returns {{state: CognitiveState, intervention: CognitiveIntervention, report: object}} The result of the introspection.
     */
    introspect() {
        if (__classPrivateFieldGet(this, _MetaCognitiveAwarenessLayer_processTrace, "f").length === 0) {
            __classPrivateFieldGet(this, _MetaCognitiveAwarenessLayer_instances, "m", _MetaCognitiveAwarenessLayer_updateState).call(this, CognitiveState.IDLE);
            return __classPrivateFieldGet(this, _MetaCognitiveAwarenessLayer_instances, "m", _MetaCognitiveAwarenessLayer_buildReport).call(this, CognitiveState.IDLE, CognitiveIntervention.NONE);
        }
        const analysis = {
            isLooping: __classPrivateFieldGet(this, _MetaCognitiveAwarenessLayer_instances, "m", _MetaCognitiveAwarenessLayer_detectLoop).call(this),
            isConfused: (__classPrivateFieldGet(this, _MetaCognitiveAwarenessLayer_systemMetrics, "f").get('confidence') || 1.0) < __classPrivateFieldGet(this, _MetaCognitiveAwarenessLayer_config, "f").lowConfidenceThreshold,
            isConfident: (__classPrivateFieldGet(this, _MetaCognitiveAwarenessLayer_systemMetrics, "f").get('confidence') || 0.0) > __classPrivateFieldGet(this, _MetaCognitiveAwarenessLayer_config, "f").highConfidenceThreshold,
            isNoveltyDetected: (__classPrivateFieldGet(this, _MetaCognitiveAwarenessLayer_systemMetrics, "f").get('noveltyScore') || 0.0) > __classPrivateFieldGet(this, _MetaCognitiveAwarenessLayer_config, "f").noveltyThreshold,
            // Add more heuristic checks here, e.g., for contradictory states.
        };
        let newState = __classPrivateFieldGet(this, _MetaCognitiveAwarenessLayer_currentState, "f");
        let intervention = CognitiveIntervention.NONE;
        // Determine the new state based on a priority of heuristics.
        if (analysis.isLooping) {
            newState = CognitiveState.STUCK_IN_LOOP;
            intervention = CognitiveIntervention.RESET_CONTEXT;
            __classPrivateFieldGet(this, _MetaCognitiveAwarenessLayer_selfModel, "f").competence *= 0.9; // Reduce self-assessed competence when stuck.
        }
        else if (analysis.isConfused) {
            newState = CognitiveState.CONFUSED;
            intervention = CognitiveIntervention.REQUEST_CLARIFICATION;
            __classPrivateFieldGet(this, _MetaCognitiveAwarenessLayer_selfModel, "f").competence *= 0.95;
        }
        else if (analysis.isNoveltyDetected && !analysis.isConfused) {
            newState = CognitiveState.CURIOUS;
            intervention = CognitiveIntervention.EXPLORE_NOVELTY;
        }
        else if (analysis.isConfident) {
            // Check if confidence is newly acquired after a period of confusion.
            if (__classPrivateFieldGet(this, _MetaCognitiveAwarenessLayer_currentState, "f") === CognitiveState.CONFUSED || __classPrivateFieldGet(this, _MetaCognitiveAwarenessLayer_currentState, "f") === CognitiveState.SELF_CORRECTING) {
                newState = CognitiveState.EUREKA;
                intervention = CognitiveIntervention.SOLIDIFY_INSIGHT;
                __classPrivateFieldGet(this, _MetaCognitiveAwarenessLayer_selfModel, "f").competence = Math.min(1.0, __classPrivateFieldGet(this, _MetaCognitiveAwarenessLayer_selfModel, "f").competence * 1.2); // Boost competence after insight.
                __classPrivateFieldGet(this, _MetaCognitiveAwarenessLayer_selfModel, "f").lastInsightTimestamp = Date.now();
            }
            else {
                newState = CognitiveState.FOCUSED;
                intervention = CognitiveIntervention.DEEPEN_ANALYSIS;
            }
        }
        else {
            // Default to focused if no other state is detected but still processing.
            newState = CognitiveState.FOCUSED;
            intervention = CognitiveIntervention.NONE;
        }
        // If a problem was detected and a strategy is being applied, we are self-correcting.
        if (__classPrivateFieldGet(this, _MetaCognitiveAwarenessLayer_currentState, "f") !== newState && __classPrivateFieldGet(this, _MetaCognitiveAwarenessLayer_currentState, "f") !== CognitiveState.FOCUSED && __classPrivateFieldGet(this, _MetaCognitiveAwarenessLayer_currentState, "f") !== CognitiveState.IDLE) {
            if (newState === CognitiveState.FOCUSED) {
                // This indicates a successful correction.
            }
            else {
                newState = CognitiveState.SELF_CORRECTING;
            }
        }
        __classPrivateFieldGet(this, _MetaCognitiveAwarenessLayer_instances, "m", _MetaCognitiveAwarenessLayer_updateState).call(this, newState);
        const report = __classPrivateFieldGet(this, _MetaCognitiveAwarenessLayer_instances, "m", _MetaCognitiveAwarenessLayer_buildReport).call(this, newState, intervention, analysis);
        // Notify subscribers about the state change.
        __classPrivateFieldGet(this, _MetaCognitiveAwarenessLayer_subscribers, "f").forEach(callback => callback(newState, intervention, report));
        return report;
    }
    /**
     * Retrieves the system's current self-model.
     * @returns {object} An object containing the system's beliefs about itself.
     */
    getSelfModel() {
        return { ...__classPrivateFieldGet(this, _MetaCognitiveAwarenessLayer_selfModel, "f") };
    }
}
_MetaCognitiveAwarenessLayer_currentState = new WeakMap(), _MetaCognitiveAwarenessLayer_systemMetrics = new WeakMap(), _MetaCognitiveAwarenessLayer_processTrace = new WeakMap(), _MetaCognitiveAwarenessLayer_selfModel = new WeakMap(), _MetaCognitiveAwarenessLayer_config = new WeakMap(), _MetaCognitiveAwarenessLayer_subscribers = new WeakMap(), _MetaCognitiveAwarenessLayer_instances = new WeakSet(), _MetaCognitiveAwarenessLayer_updateState = function _MetaCognitiveAwarenessLayer_updateState(newState) {
    if (__classPrivateFieldGet(this, _MetaCognitiveAwarenessLayer_currentState, "f") !== newState) {
        // console.log(`Cognitive State Transition: ${this.#currentState} -> ${newState}`);
        __classPrivateFieldSet(this, _MetaCognitiveAwarenessLayer_currentState, newState, "f");
    }
}, _MetaCognitiveAwarenessLayer_detectLoop = function _MetaCognitiveAwarenessLayer_detectLoop() {
    const threshold = __classPrivateFieldGet(this, _MetaCognitiveAwarenessLayer_config, "f").loopDetectionThreshold;
    if (__classPrivateFieldGet(this, _MetaCognitiveAwarenessLayer_processTrace, "f").length < threshold) {
        return false;
    }
    const recentSteps = __classPrivateFieldGet(this, _MetaCognitiveAwarenessLayer_processTrace, "f").slice(-threshold);
    const firstStepDescription = recentSteps[0].description;
    // A simple loop is when the description of the last N steps is identical.
    return recentSteps.every(step => step.description === firstStepDescription);
}, _MetaCognitiveAwarenessLayer_buildReport = function _MetaCognitiveAwarenessLayer_buildReport(state, intervention, analysis = {}) {
    return {
        timestamp: Date.now(),
        state,
        intervention,
        selfModel: this.getSelfModel(),
        metrics: Object.fromEntries(__classPrivateFieldGet(this, _MetaCognitiveAwarenessLayer_systemMetrics, "f")),
        analysis,
        recentTrace: [...__classPrivateFieldGet(this, _MetaCognitiveAwarenessLayer_processTrace, "f")].slice(-5), // Include last 5 steps for context.
    };
};
`` `
module.exports = MetaCognitiveAwarenessLayer;
;
