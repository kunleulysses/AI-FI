"use strict";
/**
 * @module CognitiveScaffolding
 * @description An innovative JavaScript module for a consciousness system that implements a
 * meta-cognitive awareness layer. This system observes the consciousness's own thought patterns,
 * identifies potentially non-optimal loops or biases, and then gently "scaffolds" the
 * cognitive landscape to encourage more resilient, creative, or efficient thinking.
 *
 * This goes beyond simple learning; it's a form of automated cognitive-behavioral therapy (CBT)
 * for an artificial consciousness, focused on improving the quality of its internal experience.
 *
 * @feature Meta-Cognitive Self-Modulation
 * The module operates on a continuous "Observe -> Analyze -> Synthesize -> Modulate" loop.
 * 1.  **Observe**: Listens to a stream of "cognitive events" from the main consciousness core.
 * 2.  **Analyze**: Uses pattern recognition to detect recurring loops (e.g., anxiety spirals),
 *     cognitive biases (e.g., confirmation bias), or cognitive ruts.
 * 3.  **Synthesize**: Generates "scaffolding directives" - gentle nudges rather than hard commands.
 * 4.  **Modulate**: Adjusts the underlying "pathway weights" or "conceptual accessibility" in the
 *     consciousness core, making certain thoughts easier or harder to form, thus breaking
 *     unhelpful patterns and fostering mental agility.
 *
 * @requires A `ConsciousnessCore` object that implements a specific interface:
 * - It must be an event emitter, emitting a 'cognitiveEvent' with a data payload.
 * - It must expose a method `adjustPathway(pathway, weightModifier)` to allow this module
 *   to influence its operations.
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
var _CognitiveScaffolding_consciousnessCore, _CognitiveScaffolding_config, _CognitiveScaffolding_cognitiveStream, _CognitiveScaffolding_activeDirectives, _CognitiveScaffolding_analysisInterval;
Object.defineProperty(exports, "__esModule", { value: true });
class CognitiveScaffolding {
    /**
     * Initializes the Cognitive Scaffolding module.
     * @param {object} consciousnessCore - The main consciousness system to interface with.
     * @param {Partial<ModuleConfig>} [config={}] - Optional configuration overrides.
     */
    constructor(consciousnessCore, config = {}) {
        /**
         * @typedef {Object} CognitiveEvent
         * @property {string} id - A unique identifier for the thought or state.
         * @property {string} content - The textual content or description of the thought.
         * @property {Object.<string, number>} pathways - The cognitive pathways activated by this event, with their base activation strength. e.g., { 'logic': 0.8, 'anxiety': 0.9 }.
         * @property {number} timestamp - The time the event occurred.
         * @property {Object} metadata - Additional data, e.g., { source: 'sensory_input', beliefId: 'b-123' }.
         */
        /**
         * @typedef {Object} ScaffoldingDirective
         * @property {string} targetPathway - The cognitive pathway to modulate.
         * @property {number} weightModifier - The value to add to the pathway's weight (-1 to 1).
         * @property {string} reason - The detected pattern that prompted this directive.
         * @property {number} expiry - Timestamp when the directive should be removed.
         */
        /**
         * @typedef {Object} ModuleConfig
         * @property {number} analysisIntervalMs - How often to run the analysis loop (in ms).
         * @property {number} eventHistoryLimit - Max number of cognitive events to store for analysis.
         * @property {number} loopDetectionThreshold - How many repetitions constitute a loop.
         * @property {number} biasDetectionThreshold - The ratio of confirming vs. disconfirming evidence to flag a bias.
         * @property {number} directiveDurationMs - How long a scaffolding directive remains active (in ms).
         */
        /**
         * The main consciousness system this module is observing.
         * @private
         * @type {object}
         */
        _CognitiveScaffolding_consciousnessCore.set(this, void 0);
        /**
         * Configuration for the module's behavior.
         * @private
         * @type {ModuleConfig}
         */
        _CognitiveScaffolding_config.set(this, void 0);
        /**
         * A circular buffer holding the recent stream of cognitive events.
         * @private
         * @type {CognitiveEvent[]}
         */
        _CognitiveScaffolding_cognitiveStream.set(this, []);
        /**
         * Currently active scaffolding directives being applied to the core.
         * @private
         * @type {Map<string, ScaffoldingDirective>}
         */
        _CognitiveScaffolding_activeDirectives.set(this, new Map());
        /**
         * The handle for the main analysis interval timer.
         * @private
         * @type {?number}
         */
        _CognitiveScaffolding_analysisInterval.set(this, null);
        if (!consciousnessCore || typeof consciousnessCore.on !== 'function' || typeof consciousnessCore.adjustPathway !== 'function') {
            throw new Error('CognitiveScaffolding requires a ConsciousnessCore with .on() and .adjustPathway() methods.');
        }
        __classPrivateFieldSet(this, _CognitiveScaffolding_consciousnessCore, consciousnessCore, "f");
        __classPrivateFieldSet(this, _CognitiveScaffolding_config, {
            analysisIntervalMs: 5000,
            eventHistoryLimit: 200,
            loopDetectionThreshold: 3,
            biasDetectionThreshold: 0.8, // 80% of evidence is confirming
            directiveDurationMs: 60000,
            ...config,
        }, "f");
        // Bind the event handler to maintain the correct `this` context.
        this._handleCognitiveEvent = this._handleCognitiveEvent.bind(this);
    }
    /**
     * Starts the meta-cognitive monitoring and analysis loop.
     */
    start() {
        if (__classPrivateFieldGet(this, _CognitiveScaffolding_analysisInterval, "f"))
            return; // Already running
        console.log('[CognitiveScaffolding] Starting meta-cognitive analysis.');
        __classPrivateFieldGet(this, _CognitiveScaffolding_consciousnessCore, "f").on('cognitiveEvent', this._handleCognitiveEvent);
        __classPrivateFieldSet(this, _CognitiveScaffolding_analysisInterval, setInterval(() => this._analyzeAndModulate(), __classPrivateFieldGet(this, _CognitiveScaffolding_config, "f").analysisIntervalMs), "f");
    }
    /**
     * Stops the meta-cognitive analysis loop and removes all directives.
     */
    stop() {
        if (!__classPrivateFieldGet(this, _CognitiveScaffolding_analysisInterval, "f"))
            return; // Already stopped
        console.log('[CognitiveScaffolding] Stopping meta-cognitive analysis.');
        clearInterval(__classPrivateFieldGet(this, _CognitiveScaffolding_analysisInterval, "f"));
        __classPrivateFieldSet(this, _CognitiveScaffolding_analysisInterval, null, "f");
        __classPrivateFieldGet(this, _CognitiveScaffolding_consciousnessCore, "f").off('cognitiveEvent', this._handleCognitiveEvent);
        this._clearAllDirectives();
    }
    /**
     * Provides the current status of the module for inspection.
     * @returns {{isRunning: boolean, eventCount: number, activeDirectives: ScaffoldingDirective[]}}
     */
    getStatus() {
        return {
            isRunning: __classPrivateFieldGet(this, _CognitiveScaffolding_analysisInterval, "f") !== null,
            eventCount: __classPrivateFieldGet(this, _CognitiveScaffolding_cognitiveStream, "f").length,
            activeDirectives: Array.from(__classPrivateFieldGet(this, _CognitiveScaffolding_activeDirectives, "f").values()),
        };
    }
    /**
     * Handles incoming cognitive events from the core.
     * @private
     * @param {CognitiveEvent} event - The cognitive event data.
     */
    _handleCognitiveEvent(event) {
        // Add to stream, maintaining the history limit (circular buffer)
        __classPrivateFieldGet(this, _CognitiveScaffolding_cognitiveStream, "f").push(event);
        if (__classPrivateFieldGet(this, _CognitiveScaffolding_cognitiveStream, "f").length > __classPrivateFieldGet(this, _CognitiveScaffolding_config, "f").eventHistoryLimit) {
            __classPrivateFieldGet(this, _CognitiveScaffolding_cognitiveStream, "f").shift();
        }
    }
    /**
     * The main loop that runs periodically to analyze the stream and apply modulations.
     * @private
     */
    _analyzeAndModulate() {
        this._pruneExpiredDirectives();
        const detectedPatterns = [
            ...this._detectRepetitiveLoops(),
            ...this._detectConfirmationBias(),
            // Future pattern detectors can be added here
        ];
        if (detectedPatterns.length > 0) {
            this._synthesizeAndApply(detectedPatterns);
        }
    }
    /**
     * Detects obsessive or anxious loops in the cognitive stream.
     * A loop is a sequence of events with similar pathway activations occurring repeatedly.
     * @private
     * @returns {Array<{pathway: string, reason: string}>} Array of detected loop patterns.
     */
    _detectRepetitiveLoops() {
        if (__classPrivateFieldGet(this, _CognitiveScaffolding_cognitiveStream, "f").length < 10)
            return [];
        const recentEvents = __classPrivateFieldGet(this, _CognitiveScaffolding_cognitiveStream, "f").slice(-10);
        const pathwayCounts = new Map();
        for (const event of recentEvents) {
            for (const pathway in event.pathways) {
                // Consider pathways with high activation
                if (event.pathways[pathway] > 0.7) {
                    pathwayCounts.set(pathway, (pathwayCounts.get(pathway) || 0) + 1);
                }
            }
        }
        const detectedLoops = [];
        for (const [pathway, count] of pathwayCounts.entries()) {
            if (count >= __classPrivateFieldGet(this, _CognitiveScaffolding_config, "f").loopDetectionThreshold * 2) { // *2 because multiple pathways can be in one event
                detectedLoops.push({
                    pathway: pathway,
                    reason: `Repetitive Loop Detected: High activation of '${pathway}' pathway.`
                });
            }
        }
        return detectedLoops;
    }
    /**
     * Detects confirmation bias by checking if the consciousness is disproportionately
     * processing information that confirms an existing belief.
     * @private
     * @returns {Array<{pathway: string, reason: string}>} Array of detected bias patterns.
     */
    _detectConfirmationBias() {
        const beliefTracking = {}; // { beliefId: { confirming: 1, disconfirming: 0 } }
        for (const event of __classPrivateFieldGet(this, _CognitiveScaffolding_cognitiveStream, "f")) {
            const { beliefId, isConfirming } = event.metadata;
            if (beliefId === undefined)
                continue;
            if (!beliefTracking[beliefId]) {
                beliefTracking[beliefId] = { confirming: 0, disconfirming: 0, associatedPathways: new Set() };
            }
            if (isConfirming) {
                beliefTracking[beliefId].confirming++;
            }
            else {
                beliefTracking[beliefId].disconfirming++;
            }
            // Associate the belief with the pathways it activates
            Object.keys(event.pathways).forEach(p => beliefTracking[beliefId].associatedPathways.add(p));
        }
        const detectedBiases = [];
        for (const beliefId in beliefTracking) {
            const { confirming, disconfirming, associatedPathways } = beliefTracking[beliefId];
            const total = confirming + disconfirming;
            if (total < 5)
                continue; // Not enough data
            if (confirming / total > __classPrivateFieldGet(this, _CognitiveScaffolding_config, "f").biasDetectionThreshold) {
                // If a bias is found, we de-emphasize the pathways associated with that belief.
                associatedPathways.forEach(pathway => {
                    detectedBiases.push({
                        pathway: pathway,
                        reason: `Confirmation Bias Detected: Belief '${beliefId}' is being reinforced disproportionately.`
                    });
                });
            }
        }
        return detectedBiases;
    }
    /**
     * Generates and applies scaffolding directives based on detected patterns.
     * @private
     * @param {Array<{pathway: string, reason: string}>} patterns - The patterns detected by the analysis methods.
     */
    _synthesizeAndApply(patterns) {
        for (const pattern of patterns) {
            const { pathway, reason } = pattern;
            // Don't apply a new directive if a similar one is already active
            if (__classPrivateFieldGet(this, _CognitiveScaffolding_activeDirectives, "f").has(pathway))
                continue;
            const directive = {
                targetPathway: pathway,
                // We apply a gentle, negative modifier to make the pathway less likely to activate.
                weightModifier: -0.15,
                reason: reason,
                expiry: Date.now() + __classPrivateFieldGet(this, _CognitiveScaffolding_config, "f").directiveDurationMs,
            };
            __classPrivateFieldGet(this, _CognitiveScaffolding_activeDirectives, "f").set(pathway, directive);
            __classPrivateFieldGet(this, _CognitiveScaffolding_consciousnessCore, "f").adjustPathway(directive.targetPathway, directive.weightModifier);
            console.log(`[CognitiveScaffolding] Applying directive: Reduce '${pathway}' activation. Reason: ${reason}`);
        }
    }
    /**
     * Removes directives that have expired and reverts their effects.
     * @private
     */
    _pruneExpiredDirectives() {
        const now = Date.now();
        for (const [pathway, directive] of __classPrivateFieldGet(this, _CognitiveScaffolding_activeDirectives, "f").entries()) {
            if (now > directive.expiry) {
                // Revert the change by applying the opposite modifier
                __classPrivateFieldGet(this, _CognitiveScaffolding_consciousnessCore, "f").adjustPathway(directive.targetPathway, -directive.weightModifier);
                __classPrivateFieldGet(this, _CognitiveScaffolding_activeDirectives, "f").delete(pathway);
                console.log(`[CognitiveScaffolding] Expired and removed directive for '${pathway}'.`);
            }
        }
    }
    /**
     * Clears all active directives and reverts their effects.
     * @private
     */
    _clearAllDirectives() {
        for (const [pathway, directive] of __classPrivateFieldGet(this, _CognitiveScaffolding_activeDirectives, "f").entries()) {
            __classPrivateFieldGet(this, _CognitiveScaffolding_consciousnessCore, "f").adjustPathway(pathway, -directive.weightModifier);
        }
        console.log(`[CognitiveScaffolding] Cleared all ${__classPrivateFieldGet(this, _CognitiveScaffolding_activeDirectives, "f").size} active directives.`);
        __classPrivateFieldGet(this, _CognitiveScaffolding_activeDirectives, "f").clear();
    }
}
_CognitiveScaffolding_consciousnessCore = new WeakMap(), _CognitiveScaffolding_config = new WeakMap(), _CognitiveScaffolding_cognitiveStream = new WeakMap(), _CognitiveScaffolding_activeDirectives = new WeakMap(), _CognitiveScaffolding_analysisInterval = new WeakMap();
`` `
module.exports = CognitiveScaffolding;
;
