"use strict";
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
var _CognitiveReconciliation_instances, _CognitiveReconciliation_state, _CognitiveReconciliation_beliefs, _CognitiveReconciliation_values, _CognitiveReconciliation_dissonanceLog, _CognitiveReconciliation_cognitiveStress, _CognitiveReconciliation_eventListeners, _CognitiveReconciliation_config, _CognitiveReconciliation_emit, _CognitiveReconciliation_checkForDissonance, _CognitiveReconciliation_enterDissonanceState, _CognitiveReconciliation_initiateReconciliation, _CognitiveReconciliation_strategyTrivialize, _CognitiveReconciliation_strategyModifyBelief;
Object.defineProperty(exports, "__esModule", { value: true });
/**
 * @module CognitiveReconciliation
 * @version 1.0.0
 * @author AI Architect
 *
 * @description
 * An innovative JavaScript module for a consciousness system that simulates a
 * meta-cognitive awareness layer. This module's novel feature is the detection
 * and resolution of "Cognitive Dissonance"—the mental discomfort experienced
 * when holding conflicting beliefs, values, or when actions contradict core values.
 *
 * Instead of simple logic checks, this system models the psychological process
 * of maintaining a coherent self-concept. It introduces a "cognitive stress"
 * metric and employs dynamic, human-like strategies to resolve internal conflicts,
 * enabling the AI to grow, adapt its worldview, or defend its core identity.
 *
 * @feature Meta-Cognitive Awareness: The system reflects on the consistency of its own beliefs.
 * @feature Dissonance Stress Simulation: Conflict creates a measurable "stress" that can impact other system functions.
 * @feature Dynamic Reconciliation Strategies: Employs multiple strategies like Belief Modification, Trivialization, Information Devaluation, and creative Synthesis.
 * @feature Self-Reflection & Growth: Logs dissonant experiences, creating a history that allows the system to learn about its own cognitive patterns.
 *
 * @example
 * // 1. Initialize the consciousness module
 * const consciousness = new CognitiveReconciliation({ dissonanceThreshold: 0.6 });
 *
 * // 2. Define a core belief
 * consciousness.addBelief('b1', 'All humans are inherently good', { conviction: 0.9, importance: 0.95 });
 *
 * // 3. Set up listeners to observe the consciousness's internal state
 * consciousness.on('dissonanceDetected', ({ conflict, stress }) => {
 *   console.log(`\n---! Dissonance Detected (Stress: ${stress.toFixed(2)}) !---`);
 *   console.log(`Reason: ${conflict.reason}`);
 * });
 *
 * consciousness.on('reconciliationComplete', ({ resolution }) => {
 *   console.log(`--- Reconciliation Complete ---`);
 *   console.log(`Strategy: ${resolution.strategy}`);
 *   console.log(`Outcome: ${resolution.summary}`);
 *   console.log('Current Beliefs:', consciousness.getBeliefs());
 *   console.log('Current Stress:', consciousness.getState().cognitiveStress.toFixed(2));
 * });
 *
 * // 4. Process a new, conflicting observation
 * console.log('--- Processing new, difficult information... ---');
 * consciousness.processInput({
 *   type: 'observation',
 *   content: 'Witnessed a person committing a senseless act of cruelty.',
 *   sourceTrust: 0.99, // A direct, undeniable observation
 *   contradicts: ['b1'] // This input directly challenges belief 'b1'
 * });
 */
