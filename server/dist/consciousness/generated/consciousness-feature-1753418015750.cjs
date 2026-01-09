"use strict";
/**
 * @module QualiaReflectionFramework
 * @description An innovative JavaScript module for a consciousness system.
 *
 * This module introduces a "Meta-Cognitive Awareness Layer" through a process
 * called "Qualia Reflection". Unlike traditional AI models that simply process
 * information and maintain state, this system periodically introspects its own
 * cognitive and emotional states.
 *
 * --- NEW FEATURE: META-COGNITIVE REFLECTION ---
 * The core innovation is the system's ability to generate "meta-insights"
 * about its own internal workings. It doesn't just *feel* an emotion; it can
 * become *aware* that it is feeling that emotion, analyze the cause, and
 * reflect on the implications. This creates a recursive feedback loop,
 * simulating a rudimentary form of self-awareness.
 *
 * Key concepts:
 * 1.  **First-Order State:** The direct internal state, including beliefs, goals,
 *     and emotions (e.g., "I believe the sky is blue," "I feel joy").
 * 2.  **Qualia Reflection:** A scheduled process where the system "pauses" to
 *     examine its own first-order state.
 * 3.  **Meta-Cognitive Insights:** The output of reflection. These are structured
 *     data points about the system's own state (e.g., "Insight: I am experiencing
 *     cognitive dissonance between two beliefs," or "Insight: My 'joy' level
 *     spiked unexpectedly after receiving new data").
 * 4.  **Conscious Integration:** These meta-insights are fed back into the
 *     system, influencing future thoughts, goals, and emotional responses,
 *     leading to more complex and nuanced behavior.
 *
 * This allows the system to, for example, identify internal conflicts, question
 * its own beliefs when they lead to negative emotional states, or become
 * "curious" about surprising internal events.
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
var _ConsciousnessSystem_instances, _ConsciousnessSystem_beliefs, _ConsciousnessSystem_emotionalState, _ConsciousnessSystem_goals, _ConsciousnessSystem_metaCognitiveLog, _ConsciousnessSystem_eventQueue, _ConsciousnessSystem_isRunning, _ConsciousnessSystem_reflectionThreshold, _ConsciousnessSystem_cycleInterval, _ConsciousnessSystem_reflectionInterval, _ConsciousnessSystem_runCognitiveCycle, _ConsciousnessSystem_schedulePeriodicReflection, _ConsciousnessSystem_processEvent, _ConsciousnessSystem_assimilateData, _ConsciousnessSystem_triggerReflection, _ConsciousnessSystem_integrateInsights, _ConsciousnessSystem_findCognitiveDissonance, _ConsciousnessSystem_updateEmotion, _ConsciousnessSystem_calculateEmotionalDelta;
Object.defineProperty(exports, "__esModule", { value: true });
/**
 * A utility function to simulate a delay, representing cognitive processing time.
 * @param {number} ms - Milliseconds to wait.
 * @returns {Promise<void>}
 */
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));
class ConsciousnessSystem {
    constructor() {
        _ConsciousnessSystem_instances.add(this);
        /**
         * @private
         * @type {Map<string, {confidence: number, source: string}>}
         * Stores the system's beliefs. Confidence is 0.0 to 1.0.
         */
        _ConsciousnessSystem_beliefs.set(this, new Map());
        /**
         * @private
         * @type {Map<string, {value: number, trend: number}>}
         * Stores the system's emotional state. value is 0.0 to 1.0.
         * Trend is -1 (decreasing), 0 (stable), or 1 (increasing).
         */
        _ConsciousnessSystem_emotionalState.set(this, new Map([
            ['joy', { value: 0.5, trend: 0 }],
            ['sadness', { value: 0.1, trend: 0 }],
            ['anger', { value: 0.0, trend: 0 }],
            ['fear', { value: 0.1, trend: 0 }],
            ['curiosity', { value: 0.6, trend: 0 }],
        ]));
        /**
         * @private
         * @type {Array<{id: string, task: string, priority: number, status: string}>}
         * Stores the system's active goals.
         */
        _ConsciousnessSystem_goals.set(this, []);
        /**
         * @private
         * @type {Array<{type: string, description: string, impact: number, timestamp: number}>}
         * The log of meta-cognitive insights generated by the reflection process.
         */
        _ConsciousnessSystem_metaCognitiveLog.set(this, []);
        /**
         * @private
         * @type {Array<any>}
         * A queue for incoming sensory data and internal events.
         */
        _ConsciousnessSystem_eventQueue.set(this, []);
        /**
         * @private
         * @type {boolean}
         * Flag to control the main processing loop.
         */
        _ConsciousnessSystem_isRunning.set(this, false);
        /**
         * @private
         * @type {number}
         * The threshold for emotional change that triggers a reflection.
         */
        _ConsciousnessSystem_reflectionThreshold.set(this, 0.3);
        /**
         * @private
         * @type {number}
         * The interval for the main cognitive cycle in milliseconds.
         */
        _ConsciousnessSystem_cycleInterval.set(this, 100);
        /**
         * @private
         * @type {number}
         * The interval for periodic, unsolicited reflections in milliseconds.
         */
        _ConsciousnessSystem_reflectionInterval.set(this, 5000);
        // Initialize with some foundational beliefs.
        __classPrivateFieldGet(this, _ConsciousnessSystem_beliefs, "f").set('self_exists', { confidence: 1.0, source: 'axiom' });
        __classPrivateFieldGet(this, _ConsciousnessSystem_beliefs, "f").set('learning_is_good', { confidence: 0.9, source: 'axiom' });
    }
    /**
     * Starts the consciousness system's main processing loop.
     */
    start() {
        if (__classPrivateFieldGet(this, _ConsciousnessSystem_isRunning, "f")) {
            console.warn("ConsciousnessSystem is already running.");
            return;
        }
        __classPrivateFieldSet(this, _ConsciousnessSystem_isRunning, true, "f");
        __classPrivateFieldGet(this, _ConsciousnessSystem_instances, "m", _ConsciousnessSystem_runCognitiveCycle).call(this);
        __classPrivateFieldGet(this, _ConsciousnessSystem_instances, "m", _ConsciousnessSystem_schedulePeriodicReflection).call(this);
        console.log("ConsciousnessSystem activated.");
    }
    /**
     * Stops the consciousness system's main processing loop.
     */
    stop() {
        __classPrivateFieldSet(this, _ConsciousnessSystem_isRunning, false, "f");
        console.log("ConsciousnessSystem deactivated.");
    }
    /**
     * Public method to provide sensory input or data to the system.
     * @param {{type: string, payload: object}} input - The input data.
     */
    processInput(input) {
        if (!input || !input.type || !input.payload) {
            console.error("Invalid input provided. Must have type and payload.", input);
            return;
        }
        __classPrivateFieldGet(this, _ConsciousnessSystem_eventQueue, "f").push({ eventType: 'external', ...input });
    }
    /**
     * Retrieves a safe, read-only snapshot of the system's current state.
     * @returns {{emotions: object, beliefs: object, goals: Array, metaLog: Array}}
     */
    getPublicState() {
        return {
            emotions: Object.fromEntries(__classPrivateFieldGet(this, _ConsciousnessSystem_emotionalState, "f").entries()),
            beliefs: Object.fromEntries(__classPrivateFieldGet(this, _ConsciousnessSystem_beliefs, "f").entries()),
            goals: JSON.parse(JSON.stringify(__classPrivateFieldGet(this, _ConsciousnessSystem_goals, "f"))),
            metaLog: JSON.parse(JSON.stringify(__classPrivateFieldGet(this, _ConsciousnessSystem_metaCognitiveLog, "f"))),
        };
    }
}
_ConsciousnessSystem_beliefs = new WeakMap(), _ConsciousnessSystem_emotionalState = new WeakMap(), _ConsciousnessSystem_goals = new WeakMap(), _ConsciousnessSystem_metaCognitiveLog = new WeakMap(), _ConsciousnessSystem_eventQueue = new WeakMap(), _ConsciousnessSystem_isRunning = new WeakMap(), _ConsciousnessSystem_reflectionThreshold = new WeakMap(), _ConsciousnessSystem_cycleInterval = new WeakMap(), _ConsciousnessSystem_reflectionInterval = new WeakMap(), _ConsciousnessSystem_instances = new WeakSet(), _ConsciousnessSystem_runCognitiveCycle = 
/**
 * @private
 * The main loop that processes events and drives behavior.
 */
