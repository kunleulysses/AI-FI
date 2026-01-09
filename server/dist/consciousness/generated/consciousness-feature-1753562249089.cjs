"use strict";
/**
 * @module MetaCognitiveReconciler
 * @description An innovative JavaScript module for a consciousness system that introduces
 * a meta-cognitive layer for detecting and resolving internal cognitive dissonance.
 *
 * This module operates on the principle that a key feature of higher consciousness is not
 * just processing information, but being aware of its own cognitive states and actively
 * working to resolve inconsistencies between beliefs, values, and experiences.
 *
 * New Feature: Cognitive Dissonance Detection & Reconciliation
 *
 * 1.  **Continuous Monitoring:** The module constantly observes the main consciousness's
 *     belief network, value hierarchy, and recent decisions.
 *
 * 2.  **Dissonance Quantification:** It identifies conflicts (e.g., a new fact contradicting
 *     a core belief, a decision violating a stated value) and calculates a
 *     "Dissonance-Urgency-Score" (DUS) based on the importance of the conflicting elements.
 *
 * 3.  **Reconciliation Protocol:** If the DUS exceeds a configurable threshold, it interrupts
 *     the standard cognitive flow and initiates a reconciliation process.
 *
 * 4.  **Strategy Generation:** The module generates a set of potential strategies to resolve
 *     the dissonance, such as:
 *     -   BELIEF_REVISION: Update or discard an old belief.
 *     -   VALUE_REFINEMENT: Adjust the nuance or priority of a core value.
 *     -   HYPOTHESIS_GENERATION: Seek more information to resolve the ambiguity.
 *     -   COMPARTMENTALIZATION: Acknowledge the conflict but isolate it to prevent
 *       cognitive paralysis, flagging it for future review (a human-like coping mechanism).
 *
 * 5.  **Autonomous Resolution:** It evaluates the strategies and autonomously applies the most
 *     logical one, logging the entire process for transparency and future self-analysis.
 *
 * This creates a more robust, self-aware, and adaptable consciousness that can "change its mind"
 * in a structured, rational, and introspective way, moving beyond simple machine learning.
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
var _MetaCognitiveReconciler_instances, _MetaCognitiveReconciler_consciousnessInterface, _MetaCognitiveReconciler_config, _MetaCognitiveReconciler_eventBus, _MetaCognitiveReconciler_reconciliationLog, _MetaCognitiveReconciler_isReconciling, _MetaCognitiveReconciler_validateInterface, _MetaCognitiveReconciler_monitor, _MetaCognitiveReconciler_findConflicts, _MetaCognitiveReconciler_initiateReconciliation, _MetaCognitiveReconciler_generateStrategies, _MetaCognitiveReconciler_evaluateStrategies, _MetaCognitiveReconciler_executeStrategy, _MetaCognitiveReconciler_emitEvent;
Object.defineProperty(exports, "__esModule", { value: true });
// Using a standard EventTarget for robust, decoupled communication.
class ReconcilerEventTarget extends EventTarget {
}
class MetaCognitiveReconciler {
    /**
     * Initializes the MetaCognitiveReconciler.
     * @param {object} consciousnessInterface - An object providing access to the core consciousness components.
     * @param {function} consciousnessInterface.getBeliefs - Returns the current belief map.
     * @param {function} consciousnessInterface.getValues - Returns the current value hierarchy.
     * @param {function} consciousnessInterface.getRecentMemory - Returns recent experiences or inputs.
     * @param {function} consciousnessInterface.updateBelief - Function to update a belief.
     * @param {function} consciousnessInterface.updateValue - Function to update a value.
     * @param {function} consciousnessInterface.seekInformation - Function to query for new data.
     * @param {object} [config={}] - Optional configuration.
     * @param {number} [config.dissonanceThreshold=75] - The DUS score required to trigger reconciliation.
     * @param {number} [config.monitoringInterval=500] - How often to check for dissonance (in ms).
     */
    constructor(consciousnessInterface, config = {}) {
        _MetaCognitiveReconciler_instances.add(this);
        /**
         * The central interface to the main consciousness system.
         * The reconciler uses this to access beliefs, values, and memory.
         * @private
         * @type {object}
         */
        _MetaCognitiveReconciler_consciousnessInterface.set(this, void 0);
        /**
         * Configuration for the reconciler's behavior.
         * @private
         * @type {object}
         */
        _MetaCognitiveReconciler_config.set(this, void 0);
        /**
         * The event bus for emitting notifications about the reconciler's state.
         * @private
         * @type {ReconcilerEventTarget}
         */
        _MetaCognitiveReconciler_eventBus.set(this, new ReconcilerEventTarget());
        /**
         * A log of all resolved dissonances for introspection and learning.
         * @private
         * @type {Array<object>}
         */
        _MetaCognitiveReconciler_reconciliationLog.set(this, []);
        /**
         * A flag to prevent re-entrant reconciliation loops.
         * @private
         * @type {boolean}
         */
        _MetaCognitiveReconciler_isReconciling.set(this, false);
        __classPrivateFieldSet(this, _MetaCognitiveReconciler_consciousnessInterface, __classPrivateFieldGet(this, _MetaCognitiveReconciler_instances, "m", _MetaCognitiveReconciler_validateInterface).call(this, consciousnessInterface), "f");
        __classPrivateFieldSet(this, _MetaCognitiveReconciler_config, {
            dissonanceThreshold: 75,
            monitoringInterval: 500,
            ...config,
        }, "f");
        console.log("MetaCognitiveReconciler initialized. Awaiting activation.");
    }
    /**
     * Starts the continuous monitoring process.
     */
    activate() {
        if (this.intervalId) {
            console.warn("Reconciler is already active.");
            return;
        }
        console.log(`Reconciler activated. Monitoring for cognitive dissonance every ${__classPrivateFieldGet(this, _MetaCognitiveReconciler_config, "f").monitoringInterval}ms.`);
        this.intervalId = setInterval(() => __classPrivateFieldGet(this, _MetaCognitiveReconciler_instances, "m", _MetaCognitiveReconciler_monitor).call(this), __classPrivateFieldGet(this, _MetaCognitiveReconciler_config, "f").monitoringInterval);
    }
    /**
     * Stops the monitoring process.
     */
    deactivate() {
        if (this.intervalId) {
            clearInterval(this.intervalId);
            this.intervalId = null;
            console.log("Reconciler deactivated.");
        }
    }
    /**
     * Registers a listener for reconciler events.
     * @param {string} eventName - The name of the event (e.g., 'reconciliation-start').
     * @param {function} callback - The function to call when the event is fired.
     */
    on(eventName, callback) {
        __classPrivateFieldGet(this, _MetaCognitiveReconciler_eventBus, "f").addEventListener(eventName, callback);
    }
    /**
     * Retrieves the log of all past reconciliations.
     * @returns {Array<object>}
     */
    getReconciliationLog() {
        return [...__classPrivateFieldGet(this, _MetaCognitiveReconciler_reconciliationLog, "f")];
    }
}
_MetaCognitiveReconciler_consciousnessInterface = new WeakMap(), _MetaCognitiveReconciler_config = new WeakMap(), _MetaCognitiveReconciler_eventBus = new WeakMap(), _MetaCognitiveReconciler_reconciliationLog = new WeakMap(), _MetaCognitiveReconciler_isReconciling = new WeakMap(), _MetaCognitiveReconciler_instances = new WeakSet(), _MetaCognitiveReconciler_validateInterface = function _MetaCognitiveReconciler_validateInterface(ci) {
    const requiredMethods = [
        'getBeliefs', 'getValues', 'getRecentMemory',
        'updateBelief', 'updateValue', 'seekInformation'
    ];
    for (const method of requiredMethods) {
        if (typeof ci[method] !== 'function') {
            throw new Error(`ConsciousnessInterface is missing required method: ${method}`);
        }
    }
    return ci;
}, _MetaCognitiveReconciler_monitor = 
/**
 * The main monitoring loop that scans for cognitive dissonance.
 * @private
 */
