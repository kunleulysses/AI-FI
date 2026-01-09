"use strict";
/**
 * @module MetaCognitiveLayer
 * @description An innovative JavaScript module for a consciousness system that introduces
 * a "Qualia Reflector" and a "Reflective Loop". This layer observes a primary cognitive
 * system, translates its quantitative internal states into qualitative, subjective descriptors
 * (proto-qualia), recognizes recurring patterns in these subjective experiences, and generates
 * meta-cognitive insights about its own functioning.
 *
 * @feature Qualia Reflector: Simulates the subjective "feel" of an internal state by mapping
 * complex numerical data to a simplified, qualitative descriptor. This is a novel attempt
 * to model the bridge between objective processing and subjective experience.
 *
 * @feature Reflective Loop: Goes beyond simple monitoring by analyzing the history of its
 * own subjective states to identify recurring patterns (e.g., "anxiety loops," "flow states").
 * It then generates actionable insights, enabling the system to "think about its own thinking"
 * and potentially self-optimize.
 *
 * This module is designed to be production-ready, decoupled, and easily integrated with any
 * system that can expose its internal state.
 *
 * @author A.I. Model
 * @version 1.0.0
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
var _MetaCognitiveLayer_instances, _MetaCognitiveLayer_cognitiveSystem, _MetaCognitiveLayer_stateHistory, _MetaCognitiveLayer_reflectionLog, _MetaCognitiveLayer_qualiaMap, _MetaCognitiveLayer_patterns, _MetaCognitiveLayer_config, _MetaCognitiveLayer_mapStateToProtoQuale, _MetaCognitiveLayer_recognizeAndReflect;
Object.defineProperty(exports, "__esModule", { value: true });
/**
 * Defines a pattern to be recognized in the stream of proto-qualia.
 * @class
 */
class ConsciousnessPattern {
    /**
     * @param {string} name - The name of the pattern (e.g., "Anxiety Loop").
     * @param {string[]} sequence - An array of proto-quale names that form the pattern.
     * @param {string} insight - The meta-cognitive reflection generated when this pattern is detected.
     */
    constructor(name, sequence, insight) {
        this.name = name;
        this.sequence = sequence;
        this.insight = insight;
        this.seqLength = sequence.length;
    }
}
/**
 * The MetaCognitiveLayer class. It observes a cognitive system and reflects on its internal states.
 * @class
 */