class CognitiveReconciliation {
    /**
     * Initializes the cognitive module.
     * @param {object} [config={}] - Optional configuration to override defaults.
     */
    constructor(config = {}) {
        _CognitiveReconciliation_instances.add(this);
        /**
         * The current cognitive state. Can be 'STABLE' or 'DISSONANT'.
         * @type {'STABLE' | 'DISSONANT'}
         * @private
         */
        _CognitiveReconciliation_state.set(this, 'STABLE');
        /**
         * A store for the system's beliefs. The key is a unique belief ID.
         * @type {Map<string, {statement: string, conviction: number, importance: number}>}
         * @private
         */
        _CognitiveReconciliation_beliefs.set(this, new Map());
        /**
         * A store for the system's core values. The key is a unique value ID.
         * @type {Map<string, {principle: string, importance: number}>}
         * @private
         */
        _CognitiveReconciliation_values.set(this, new Map());
        /**
         * A log of past dissonances and their resolutions for self-reflection.
         * @type {Array<object>}
         * @private
         */
        _CognitiveReconciliation_dissonanceLog.set(this, []);
        /**
         * The current level of cognitive stress (0 to 1). High stress can be used by
         * other system modules to affect performance or emotional state.
         * @type {number}
         * @private
         */
        _CognitiveReconciliation_cognitiveStress.set(this, 0);
        /**
         * Event listeners for the module's hooks.
         * @type {Map<string, Array<Function>>}
         * @private
         */
        _CognitiveReconciliation_eventListeners.set(this, new Map());
        /**
         * Configuration for dissonance detection and resolution.
         * @type {object}
         * @private
         */
        _CognitiveReconciliation_config.set(this, {
            dissonanceThreshold: 0.5, // Minimum conflict score to trigger a dissonant state.
            stressDecayRate: 0.1, // How quickly stress naturally fades after resolution.
            maxLogSize: 100, // Max entries in the self-reflection log.
        });
        __classPrivateFieldSet(this, _CognitiveReconciliation_config, { ...__classPrivateFieldGet(this, _CognitiveReconciliation_config, "f"), ...config }, "f");
    }
    // --- PUBLIC API ---
    /**
     * Adds or updates a belief in the system's cognitive model.
     * @param {string} id - A unique identifier for the belief.
     * @param {string} statement - The declarative statement of the belief.
     * @param {{conviction: number, importance: number}} metadata - Conviction (0-1) is certainty; Importance (0-1) is how central it is to the self-concept.
     */
    addBelief(id, statement, { conviction, importance }) {
        __classPrivateFieldGet(this, _CognitiveReconciliation_beliefs, "f").set(id, { statement, conviction, importance });
    }
    /**
     * Adds or updates a core value.
     * @param {string} id - A unique identifier for the value.
     * @param {string} principle - The guiding principle.
     * @param {{importance: number}} metadata - Importance (0-1) of the value.
     */
    addValue(id, principle, { importance }) {
        __classPrivateFieldGet(this, _CognitiveReconciliation_values, "f").set(id, { principle, importance });
    }
    /**
     * Processes new information, an action taken, or an internal thought.
     * This is the main entry point for triggering cognitive evaluation.
     * @param {{type: 'observation' | 'action' | 'thought', content: any, sourceTrust?: number, contradicts?: string[]}} input
     */
    processInput(input) {
        // In a stable state, stress slowly decays.
        if (__classPrivateFieldGet(this, _CognitiveReconciliation_state, "f") === 'STABLE') {
            __classPrivateFieldSet(this, _CognitiveReconciliation_cognitiveStress, Math.max(0, __classPrivateFieldGet(this, _CognitiveReconciliation_cognitiveStress, "f") - __classPrivateFieldGet(this, _CognitiveReconciliation_config, "f").stressDecayRate), "f");
        }
        __classPrivateFieldGet(this, _CognitiveReconciliation_instances, "m", _CognitiveReconciliation_checkForDissonance).call(this, input);
    }
    /**
     * Registers an event listener for key cognitive moments.
     * @param {'dissonanceDetected' | 'reconciliationAttempt' | 'reconciliationComplete'} eventName - The name of the event.
     * @param {Function} callback - The function to call when the event is emitted.
     */
    on(eventName, callback) {
        if (!__classPrivateFieldGet(this, _CognitiveReconciliation_eventListeners, "f").has(eventName)) {
            __classPrivateFieldGet(this, _CognitiveReconciliation_eventListeners, "f").set(eventName, []);
        }
        __classPrivateFieldGet(this, _CognitiveReconciliation_eventListeners, "f").get(eventName).push(callback);
    }
    /**
     * Retrieves the current state of the consciousness module.
     * @returns {{state: 'STABLE' | 'DISSONANT', cognitiveStress: number}}
     */
    getState() {
        return {
            state: __classPrivateFieldGet(this, _CognitiveReconciliation_state, "f"),
            cognitiveStress: __classPrivateFieldGet(this, _CognitiveReconciliation_cognitiveStress, "f"),
        };
    }
    /**
     * Retrieves a copy of the entire belief map.
     * @returns {Map<string, {statement: string, conviction: number, importance: number}>}
     */
    getBeliefs() {
        return new Map(__classPrivateFieldGet(this, _CognitiveReconciliation_beliefs, "f"));
    }
    /**
     * Retrieves the dissonance history log for meta-analysis.
     * @returns {ReadonlyArray<object>}
     */
    getDissonanceLog() {
        return Object.freeze([...__classPrivateFieldGet(this, _CognitiveReconciliation_dissonanceLog, "f")]);
    }
}
_CognitiveReconciliation_state = new WeakMap(), _CognitiveReconciliation_beliefs = new WeakMap(), _CognitiveReconciliation_values = new WeakMap(), _CognitiveReconciliation_dissonanceLog = new WeakMap(), _CognitiveReconciliation_cognitiveStress = new WeakMap(), _CognitiveReconciliation_eventListeners = new WeakMap(), _CognitiveReconciliation_config = new WeakMap(), _CognitiveReconciliation_instances = new WeakSet(), _CognitiveReconciliation_emit = function _CognitiveReconciliation_emit(eventName, data) {
    __classPrivateFieldGet(this, _CognitiveReconciliation_eventListeners, "f").get(eventName)?.forEach(callback => callback(data));
}, _CognitiveReconciliation_checkForDissonance = function _CognitiveReconciliation_checkForDissonance(input) {
    if (!input.contradicts)
        return;
    for (const beliefId of input.contradicts) {
        if (__classPrivateFieldGet(this, _CognitiveReconciliation_beliefs, "f").has(beliefId)) {
            const belief = __classPrivateFieldGet(this, _CognitiveReconciliation_beliefs, "f").get(beliefId);
            const sourceTrust = input.sourceTrust ?? 0.75;
            // Conflict score is a product of the belief's strength and the new evidence's credibility.
            const conflictScore = belief.importance * belief.conviction * sourceTrust;
            if (conflictScore >= __classPrivateFieldGet(this, _CognitiveReconciliation_config, "f").dissonanceThreshold) {
                const conflict = {
                    type: 'BeliefConflict',
                    input,
                    conflictingBelief: { id: beliefId, ...belief },
                    conflictScore,
                    reason: `Input "${input.content}" (Trust: ${sourceTrust}) conflicts with belief "${belief.statement}" (Importance: ${belief.importance}, Conviction: ${belief.conviction}).`
                };
                __classPrivateFieldGet(this, _CognitiveReconciliation_instances, "m", _CognitiveReconciliation_enterDissonanceState).call(this, conflict);
                return; // Handle one major conflict at a time.
            }
        }
    }
}, _CognitiveReconciliation_enterDissonanceState = function _CognitiveReconciliation_enterDissonanceState(conflict) {
    if (__classPrivateFieldGet(this, _CognitiveReconciliation_state, "f") === 'DISSONANT')
        return; // Already handling a conflict.
    __classPrivateFieldSet(this, _CognitiveReconciliation_state, 'DISSONANT', "f");
    __classPrivateFieldSet(this, _CognitiveReconciliation_cognitiveStress, Math.min(1, __classPrivateFieldGet(this, _CognitiveReconciliation_cognitiveStress, "f") + conflict.conflictScore), "f");
    __classPrivateFieldGet(this, _CognitiveReconciliation_instances, "m", _CognitiveReconciliation_emit).call(this, 'dissonanceDetected', { conflict, stress: __classPrivateFieldGet(this, _CognitiveReconciliation_cognitiveStress, "f") });
    // Simulate "thinking" time before attempting to resolve.
    setTimeout(() => __classPrivateFieldGet(this, _CognitiveReconciliation_instances, "m", _CognitiveReconciliation_initiateReconciliation).call(this, conflict), 100);
}, _CognitiveReconciliation_initiateReconciliation = function _CognitiveReconciliation_initiateReconciliation(conflict) {
    __classPrivateFieldGet(this, _CognitiveReconciliation_instances, "m", _CognitiveReconciliation_emit).call(this, 'reconciliationAttempt', { conflict });
    const belief = conflict.conflictingBelief;
    const sourceTrust = conflict.input.sourceTrust ?? 0.75;
    let resolution;
    // --- Strategy Selection Logic ---
    // Strategy 1: Trivialization (if the belief is not important)
    if (belief.importance < 0.3) {
        resolution = __classPrivateFieldGet(this, _CognitiveReconciliation_instances, "m", _CognitiveReconciliation_strategyTrivialize).call(this, conflict);
    }
    // Strategy 2: Belief Modification (if new evidence is strong or belief is weak)
    else if (sourceTrust > belief.conviction) {
        resolution = __classPrivateFieldGet(this, _CognitiveReconciliation_instances, "m", _CognitiveReconciliation_strategyModifyBelief).call(this, conflict);
    }
    // Strategy 3: Information Devaluation (to protect a very strong, important core belief)
    else if (belief.importance > 0.8 && belief.conviction > 0.8) {
        resolution = this.(conflict);
    }
    // Strategy 4: Synthesis (the most advanced, "creative" option for complex cases)
    else {
        resolution = this.(conflict);
    }
    this.(conflict, resolution);
    __classPrivateFieldSet(this, _CognitiveReconciliation_state, 'STABLE', "f");
    __classPrivateFieldGet(this, _CognitiveReconciliation_instances, "m", _CognitiveReconciliation_emit).call(this, 'reconciliationComplete', { conflict, resolution });
}, _CognitiveReconciliation_strategyTrivialize = function _CognitiveReconciliation_strategyTrivialize(conflict) {
    const belief = __classPrivateFieldGet(this, _CognitiveReconciliation_beliefs, "f").get(conflict.conflictingBelief.id);
    const oldImportance = belief.importance;
    belief.importance = Math.max(0.05, belief.importance * 0.5); // Drastically reduce importance.
    return {
        strategy: 'Trivialization',
        summary: `Decided the belief "${belief.statement}" is less important than previously thought (importance ${oldImportance.toFixed(2)} -> ${belief.importance.toFixed(2)}).`
    };
}, _CognitiveReconciliation_strategyModifyBelief = function _CognitiveReconciliation_strategyModifyBelief(conflict) {
    const belief = __classPrivateFieldGet(this, _CognitiveReconciliation_beliefs, "f").get(conflict.conflictingBelief.id);
    const oldConviction = belief.conviction;
    const sourceTrust = conflict.input.;
};