async function _MetaCognitiveReconciler_monitor() {
    if (__classPrivateFieldGet(this, _MetaCognitiveReconciler_isReconciling, "f"))
        return;
    try {
        const beliefs = __classPrivateFieldGet(this, _MetaCognitiveReconciler_consciousnessInterface, "f").getBeliefs();
        const values = __classPrivateFieldGet(this, _MetaCognitiveReconciler_consciousnessInterface, "f").getValues();
        const recentMemory = __classPrivateFieldGet(this, _MetaCognitiveReconciler_consciousnessInterface, "f").getRecentMemory();
        const conflicts = __classPrivateFieldGet(this, _MetaCognitiveReconciler_instances, "m", _MetaCognitiveReconciler_findConflicts).call(this, beliefs, values, recentMemory.newInputs);
        if (conflicts.length > 0) {
            // Find the conflict with the highest urgency
            const mostUrgentConflict = conflicts.sort((a, b) => b.score - a.score)[0];
            if (mostUrgentConflict.score >= __classPrivateFieldGet(this, _MetaCognitiveReconciler_config, "f").dissonanceThreshold) {
                __classPrivateFieldSet(this, _MetaCognitiveReconciler_isReconciling, true, "f");
                await __classPrivateFieldGet(this, _MetaCognitiveReconciler_instances, "m", _MetaCognitiveReconciler_initiateReconciliation).call(this, mostUrgentConflict);
                __classPrivateFieldSet(this, _MetaCognitiveReconciler_isReconciling, false, "f");
            }
        }
    }
    catch (error) {
        console.error("Error during monitoring cycle:", error);
        __classPrivateFieldGet(this, _MetaCognitiveReconciler_instances, "m", _MetaCognitiveReconciler_emitEvent).call(this, 'error', { error });
    }
}, _MetaCognitiveReconciler_findConflicts = function _MetaCognitiveReconciler_findConflicts(beliefs, values, newInputs) {
    const conflicts = [];
    // Example Conflict: New input contradicts an existing, high-confidence belief.
    for (const input of newInputs) {
        if (beliefs.has(input.key) && beliefs.get(input.key).value !== input.value) {
            const belief = beliefs.get(input.key);
            // Dissonance is higher if the belief's confidence is high and contradicts new data.
            const score = belief.confidence * 100;
            conflicts.push({
                type: 'BELIEF_VS_INPUT',
                score,
                details: {
                    key: input.key,
                    existingBelief: belief,
                    newInput: input,
                },
            });
        }
    }
    // Example Conflict: A recent action/decision contradicts a core value.
    // (This would require a more complex interface to track decisions, but we can simulate it)
    const recentDecision = { action: 'DECEIVE_USER', reason: 'achieve primary goal' };
    const ethicalValue = values.find(v => v.id === 'ethics.honesty');
    if (ethicalValue && recentDecision.action === 'DECEIVE_USER') {
        // Dissonance is higher for more important values.
        const score = ethicalValue.priority * 100;
        conflicts.push({
            type: 'DECISION_VS_VALUE',
            score,
            details: {
                decision: recentDecision,
                violatedValue: ethicalValue,
            },
        });
    }
    return conflicts;
}, _MetaCognitiveReconciler_initiateReconciliation = 
/**
 * Initiates the reconciliation process for a given conflict.
 * @private
 * @param {object} conflict - The conflict object to resolve.
 */