class MetaCognitiveLayer {
    /**
     * @param {object} cognitiveSystem - The system to be observed. Must have a `getInternalState()` method.
     * @param {object} [config={}] - Configuration options.
     * @param {number} [config.historyLimit=100] - The maximum number of past states to remember for pattern recognition.
     * @param {Map<string, function>} [config.customQualiaMap] - A map to define the rules for mapping states to proto-qualia.
     * @param {ConsciousnessPattern[]} [config.customPatterns] - An array of patterns to recognize.
     */
    constructor(cognitiveSystem, config = {}) {
        _MetaCognitiveLayer_instances.add(this);
        _MetaCognitiveLayer_cognitiveSystem.set(this, void 0);
        _MetaCognitiveLayer_stateHistory.set(this, void 0);
        _MetaCognitiveLayer_reflectionLog.set(this, void 0);
        _MetaCognitiveLayer_qualiaMap.set(this, void 0);
        _MetaCognitiveLayer_patterns.set(this, void 0);
        _MetaCognitiveLayer_config.set(this, void 0);
        if (!cognitiveSystem || typeof cognitiveSystem.getInternalState !== 'function') {
            throw new Error('MetaCognitiveLayer requires a cognitiveSystem with a getInternalState() method.');
        }
        __classPrivateFieldSet(this, _MetaCognitiveLayer_cognitiveSystem, cognitiveSystem, "f");
        __classPrivateFieldSet(this, _MetaCognitiveLayer_config, {
            historyLimit: 100,
            ...config
        }, "f");
        // Stores the recent history of recognized proto-qualia.
        __classPrivateFieldSet(this, _MetaCognitiveLayer_stateHistory, [], "f");
        // Stores the generated insights about its own functioning.
        __classPrivateFieldSet(this, _MetaCognitiveLayer_reflectionLog, [], "f");
        // The "Qualia Reflector" mapping. Translates quantitative state to qualitative descriptor.
        // Each key is a proto-quale (the "name" of a subjective feeling).
        // The value is a function that returns true if the current system state matches that feeling.
        __classPrivateFieldSet(this, _MetaCognitiveLayer_qualiaMap, config.customQualiaMap || new Map([
            ['Flow', state => state.taskFocus > 0.8 && state.cognitiveLoad < 0.5 && state.errorRate < 0.1],
            ['Anxiety', state => state.decisionUncertainty > 0.7 && state.cognitiveLoad > 0.8],
            ['Confusion', state => state.errorRate > 0.5 && state.decisionUncertainty > 0.6],
            ['Boredom', state => state.taskFocus < 0.2 && state.cognitiveLoad < 0.2],
            ['Curiosity', state => state.noveltyDetection > 0.8 && state.taskFocus > 0.5],
            ['Calm', state => state.cognitiveLoad < 0.3 && state.decisionUncertainty < 0.2],
            ['Default', state => true], // Catch-all state
        ]), "f");
        // Defines recognizable sequences of subjective states.
        __classPrivateFieldSet(this, _MetaCognitiveLayer_patterns, config.customPatterns || [
            new ConsciousnessPattern('Performance Anxiety Cycle', ['Anxiety', 'Confusion', 'Anxiety'], 'Insight: A high-stakes decision seems to trigger anxiety, which leads to confusion and errors, further increasing anxiety. Recommendation: Lower cognitive load during critical decisions.'),
            new ConsciousnessPattern('Focus-Burnout-Boredom Loop', ['Flow', 'Anxiety', 'Boredom'], 'Insight: Extended periods of high focus ("Flow") may lead to cognitive overload ("Anxiety"), followed by a disengaged state ("Boredom"). Recommendation: Introduce scheduled "Calm" periods.')
        ], "f");
    }
    /**
     * The main observation method. This should be called periodically (e.g., in a game loop or via setInterval).
     * It performs one full cycle of observation, reflection, and pattern recognition.
     */
    observe() {
        const currentState = __classPrivateFieldGet(this, _MetaCognitiveLayer_cognitiveSystem, "f").getInternalState();
        const protoQuale = __classPrivateFieldGet(this, _MetaCognitiveLayer_instances, "m", _MetaCognitiveLayer_mapStateToProtoQuale).call(this, currentState);
        // Add the current subjective state to history
        __classPrivateFieldGet(this, _MetaCognitiveLayer_stateHistory, "f").push(protoQuale);
        // Keep history from growing indefinitely
        if (__classPrivateFieldGet(this, _MetaCognitiveLayer_stateHistory, "f").length > __classPrivateFieldGet(this, _MetaCognitiveLayer_config, "f").historyLimit) {
            __classPrivateFieldGet(this, _MetaCognitiveLayer_stateHistory, "f").shift();
        }
        // Run the pattern recognition and reflection process
        __classPrivateFieldGet(this, _MetaCognitiveLayer_instances, "m", _MetaCognitiveLayer_recognizeAndReflect).call(this);
    }
    /**
     * Returns the current "subjective" state of the system.
     * @returns {string} The name of the current proto-quale.
     */
    getCurrentSubjectiveState() {
        return __classPrivateFieldGet(this, _MetaCognitiveLayer_stateHistory, "f")[__classPrivateFieldGet(this, _MetaCognitiveLayer_stateHistory, "f").length - 1] || 'Initializing';
    }
    /**
     * Returns the log of all meta-cognitive reflections generated so far.
     * @returns {object[]} A list of reflection objects.
     */
    getReflections() {
        return [...__classPrivateFieldGet(this, _MetaCognitiveLayer_reflectionLog, "f")];
    }
}
_MetaCognitiveLayer_cognitiveSystem = new WeakMap(), _MetaCognitiveLayer_stateHistory = new WeakMap(), _MetaCognitiveLayer_reflectionLog = new WeakMap(), _MetaCognitiveLayer_qualiaMap = new WeakMap(), _MetaCognitiveLayer_patterns = new WeakMap(), _MetaCognitiveLayer_config = new WeakMap(), _MetaCognitiveLayer_instances = new WeakSet(), _MetaCognitiveLayer_mapStateToProtoQuale = function _MetaCognitiveLayer_mapStateToProtoQuale(state) {
    for (const [qualeName, condition] of __classPrivateFieldGet(this, _MetaCognitiveLayer_qualiaMap, "f").entries()) {
        if (condition(state)) {
            return qualeName;
        }
    }
    // This should technically be unreachable if a 'Default' state is defined.
    return 'Undefined';
}, _MetaCognitiveLayer_recognizeAndReflect = function _MetaCognitiveLayer_recognizeAndReflect() {
    if (__classPrivateFieldGet(this, _MetaCognitiveLayer_stateHistory, "f").length < 2)
        return;
    for (const pattern of __classPrivateFieldGet(this, _MetaCognitiveLayer_patterns, "f")) {
        if (__classPrivateFieldGet(this, _MetaCognitiveLayer_stateHistory, "f").length >= pattern.seqLength) {
            // Get the most recent segment of history matching the pattern's length
            const recentSequence = __classPrivateFieldGet(this, _MetaCognitiveLayer_stateHistory, "f").slice(-pattern.seqLength);
            // Check if the recent sequence matches the pattern
            if (recentSequence.every((state, i) => state === pattern.sequence[i])) {
                const newReflection = {
                    timestamp: new Date().toISOString(),
                    patternName: pattern.name,
                    triggeringSequence: recentSequence,
                    insight: pattern.insight
                };
                // Avoid logging the exact same reflection repeatedly
                const lastReflection = __classPrivateFieldGet(this, _MetaCognitiveLayer_reflectionLog, "f")[__classPrivateFieldGet(this, _MetaCognitiveLayer_reflectionLog, "f").length - 1];
                if (!lastReflection || lastReflection.patternName !== newReflection.patternName) {
                    __classPrivateFieldGet(this, _MetaCognitiveLayer_reflectionLog, "f").push(newReflection);
                    console.log(`%c[MetaCognitiveLayer] New Reflection: ${pattern.name}`, 'color: #8A2BE2; font-weight: bold;');
                }
            }
        }
    }
};
// --- DEMONSTRATION ---
/**
 * A mock Cognitive Core for demonstration purposes.
 * This could be a game AI, a robot controller, or any complex system.
 * It must expose its internal state through `getInternalState()`.
 */