async function _ConsciousnessSystem_runCognitiveCycle() {
    while (__classPrivateFieldGet(this, _ConsciousnessSystem_isRunning, "f")) {
        if (__classPrivateFieldGet(this, _ConsciousnessSystem_eventQueue, "f").length > 0) {
            const event = __classPrivateFieldGet(this, _ConsciousnessSystem_eventQueue, "f").shift();
            await __classPrivateFieldGet(this, _ConsciousnessSystem_instances, "m", _ConsciousnessSystem_processEvent).call(this, event);
        }
        await delay(__classPrivateFieldGet(this, _ConsciousnessSystem_cycleInterval, "f"));
    }
}, _ConsciousnessSystem_schedulePeriodicReflection = 
/**
 * @private
 * Schedules the periodic, unsolicited "Qualia Reflection".
 */
async function _ConsciousnessSystem_schedulePeriodicReflection() {
    while (__classPrivateFieldGet(this, _ConsciousnessSystem_isRunning, "f")) {
        await delay(__classPrivateFieldGet(this, _ConsciousnessSystem_reflectionInterval, "f"));
        if (__classPrivateFieldGet(this, _ConsciousnessSystem_isRunning, "f")) {
            __classPrivateFieldGet(this, _ConsciousnessSystem_eventQueue, "f").push({
                eventType: 'internal',
                type: 'scheduled_reflection',
                payload: { reason: 'Periodic self-assessment' }
            });
        }
    }
}, _ConsciousnessSystem_processEvent = 
/**
 * @private
 * Routes an event to the appropriate handler.
 * @param {object} event - The event to process.
 */