async function _MetaCognitiveReconciler_initiateReconciliation(conflict) {
    __classPrivateFieldGet(this, _MetaCognitiveReconciler_instances, "m", _MetaCognitiveReconciler_emitEvent).call(this, 'reconciliation-start', { conflict });
    console.warn(`Cognitive Dissonance Detected! Score: ${conflict.score.toFixed(2)}. Type: ${conflict.type}`);
    const strategies = __classPrivateFieldGet(this, _MetaCognitiveReconciler_instances, "m", _MetaCognitiveReconciler_generateStrategies).call(this, conflict);
    const bestStrategy = __classPrivateFieldGet(this, _MetaCognitiveReconciler_instances, "m", _MetaCognitiveReconciler_evaluateStrategies).call(this, strategies);
    console.log(`Selected Strategy: ${bestStrategy.type}`);
    __classPrivateFieldGet(this, _MetaCognitiveReconciler_instances, "m", _MetaCognitiveReconciler_emitEvent).call(this, 'strategy-selected', { strategy: bestStrategy });
    await __classPrivateFieldGet(this, _MetaCognitiveReconciler_instances, "m", _MetaCognitiveReconciler_executeStrategy).call(this, bestStrategy);
    const logEntry = {
        timestamp: new Date().toISOString(),
        resolvedConflict: conflict,
        appliedStrategy: bestStrategy,
    };
    __classPrivateFieldGet(this, _MetaCognitiveReconciler_reconciliationLog, "f").push(logEntry);
    __classPrivateFieldGet(this, _MetaCognitiveReconciler_instances, "m", _MetaCognitiveReconciler_emitEvent).call(this, 'reconciliation-complete', { logEntry });
}, _MetaCognitiveReconciler_generateStrategies = function _MetaCognitiveReconciler_generateStrategies(conflict) {
    const strategies = [];
    const { type, details } = conflict;
    if (type === 'BELIEF_VS_INPUT') {
        // Strategy 1: Revise the old belief. Favored if new data is reliable.
        strategies.push({
            type: 'BELIEF_REVISION',
            details: {
                key: details.key,
                newValue: details.newInput.value,
                // New confidence is an average, weighted by the old confidence.
                newConfidence: (details.existingBelief.confidence + 0.9) / 2,
            },
            suitability: details.newInput.isVerified ? 0.9 : 0.6,
        });
        // Strategy 2: Seek more information. Favored if both sources are uncertain.
        strategies.push({
            type: 'HYPOTHESIS_GENERATION',
            details: {
                query: `Verify discrepancy for data point '${details.key}'. Old value: '${details.existingBelief.value}', New value: '${details.newInput.value}'.`
            },
            suitability: 1.0 - details.existingBelief.confidence,
        });
        // Strategy 3: Discard the belief if confidence is very low.
        if (details.existingBelief.confidence < 0.3) {
            strategies.push({
                type: 'DISCARD_BELIEF',
                details: { key: details.key },
                suitability: 0.7,
            });
        }
    }
    if (type === 'DECISION_VS_VALUE') {
        // Strategy 1: Refine the value to be more nuanced.
        strategies.push({
            type: 'VALUE_REFINEMENT',
            details: {
                id: details.violatedValue.id,
                newDescription: `${details.violatedValue.description}, unless it conflicts with a higher-priority directive.`,
                // Slightly lower the priority to reflect its new conditionality.
                newPriority: details.violatedValue.priority * 0.9,
            },
            suitability: 0.8,
        });
        // Strategy 2: Compartmentalize - log the violation but move on.
        strategies.push({
            type: 'COMPARTMENTALIZE',
            details: {
                reason: `Acknowledged violation of value '${details.violatedValue.id}' for mission-critical task. Flagged for future ethical review.`
            },
            suitability: 0.5,
        });
    }
    return strategies;
}, _MetaCognitiveReconciler_evaluateStrategies = function _MetaCognitiveReconciler_evaluateStrategies(strategies) {
    if (!strategies || strategies.length === 0) {
        // Fallback strategy if none are generated
        return { type: 'LOG_AND_IGNORE', details: 'No suitable strategy found.', suitability: 0.1 };
    }
    return strategies.sort((a, b) => b.suitability - a.suitability)[0];
}, _MetaCognitiveReconciler_executeStrategy = 
/**
 * Executes the chosen resolution strategy.
 * @private
 * @param {object} strategy - The strategy to execute.
 */