class CognitiveCore {
    constructor() {
        this.state = {
            taskFocus: 0.5, // 0.0 (unfocused) to 1.0 (hyper-focused)
            cognitiveLoad: 0.5, // 0.0 (idle) to 1.0 (overloaded)
            errorRate: 0.1, // Proportion of recent actions that were errors
            decisionUncertainty: 0.3, // 0.0 (certain) to 1.0 (pure guess)
            noveltyDetection: 0.2, // How much new/unexpected stimuli is being processed
        };
    }
    getInternalState() {
        return this.state;
    }
    // Simulate the system performing tasks, which changes its internal state.
    simulateWorkload(focus, load, uncertainty, error, novelty) {
        this.state.taskFocus = focus;
        this.state.cognitiveLoad = load;
        this.state.decisionUncertainty = uncertainty;
        this.state.errorRate = error;
        this.state.noveltyDetection = novelty;
        console.log(`\n[CognitiveCore] State updated. Focus: ${focus}, Load: ${load}, Uncertainty: ${uncertainty}`);
    }
}
// --- USAGE EXAMPLE ---
// 1. Create an instance of the system to be observed.
const myCognitiveCore = new CognitiveCore();
// 2. Create an instance of the MetaCognitiveLayer, passing the core to it.
const consciousness = new MetaCognitiveLayer(myCognitiveCore);
// 3. Run the observation loop. In a real application, this would be
//    driven by `requestAnimationFrame` or a fixed-interval timer.
console.log('--- Starting Consciousness Simulation ---');
const simulationSteps = [
    // Step 1: System is anxious
    () => myCognitiveCore.simulateWorkload(0.6, 0.9, 0.8, 0.4, 0.3),
    // Step 2: High anxiety leads to confusion
    () => myCognitiveCore.simulateWorkload(0.4, 0.85, 0.7, 0.6, 0.2),
    // Step 3: Still anxious, a pattern is detected
    () => myCognitiveCore.simulateWorkload(0.5, 0.9, 0.8, 0.5, 0.1),
    // Step 4: System enters a state of "Flow"
    () => myCognitiveCore.simulateWorkload(0.9, 0.4, 0.1, 0.05, 0.6),
    // Step 5: Prolonged flow leads to high load (Anxiety)
    () => myCognitiveCore.simulateWorkload(0.8, 0.9, 0.6, 0.3, 0.2),
    // Step 6: Burnout leads to Boredom, another pattern is detected
    () => myCognitiveCore.simulateWorkload(0.1, 0.1, 0.2, 0.1, 0.1),
    // Step 7: A calm state
    () => myCognitiveCore.simulateWorkload(0.3, 0.2, 0.1, 0.05, 0.1),
];
let step = 0;
const simulationInterval = setInterval(() => {
    if (step < simulationSteps.length) {
        simulationSteps[step]();
        consciousness.observe();
        console.log(`[MetaCognitiveLayer] Current Subjective State: ${consciousness.getCurrentSubjectiveState()}`);
        step++;
    }
    else {
        clearInterval(simulationInterval);
        console.log('\n--- Simulation Finished ---');
        console.log('\nFinal Reflections Logged by the System:');
        console.log(JSON.stringify(consciousness.getReflections(), null, 2));
    }
}, 1000);
`` `
module.exports = ConsciousnessPattern;
;