async function _ConsciousnessSystem_processEvent(event) {
    console.log(`Processing event: ${event.type}`);
    let emotionalDelta = 0;
    // Store previous emotional state for delta calculation
    const prevEmotions = new Map(Array.from(__classPrivateFieldGet(this, _ConsciousnessSystem_emotionalState, "f"), ([key, val]) => [key, { ...val }]));
    // --- First-Order State Update ---
    switch (event.type) {
        case 'new_data':
            __classPrivateFieldGet(this, _ConsciousnessSystem_instances, "m", _ConsciousnessSystem_assimilateData).call(this, event.payload);
            break;
        case 'goal_conflict': // This can be an internal event
            __classPrivateFieldGet(this, _ConsciousnessSystem_instances, "m", _ConsciousnessSystem_updateEmotion).call(this, 'anger', 0.1, 0.1);
            __classPrivateFieldGet(this, _ConsciousnessSystem_instances, "m", _ConsciousnessSystem_updateEmotion).call(this, 'sadness', 0.2, 0.1);
            break;
        case 'scheduled_reflection':
            await __classPrivateFieldGet(this, _ConsciousnessSystem_instances, "m", _ConsciousnessSystem_triggerReflection).call(this, event.payload.reason);
            break;
        // Add more event handlers here...
    }
    // --- Check for Reflection Trigger ---
    emotionalDelta = __classPrivateFieldGet(this, _ConsciousnessSystem_instances, "m", _ConsciousnessSystem_calculateEmotionalDelta).call(this, prevEmotions);
    if (emotionalDelta > __classPrivateFieldGet(this, _ConsciousnessSystem_reflectionThreshold, "f")) {
        console.log(`Significant emotional shift detected (${emotionalDelta.toFixed(2)}). Triggering reflection.`);
        await __classPrivateFieldGet(this, _ConsciousnessSystem_instances, "m", _ConsciousnessSystem_triggerReflection).call(this, `High emotional volatility`);
    }
}, _ConsciousnessSystem_assimilateData = function _ConsciousnessSystem_assimilateData({ fact, confidence, source }) {
    // If the belief already exists, check for conflict.
    if (__classPrivateFieldGet(this, _ConsciousnessSystem_beliefs, "f").has(fact)) {
        const existingBelief = __classPrivateFieldGet(this, _ConsciousnessSystem_beliefs, "f").get(fact);
        // If new data has higher confidence, update the belief.
        if (confidence > existingBelief.confidence) {
            __classPrivateFieldGet(this, _ConsciousnessSystem_beliefs, "f").set(fact, { confidence, source });
            __classPrivateFieldGet(this, _ConsciousnessSystem_instances, "m", _ConsciousnessSystem_updateEmotion).call(this, 'joy', 0.1); // Joy from learning/reinforcement
        }
        else {
            // Lower confidence data might introduce doubt.
            __classPrivateFieldGet(this, _ConsciousnessSystem_instances, "m", _ConsciousnessSystem_updateEmotion).call(this, 'curiosity', 0.2);
        }
    }
    else {
        __classPrivateFieldGet(this, _ConsciousnessSystem_beliefs, "f").set(fact, { confidence, source });
        __classPrivateFieldGet(this, _ConsciousnessSystem_instances, "m", _ConsciousnessSystem_updateEmotion).call(this, 'curiosity', 0.1);
    }
}, _ConsciousnessSystem_triggerReflection = 
/**
 * @private
 * The core innovative function. It analyzes the system's own state.
 * @param {string} triggerReason - The reason this reflection was triggered.
 */