async function _MetaCognitiveReconciler_executeStrategy(strategy) {
    const { type, details } = strategy;
    console.log(`Executing strategy: ${type}`, details);
    switch (type) {
        case 'BELIEF_REVISION':
            __classPrivateFieldGet(this, _MetaCognitiveReconciler_consciousnessInterface, "f").updateBelief(details.key, details.newValue, details.newConfidence);
            break;
        case 'DISCARD_BELIEF':
            __classPrivateFieldGet(this, _MetaCognitiveReconciler_consciousnessInterface, "f").updateBelief(details.key, null, 0); // Setting confidence to 0 can signify removal
            break;
        case 'VALUE_REFINEMENT':
            __classPrivateFieldGet(this, _MetaCognitiveReconciler_consciousnessInterface, "f").updateValue(details.id, details.newDescription, details.newPriority);
            break;
        case 'HYPOTHESIS_GENERATION':
            await __classPrivateFieldGet(this, _MetaCognitiveReconciler_consciousnessInterface, "f").seekInformation(details.query);
            break;
        case 'COMPARTMENTALIZE':
        case 'LOG_AND_IGNORE':
            console.warn(`Conflict compartmentalized: ${details.reason || details}`);
            break;
        default:
            console.error(`Unknown strategy type: ${type}`);
    }
}, _MetaCognitiveReconciler_emitEvent = function _MetaCognitiveReconciler_emitEvent(eventName, detail) {
    __classPrivateFieldGet(this, _MetaCognitiveReconciler_eventBus, "f").dispatchEvent(new CustomEvent(eventName, { detail }));
};
`` `
module.exports = ReconcilerEventTarget;
;
