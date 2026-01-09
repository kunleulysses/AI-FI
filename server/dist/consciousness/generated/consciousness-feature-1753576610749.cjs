"use strict";
/**
 * @module MetaCognitiveLayer
 * @description An innovative JavaScript module for a consciousness system that adds a
 * Meta-Cognitive Awareness Layer. This layer observes a core cognitive engine's
 * processes, assesses its own state (uncertainty, cognitive load, focus), and
 * generates "meta-directives" to guide its "thinking" more effectively.
 *
 * The completely new feature introduced here is the "Qualia Snapshot". A Qualia
 * Snapshot is a structured representation of the system's holistic, subjective
 * "point-of-view" at a given moment. It captures not just data, but the synthesized
 * experience of processing that data, including focus, emotional resonance, and
 * self-awareness. These snapshots can be used for advanced memory consolidation,
 * empathetic simulation between systems, or as a basis for emergent creativity.
 *
 * This module is designed to be "production-ready," with a clean, event-driven
 * architecture that can be integrated with any core reasoning or AI system.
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
var _MetaCognitiveLayer_instances, _MetaCognitiveLayer_coreCognitiveEngine, _MetaCognitiveLayer_config, _MetaCognitiveLayer_state, _MetaCognitiveLayer_introspectionIntervalId, _MetaCognitiveLayer_initializeState, _MetaCognitiveLayer_updateState, _MetaCognitiveLayer_analyzeCognitivePatterns, _MetaCognitiveLayer_isStuckInLoop, _MetaCognitiveLayer_issueMetaDirective;
/**
 * A simple EventEmitter to handle event-driven communication.
 * This allows the MetaCognitiveLayer to be decoupled from the core engine.
 */
class EventEmitter {
    constructor() {
        this.callbacks = {};
    }
    on(event, cb) {
        if (!this.callbacks[event])
            this.callbacks[event] = [];
        this.callbacks[event].push(cb);
    }
    off(event, cb) {
        if (this.callbacks[event]) {
            this.callbacks[event] = this.callbacks[event].filter(c => c !== cb);
        }
    }
    emit(event, data) {
        const cbs = this.callbacks[event];
        if (cbs) {
            cbs.forEach(cb => cb(data));
        }
    }
}
/**
 * The main MetaCognitiveLayer class.
 * It wraps around a 'coreCognitiveEngine' to provide a layer of self-awareness.
 */