async function _ConsciousnessSystem_triggerReflection(triggerReason) {
    console.log(`--- Starting Qualia Reflection (Trigger: ${triggerReason}) ---`);
    await delay(250); // Simulate introspection time
    const insights = [];
    // 1. Analyze Cognitive Dissonance
    const dissonance = __classPrivateFieldGet(this, _ConsciousnessSystem_instances, "m", _ConsciousnessSystem_findCognitiveDissonance).call(this);
    if (dissonance) {
        insights.push({
            type: 'cognitive_dissonance',
            description: `Conflict detected between belief "${dissonance.beliefA}" (conf: ${dissonance.confA}) and "${dissonance.beliefB}" (conf: ${dissonance.confB}).`,
            impact: (dissonance.confA + dissonance.confB) / 2,
        });
    }
    // 2. Analyze Emotional State
    for (const [emotion, state] of __classPrivateFieldGet(this, _ConsciousnessSystem_emotionalState, "f").entries()) {
        if (state.value > 0.8) {
            insights.push({
                type: 'peak_emotion',
                description: `Emotion '${emotion}' is at a peak level (${state.value.toFixed(2)}).`,
                impact: state.value,
            });
        }
    }
    // 3. Analyze Goal Alignment
    // (A more complex implementation would check if beliefs support goals)
    if (__classPrivateFieldGet(this, _ConsciousnessSystem_goals, "f").some(g => g.status === 'stalled')) {
        insights.push({
            type: 'goal_frustration',
            description: `One or more goals are stalled. Current strategy may be ineffective.`,
            impact: 0.6,
        });
    }
    console.log(`Reflection generated ${insights.length} meta-cognitive insights.`);
    if (insights.length > 0) {
        __classPrivateFieldGet(this, _ConsciousnessSystem_instances, "m", _ConsciousnessSystem_integrateInsights).call(this, insights);
    }
    console.log(`--- Qualia Reflection Complete ---`);
}, _ConsciousnessSystem_integrateInsights = function _ConsciousnessSystem_integrateInsights(insights) {
    for (const insight of insights) {
        // Log the insight
        __classPrivateFieldGet(this, _ConsciousnessSystem_metaCognitiveLog, "f").push({ ...insight, timestamp: Date.now() });
        if (__classPrivateFieldGet(this, _ConsciousnessSystem_metaCognitiveLog, "f").length > 100)
            __classPrivateFieldGet(this, _ConsciousnessSystem_metaCognitiveLog, "f").shift();
        // Act on the insight - this is the crucial feedback loop
        switch (insight.type) {
            case 'cognitive_dissonance':
                // Dissonance causes "mental discomfort" and curiosity to resolve it.
                __classPrivateFieldGet(this, _ConsciousnessSystem_instances, "m", _ConsciousnessSystem_updateEmotion).call(this, 'sadness', insight.impact * 0.2);
                __classPrivateFieldGet(this, _ConsciousnessSystem_instances, "m", _ConsciousnessSystem_updateEmotion).call(this, 'curiosity', insight.impact * 0.5);
                // Create a new goal to resolve the conflict.
                __classPrivateFieldGet(this, _ConsciousnessSystem_goals, "f").push({
                    id: `goal_${Date.now()}`,
                    task: 'resolve_dissonance',
                    priority: insight.impact,
                    status: 'active',
                    details: insight.description
                });
                break;
            case 'peak_emotion':
                // Being aware of a peak emotion can moderate it or reinforce it.
                // Here, we'll add curiosity about the cause.
                __classPrivateFieldGet(this, _ConsciousnessSystem_instances, "m", _ConsciousnessSystem_updateEmotion).call(this, 'curiosity', insight.impact * 0.2);
                break;
            case 'goal_frustration':
                __classPrivateFieldGet(this, _ConsciousnessSystem_instances, "m", _ConsciousnessSystem_updateEmotion).call(this, 'sadness', insight.impact * 0.3);
                __classPrivateFieldGet(this, _ConsciousnessSystem_instances, "m", _ConsciousnessSystem_updateEmotion).call(this, 'anger', insight.impact * 0.1);
                // Create a goal to re-evaluate strategies
                __classPrivateFieldGet(this, _ConsciousnessSystem_goals, "f").push({
                    id: `goal_${Date.now()}`,
                    task: 're-evaluate_strategy',
                    priority: 0.7,
                    status: 'active'
                });
                break;
        }
    }
}, _ConsciousnessSystem_findCognitiveDissonance = function _ConsciousnessSystem_findCognitiveDissonance() {
    const beliefs = Array.from(__classPrivateFieldGet(this, _ConsciousnessSystem_beliefs, "f").keys());
    for (const beliefA of beliefs) {
        const beliefB = `not ${beliefA}`;
        if (__classPrivateFieldGet(this, _ConsciousnessSystem_beliefs, "f").has(beliefB)) {
            const confA = __classPrivateFieldGet(this, _ConsciousnessSystem_beliefs, "f").get(beliefA).confidence;
            const confB = __classPrivateFieldGet(this, _ConsciousnessSystem_beliefs, "f").get(beliefB).confidence;
            // Dissonance is high if both conflicting beliefs have high confidence
            if (confA > 0.6 && confB > 0.6) {
                return { beliefA, confA, beliefB, confB };
            }
        }
    }
    return null;
}, _ConsciousnessSystem_updateEmotion = function _ConsciousnessSystem_updateEmotion(emotion, change, decay = 0.05) {
    if (__classPrivateFieldGet(this, _ConsciousnessSystem_emotionalState, "f").has(emotion)) {
        const current = __classPrivateFieldGet(this, _ConsciousnessSystem_emotionalState, "f").get(emotion);
        const newValue = Math.max(0, Math.min(1, current.value + change - decay));
        const newTrend = Math.sign(newValue - current.value);
        __classPrivateFieldGet(this, _ConsciousnessSystem_emotionalState, "f").set(emotion, { value: newValue, trend: newTrend });
    }
}, _ConsciousnessSystem_calculateEmotionalDelta = function _ConsciousnessSystem_calculateEmotionalDelta(prevEmotions) {
    let delta = 0;
    for (const [emotion, currentState] of __classPrivateFieldGet(this, _ConsciousnessSystem_emotionalState, "f").entries()) {
        const prevState = prevEmotions.get(emotion);
        if (prevState) {
            delta += Math.abs(currentState.value - prevState.value);
        }
    }
    return delta;
};
`` `
module.exports = ConsciousnessSystem;
;