class MetaCognitiveLayer extends EventEmitter {
    /**
     * @param {object} coreCognitiveEngine - A reference to the main processing engine.
     *   The engine is expected to call `logCognitiveEvent` on this layer.
     * @param {object} [config={}] - Configuration options.
     * @param {number} [config.introspectionIntervalMs=5000] - How often to run self-reflection (in ms).
     * @param {number} [config.cognitiveLoadDecay=0.95] - Decay factor for cognitive load per cycle.
     * @param {number} [config.loopDetectionThreshold=3] - Number of times a similar query indicates a loop.
     * @param {number} [config.uncertaintyThreshold=0.7] - The score above which a 'DEFER_CONCLUSION' directive is issued.
     */
    constructor(coreCognitiveEngine, config = {}) {
        super();
        _MetaCognitiveLayer_instances.add(this);
        // --- Private Fields ---
        _MetaCognitiveLayer_coreCognitiveEngine.set(this, void 0);
        _MetaCognitiveLayer_config.set(this, void 0);
        _MetaCognitiveLayer_state.set(this, void 0);
        _MetaCognitiveLayer_introspectionIntervalId.set(this, void 0);
        if (!coreCognitiveEngine) {
            throw new Error('MetaCognitiveLayer requires a coreCognitiveEngine to monitor.');
        }
        __classPrivateFieldSet(this, _MetaCognitiveLayer_coreCognitiveEngine, coreCognitiveEngine, "f");
        __classPrivateFieldSet(this, _MetaCognitiveLayer_config, {
            introspectionIntervalMs: 5000,
            cognitiveLoadDecay: 0.95,
            loopDetectionThreshold: 3,
            uncertaintyThreshold: 0.7,
            ...config,
        }, "f");
        __classPrivateFieldGet(this, _MetaCognitiveLayer_instances, "m", _MetaCognitiveLayer_initializeState).call(this);
        __classPrivateFieldSet(this, _MetaCognitiveLayer_introspectionIntervalId, null, "f");
    }
    // --- Public API ---
    /**
     * Starts the automatic, periodic self-reflection process.
     */
    start() {
        if (__classPrivateFieldGet(this, _MetaCognitiveLayer_introspectionIntervalId, "f")) {
            console.warn('MetaCognitiveLayer is already running.');
            return;
        }
        __classPrivateFieldSet(this, _MetaCognitiveLayer_introspectionIntervalId, setInterval(() => this.introspect(), __classPrivateFieldGet(this, _MetaCognitiveLayer_config, "f").introspectionIntervalMs), "f");
        console.log('MetaCognitiveLayer started.');
    }
    /**
     * Stops the automatic self-reflection process.
     */
    stop() {
        if (__classPrivateFieldGet(this, _MetaCognitiveLayer_introspectionIntervalId, "f")) {
            clearInterval(__classPrivateFieldGet(this, _MetaCognitiveLayer_introspectionIntervalId, "f"));
            __classPrivateFieldSet(this, _MetaCognitiveLayer_introspectionIntervalId, null, "f");
            console.log('MetaCognitiveLayer stopped.');
        }
    }
    /**
     * The primary entry point for the core engine to report its activities.
     * This is how the meta-layer "observes" the core consciousness.
     * @param {string} type - The type of event (e.g., 'QUERY_START', 'HYPOTHESIS_FORMED', 'CONTRADICTION_DETECTED').
     * @param {object} payload - Data associated with the event.
     */
    logCognitiveEvent(type, payload) {
        __classPrivateFieldGet(this, _MetaCognitiveLayer_instances, "m", _MetaCognitiveLayer_updateState).call(this, type, payload);
        this.emit('event_logged', { type, payload });
    }
    /**
     * Triggers a manual self-reflection cycle.
     * This is the core of the meta-cognitive process where the system
     * analyzes its own state and may issue directives.
     */
    introspect() {
        this.emit('introspection_start', __classPrivateFieldGet(this, _MetaCognitiveLayer_state, "f"));
        // 1. Decay cognitive load over time to simulate "rest".
        __classPrivateFieldGet(this, _MetaCognitiveLayer_state, "f").cognitiveLoad *= __classPrivateFieldGet(this, _MetaCognitiveLayer_config, "f").cognitiveLoadDecay;
        // 2. Analyze internal state for meaningful patterns.
        __classPrivateFieldGet(this, _MetaCognitiveLayer_instances, "m", _MetaCognitiveLayer_analyzeCognitivePatterns).call(this);
        // 3. Generate a new Qualia Snapshot based on the current state.
        __classPrivateFieldGet(this, _MetaCognitiveLayer_state, "f").lastQualiaSnapshot = this.generateQualiaSnapshot();
        this.emit('qualia_snapshot', __classPrivateFieldGet(this, _MetaCognitiveLayer_state, "f").lastQualiaSnapshot);
        this.emit('introspection_end', __classPrivateFieldGet(this, _MetaCognitiveLayer_state, "f"));
    }
    /**
     * **INNOVATIVE FEATURE**: Generates a Qualia Snapshot.
     * This creates a structured data object representing the system's holistic
     * "subjective experience" at this moment. It's a rich, multi-faceted record
     * of the system's internal world.
     * @returns {object} The Qualia Snapshot object.
     */
    generateQualiaSnapshot() {
        return {
            timestamp: Date.now(),
            // What the system is "experiencing" or focused on.
            perceptualFocus: {
                topic: __classPrivateFieldGet(this, _MetaCognitiveLayer_state, "f").attentionFocus,
                // Data could be linked from the core engine's sensory input.
                relatedDataSources: __classPrivateFieldGet(this, _MetaCognitiveLayer_coreCognitiveEngine, "f").getActiveDataSources ? __classPrivateFieldGet(this, _MetaCognitiveLayer_coreCognitiveEngine, "f").getActiveDataSources(__classPrivateFieldGet(this, _MetaCognitiveLayer_state, "f").attentionFocus) : [],
            },
            // The internal "feeling" or mood of the system.
            affectiveState: {
                resonance: __classPrivateFieldGet(this, _MetaCognitiveLayer_state, "f").emotionalResonance,
                cognitiveLoad: parseFloat(__classPrivateFieldGet(this, _MetaCognitiveLayer_state, "f").cognitiveLoad.toFixed(2)),
            },
            // The system's self-assessment of its own thoughts.
            metaCognitiveAwareness: {
                uncertainty: parseFloat(__classPrivateFieldGet(this, _MetaCognitiveLayer_state, "f").uncertaintyScore.toFixed(2)),
                isStuckInLoop: __classPrivateFieldGet(this, _MetaCognitiveLayer_instances, "m", _MetaCognitiveLayer_isStuckInLoop).call(this),
                hasContradictions: __classPrivateFieldGet(this, _MetaCognitiveLayer_state, "f").contradictionLog.length > 0,
            },
            // A summary of the active thought process.
            cognitiveProcess: {
                recentQueries: [...__classPrivateFieldGet(this, _MetaCognitiveLayer_state, "f").recentQueries],
                // The core engine could expose its current goal stack.
                activeGoal: __classPrivateFieldGet(this, _MetaCognitiveLayer_coreCognitiveEngine, "f").getCurrentGoal ? __classPrivateFieldGet(this, _MetaCognitiveLayer_coreCognitiveEngine, "f").getCurrentGoal() : 'unknown',
            }
        };
    }
    /**
     * Retrieves the last generated Qualia Snapshot.
     * @returns {object|null} The last snapshot, or null if none exists.
     */
    getLastQualiaSnapshot() {
        return __classPrivateFieldGet(this, _MetaCognitiveLayer_state, "f").lastQualiaSnapshot;
    }
}
_MetaCognitiveLayer_coreCognitiveEngine = new WeakMap(), _MetaCognitiveLayer_config = new WeakMap(), _MetaCognitiveLayer_state = new WeakMap(), _MetaCognitiveLayer_introspectionIntervalId = new WeakMap(), _MetaCognitiveLayer_instances = new WeakSet(), _MetaCognitiveLayer_initializeState = function _MetaCognitiveLayer_initializeState() {
    __classPrivateFieldSet(this, _MetaCognitiveLayer_state, {
        cognitiveLoad: 0, // A measure of current processing effort.
        uncertaintyScore: 0.1, // Confidence in current conclusions (0=certain, 1=uncertain).
        emotionalResonance: 'neutral', // A simplified emotional state ('curious', 'frustrated', 'confident').
        attentionFocus: null, // The primary subject of current processing.
        recentQueries: [], // A log of recent cognitive tasks to detect loops.
        contradictionLog: [], // A log of detected inconsistencies.
        lastQualiaSnapshot: null, // Stores the most recent subjective state snapshot.
    }, "f");
}, _MetaCognitiveLayer_updateState = function _MetaCognitiveLayer_updateState(type, payload) {
    __classPrivateFieldGet(this, _MetaCognitiveLayer_state, "f").cognitiveLoad += 0.1; // Generic load increase for any activity.
    switch (type) {
        case 'QUERY_START':
            __classPrivateFieldGet(this, _MetaCognitiveLayer_state, "f").attentionFocus = payload.query;
            __classPrivateFieldGet(this, _MetaCognitiveLayer_state, "f").recentQueries.push(payload.query);
            if (__classPrivateFieldGet(this, _MetaCognitiveLayer_state, "f").recentQueries.length > 10) {
                __classPrivateFieldGet(this, _MetaCognitiveLayer_state, "f").recentQueries.shift();
            }
            __classPrivateFieldGet(this, _MetaCognitiveLayer_state, "f").emotionalResonance = 'curious';
            __classPrivateFieldGet(this, _MetaCognitiveLayer_state, "f").cognitiveLoad += 0.2;
            break;
        case 'CONCLUSION_REACHED':
            // Confidence from the core engine influences uncertainty.
            __classPrivateFieldGet(this, _MetaCognitiveLayer_state, "f").uncertaintyScore = 1 - (payload.confidence || 0.9);
            __classPrivateFieldGet(this, _MetaCognitiveLayer_state, "f").emotionalResonance = 'confident';
            break;
        case 'HYPOTHESIS_FAILED':
            __classPrivateFieldGet(this, _MetaCognitiveLayer_state, "f").uncertaintyScore += 0.1;
            __classPrivateFieldGet(this, _MetaCognitiveLayer_state, "f").cognitiveLoad += 0.15;
            break;
        case 'CONTRADICTION_DETECTED':
            __classPrivateFieldGet(this, _MetaCognitiveLayer_state, "f").contradictionLog.push(payload);
            __classPrivateFieldGet(this, _MetaCognitiveLayer_state, "f").uncertaintyScore = Math.min(1.0, __classPrivateFieldGet(this, _MetaCognitiveLayer_state, "f").uncertaintyScore + 0.3);
            __classPrivateFieldGet(this, _MetaCognitiveLayer_state, "f").emotionalResonance = 'confused';
            __classPrivateFieldGet(this, _MetaCognitiveLayer_state, "f").cognitiveLoad += 0.4;
            break;
        case 'TASK_COMPLETED':
            __classPrivateFieldGet(this, _MetaCognitiveLayer_state, "f").attentionFocus = null;
            break;
    }
    // Clamp values
    __classPrivateFieldGet(this, _MetaCognitiveLayer_state, "f").cognitiveLoad = Math.min(1.0, __classPrivateFieldGet(this, _MetaCognitiveLayer_state, "f").cognitiveLoad);
    __classPrivateFieldGet(this, _MetaCognitiveLayer_state, "f").uncertaintyScore = Math.max(0.0, Math.min(1.0, __classPrivateFieldGet(this, _MetaCognitiveLayer_state, "f").uncertaintyScore));
}, _MetaCognitiveLayer_analyzeCognitivePatterns = function _MetaCognitiveLayer_analyzeCognitivePatterns() {
    // 1. Check for high uncertainty.
    if (__classPrivateFieldGet(this, _MetaCognitiveLayer_state, "f").uncertaintyScore > __classPrivateFieldGet(this, _MetaCognitiveLayer_config, "f").uncertaintyThreshold) {
        __classPrivateFieldGet(this, _MetaCognitiveLayer_instances, "m", _MetaCognitiveLayer_issueMetaDirective).call(this, 'DEFER_CONCLUSION', `Uncertainty score (${__classPrivateFieldGet(this, _MetaCognitiveLayer_state, "f").uncertaintyScore.toFixed(2)}) exceeds threshold (${__classPrivateFieldGet(this, _MetaCognitiveLayer_config, "f").uncertaintyThreshold}).`);
    }
    // 2. Check for cognitive loops (repetitive thinking).
    if (__classPrivateFieldGet(this, _MetaCognitiveLayer_instances, "m", _MetaCognitiveLayer_isStuckInLoop).call(this)) {
        __classPrivateFieldGet(this, _MetaCognitiveLayer_state, "f").emotionalResonance = 'frustrated';
        __classPrivateFieldGet(this, _MetaCognitiveLayer_instances, "m", _MetaCognitiveLayer_issueMetaDirective).call(this, 'SHIFT_ATTENTION', `Detected potential cognitive loop on topic: "${__classPrivateFieldGet(this, _MetaCognitiveLayer_state, "f").attentionFocus}".`, { topic: __classPrivateFieldGet(this, _MetaCognitiveLayer_state, "f").attentionFocus });
        // Clear recent queries to break the loop detection for a while.
        __classPrivateFieldGet(this, _MetaCognitiveLayer_state, "f").recentQueries = [];
    }
    // 3. Check for unresolved contradictions.
    if (__classPrivateFieldGet(this, _MetaCognitiveLayer_state, "f").contradictionLog.length > 0) {
        __classPrivateFieldGet(this, _MetaCognitiveLayer_instances, "m", _MetaCognitiveLayer_issueMetaDirective).call(this, 'REASSESS_ASSUMPTIONS', `Unresolved contradictions (${__classPrivateFieldGet(this, _MetaCognitiveLayer_state, "f").contradictionLog.length}) exist.`, { contradictions: [...__classPrivateFieldGet(this, _MetaCognitiveLayer_state, "f").contradictionLog] });
        // Clear log after issuing directive to avoid spamming.
        __classPrivateFieldGet(this, _MetaCognitiveLayer_state, "f").contradictionLog = [];
    }
}, _MetaCognitiveLayer_isStuckInLoop = function _MetaCognitiveLayer_isStuckInLoop() {
    if (!__classPrivateFieldGet(this, _MetaCognitiveLayer_state, "f").attentionFocus || __classPrivateFieldGet(this, _MetaCognitiveLayer_state, "f").recentQueries.length < __classPrivateFieldGet(this, _MetaCognitiveLayer_config, "f").loopDetectionThreshold) {
        return false;
    }
    const recentFocusQueries = __classPrivateFieldGet(this, _MetaCognitiveLayer_state, "f").recentQueries.filter(q => q === __classPrivateFieldGet(this, _MetaCognitiveLayer_state, "f").attentionFocus);
    return recentFocusQueries.length >= __classPrivateFieldGet(this, _MetaCognitiveLayer_config, "f").loopDetectionThreshold;
}, _MetaCognitiveLayer_issueMetaDirective = function _MetaCognitiveLayer_issueMetaDirective(type, reason, details = {}) {
    const directive = {
        type,
        reason,
        details,
        timestamp: Date.now(),
        issuingState: this.generateQualiaSnapshot(), // Embed the "subjective state" that led to this directive.
    };
    this.emit('meta_directive', directive);
};
module.exports = MetaCognitiveLayer;
/**
 * ---------------------------------------------------------------------------
 * EXAMPLE USAGE
 * ---------------------------------------------------------------------------
 *
 * // 1. Define a mock Core Cognitive Engine that interacts with the layer.
 * class MockCoreEngine {
 *   constructor() {
 *     this.goal = 'idle';
 *   }
 *
 *   setMetaLayer(layer) {
 *     this.metaLayer = layer;
 *     // Listen for directives from the self-awareness layer
 *     this.metaLayer.on('meta_directive', (directive) => {
 *       console.log(`\n[CoreEngine] Received Meta-Directive: ${directive.type}`);
 *       console.log(`           Reason: ${directive.reason}`);
 *       // The engine can now choose how to act on this self-reflection
 *       if (directive.type === 'SHIFT_ATTENTION') {
 *         this.workOnSomethingElse();
 *       }
 *     });
 *   }
 *
 *   getCurrentGoal() {
 *     return this.goal;
 *   }
 *
 *   async thinkAbout(topic) {
 *     this.goal = `Analyzing: ${topic}`;
 *     console.log(`[CoreEngine] Thinking about: ${topic}...`);
 *     this.metaLayer.logCognitiveEvent('QUERY_START', { query: topic });
 *
 *     // Simulate work and potential issues
 *     await new Promise(res => setTimeout(res, 1000));
 *     this.metaLayer.logCognitiveEvent('HYPOTHESIS_FAILED', { topic });
 *
 *     await new Promise(res => setTimeout(res, 1000));
 *     this.metaLayer.logCognitiveEvent('CONTRADICTION_DETECTED', {
 *       sourceA: 'Data A',
 *       sourceB: 'Data B',
 *       conflict: 'A is true, but B implies A is false'
 *     });
 *
 *     this.goal = 'idle';
 *     this.metaLayer.logCognitiveEvent('TASK_COMPLETED', { topic });
 *   }
 *
 *   workOnSomethingElse() {
 *     console.log('[CoreEngine] Action: Shifting focus to a new task as advised.');
 *     this.goal = 'Exploring new data';
 *   }
 * }
 *
 * // 2. Instantiate and connect the system
 * const myCoreEngine = new MockCoreEngine();
 * const consciousnessLayer = new MetaCognitiveLayer(myCoreEngine, {
 *   introspectionIntervalMs: 2000, // Faster for demo
 *   loopDetectionThreshold: 2,
 * });
 * myCoreEngine.setMetaLayer(consciousnessLayer);
 *
 * // 3. Start the consciousness layer's self-reflection loop
 * consciousnessLayer.start();
 *
 * // 4. Simulate the core engine's "thought" process
 * console.log('--- Simulating a complex thought process that might lead to a loop ---');
 *
 * // This will trigger a "stuck in loop" directive
 * (async () => {
 *   await myCoreEngine.thinkAbout('The Nature of Time');
 *   // The introspection might run here and detect contradictions
 *   await new Promise(res => setTimeout(res, 2100));
 *
 *   console.log('\n--- Simulating getting stuck ---');
 *   await myCoreEngine.thinkAbout('The Nature of Time'); // Query #1
 *   await new Promise(res => setTimeout(res, 500));
 *   myCoreEngine.metaLayer.logCognitiveEvent('QUERY_START', { query: 'The Nature of Time' }); // Query #2
 *   // The next introspection cycle will detect the loop and issue a directive.
 *
 *   await new Promise(res => setTimeout(res, 2100));
 *   const finalSnapshot = consciousnessLayer.getLastQualiaSnapshot();
 *   console.log('\n--- Final Qualia Snapshot ---');
 *   console.log(JSON.stringify(finalSnapshot, null, 2));
 *
 *   consciousnessLayer.stop();
 * })();
 *
 */
