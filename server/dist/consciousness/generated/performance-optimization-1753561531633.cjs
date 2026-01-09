"use strict";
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
var _ConsciousnessPerformanceOptimizer_instances, _ConsciousnessPerformanceOptimizer_eventQueue, _ConsciousnessPerformanceOptimizer_isProcessing, _ConsciousnessPerformanceOptimizer_isRunning, _ConsciousnessPerformanceOptimizer_worker, _ConsciousnessPerformanceOptimizer_workerTaskQueue, _ConsciousnessPerformanceOptimizer_nextTaskId, _ConsciousnessPerformanceOptimizer_eventObjectPool, _ConsciousnessPerformanceOptimizer_shortTermMemory, _ConsciousnessPerformanceOptimizer_longTermMemory, _ConsciousnessPerformanceOptimizer_maxLtmSize, _ConsciousnessPerformanceOptimizer_metrics, _ConsciousnessPerformanceOptimizer_latencySamples, _ConsciousnessPerformanceOptimizer_queueLengthSamples, _ConsciousnessPerformanceOptimizer_maxSamples, _ConsciousnessPerformanceOptimizer_memoizationCache, _ConsciousnessPerformanceOptimizer_initializeWorker, _ConsciousnessPerformanceOptimizer_scheduleProcessing, _ConsciousnessPerformanceOptimizer_processQueue, _ConsciousnessPerformanceOptimizer_handleEvent, _ConsciousnessPerformanceOptimizer_offloadComputation, _ConsciousnessPerformanceOptimizer_memoizedCognitiveAnalysis, _ConsciousnessPerformanceOptimizer_integrateMemory, _ConsciousnessPerformanceOptimizer_pruneLongTermMemory, _ConsciousnessPerformanceOptimizer_initializeObjectPool, _ConsciousnessPerformanceOptimizer_acquireEventObject, _ConsciousnessPerformanceOptimizer_releaseEventObject, _ConsciousnessPerformanceOptimizer_recordLatency, _ConsciousnessPerformanceOptimizer_recordQueueLength, _ConsciousnessPerformanceOptimizer_calculateAverage, _ConsciousnessPerformanceOptimizer_hashObject;
Object.defineProperty(exports, "__esModule", { value: true });
/**
 * @module ConsciousnessPerformanceOptimizer
 * @description A highly optimized module for managing the performance of a conceptual
 * "Consciousness System". This module integrates several advanced JavaScript performance
 * patterns to ensure efficient event processing, memory management, and low-latency
 * computations, crucial for a responsive and scalable cognitive architecture.
 *
 * Features:
 * 1.  **Event Processing Optimization**: Uses a priority queue and batch processing with
 *     `requestIdleCallback` to handle events without blocking the main thread. High-priority
 *     events (e.g., "threats") are processed immediately.
 * 2.  **Memory Management**: Implements object pooling to reduce garbage collection pressure,
 *     WeakMap for ephemeral caching (short-term memory), and a capped Map for long-term
 *     memory to prevent memory leaks.
 * 3.  **Computational Efficiency**: Offloads heavy computations to a Web Worker to keep the
 *     main consciousness loop responsive. Uses memoization for expensive, pure functions.
 * 4.  **Latency Reduction**: The priority queue ensures that critical calculations are
 *     not delayed by low-priority background processing. Asynchronous operations prevent
 *     long-running tasks from stalling the system.
 * 5.  **Performance Monitoring**: In-built monitoring tracks key metrics like processing
 *     latency, memory usage, cache efficiency, and worker load.
 */
class ConsciousnessPerformanceOptimizer {
    // #endregion
    /**
     * Initializes the consciousness performance module.
     * @param {object} [options={}] - Configuration options.
     * @param {number} [options.maxLtmSize=10000] - Maximum size of the long-term memory store.
     * @param {number} [options.poolInitialSize=100] - Initial size of the event object pool.
     */
    constructor(options = {}) {
        _ConsciousnessPerformanceOptimizer_instances.add(this);
        // --- Private Class Fields ---
        // #region Core Properties
        _ConsciousnessPerformanceOptimizer_eventQueue.set(this, []); // A priority queue for incoming cognitive events.
        _ConsciousnessPerformanceOptimizer_isProcessing.set(this, false); // Flag to prevent multiple processing loops.
        _ConsciousnessPerformanceOptimizer_isRunning.set(this, true); // Flag to control the main processing loop.
        _ConsciousnessPerformanceOptimizer_worker.set(this, void 0); // Web Worker for offloading heavy computations.
        _ConsciousnessPerformanceOptimizer_workerTaskQueue.set(this, new Map()); // Tracks tasks sent to the worker.
        _ConsciousnessPerformanceOptimizer_nextTaskId.set(this, 0); // Simple ID generator for worker tasks.
        // #endregion
        // #region Memory Management
        _ConsciousnessPerformanceOptimizer_eventObjectPool.set(this, []); // Pool for reusing event objects to reduce GC.
        _ConsciousnessPerformanceOptimizer_shortTermMemory.set(this, new WeakMap()); // Cache for transient data, allows GC.
        _ConsciousnessPerformanceOptimizer_longTermMemory.set(this, new Map()); // Capped storage for persistent memories.
        _ConsciousnessPerformanceOptimizer_maxLtmSize.set(this, 10000); // Max number of entries in long-term memory.
        // #endregion
        // #region Performance Monitoring
        _ConsciousnessPerformanceOptimizer_metrics.set(this, {
            eventsProcessed: 0,
            highPriorityEvents: 0,
            avgProcessingLatencyMs: 0,
            maxProcessingLatencyMs: 0,
            avgQueueLength: 0,
            workerTasks: 0,
            cacheHits: 0,
            cacheMisses: 0,
            ltmSize: 0,
            poolSize: 0,
        });
        _ConsciousnessPerformanceOptimizer_latencySamples.set(this, []);
        _ConsciousnessPerformanceOptimizer_queueLengthSamples.set(this, []);
        _ConsciousnessPerformanceOptimizer_maxSamples.set(this, 100); // Number of samples for calculating averages.
        // #endregion
        // #region Memoization Cache
        _ConsciousnessPerformanceOptimizer_memoizationCache.set(this, new Map());
        __classPrivateFieldSet(this, _ConsciousnessPerformanceOptimizer_maxLtmSize, options.maxLtmSize || 10000, "f");
        __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_instances, "m", _ConsciousnessPerformanceOptimizer_initializeWorker).call(this);
        __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_instances, "m", _ConsciousnessPerformanceOptimizer_initializeObjectPool).call(this, options.poolInitialSize || 100);
        console.log("ConsciousnessPerformanceOptimizer Initialized.");
    }
    // --- Public API ---
    /**
     * Processes a new sensory input or internal thought.
     * Events are queued and processed based on priority.
     * @param {string} type - The type of event (e.g., 'SENSORY_INPUT', 'INTERNAL_THOUGHT').
     * @param {object} data - The payload associated with the event.
     * @param {number} [priority=1] - The priority of the event (0=highest, 1=normal, 2=low).
     */
    processEvent(type, data, priority = 1) {
        if (!__classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_isRunning, "f"))
            return;
        const event = __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_instances, "m", _ConsciousnessPerformanceOptimizer_acquireEventObject).call(this);
        event.type = type;
        event.data = data;
        event.priority = priority;
        event.timestamp = performance.now();
        // High-priority events can trigger an immediate processing cycle.
        // Others are added to the queue to be processed during idle time.
        if (priority === 0) {
            __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_metrics, "f").highPriorityEvents++;
            __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_eventQueue, "f").unshift(event); // Add to the front for immediate processing.
            __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_instances, "m", _ConsciousnessPerformanceOptimizer_scheduleProcessing).call(this);
        }
        else {
            __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_eventQueue, "f").push(event);
            // Sort by priority (lower number is higher priority)
            __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_eventQueue, "f").sort((a, b) => a.priority - b.priority);
            __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_instances, "m", _ConsciousnessPerformanceOptimizer_scheduleProcessing).call(this);
        }
    }
    /**
     * Retrieves the current performance metrics snapshot.
     * @returns {object} An object containing key performance indicators.
     */
    getPerformanceMetrics() {
        __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_metrics, "f").ltmSize = __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_longTermMemory, "f").size;
        __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_metrics, "f").poolSize = __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_eventObjectPool, "f").length;
        __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_metrics, "f").avgQueueLength = __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_instances, "m", _ConsciousnessPerformanceOptimizer_calculateAverage).call(this, __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_queueLengthSamples, "f"));
        __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_metrics, "f").avgProcessingLatencyMs = __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_instances, "m", _ConsciousnessPerformanceOptimizer_calculateAverage).call(this, __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_latencySamples, "f"));
        return { ...__classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_metrics, "f") };
    }
    /**
     * Shuts down the optimizer, terminates the worker, and clears queues.
     */
    shutdown() {
        console.log("Shutting down ConsciousnessPerformanceOptimizer...");
        __classPrivateFieldSet(this, _ConsciousnessPerformanceOptimizer_isRunning, false, "f");
        if (__classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_worker, "f")) {
            __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_worker, "f").terminate();
        }
        __classPrivateFieldSet(this, _ConsciousnessPerformanceOptimizer_eventQueue, [], "f");
        __classPrivateFieldSet(this, _ConsciousnessPerformanceOptimizer_eventObjectPool, [], "f");
        __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_workerTaskQueue, "f").clear();
        console.log("Shutdown complete.");
    }
}
_ConsciousnessPerformanceOptimizer_eventQueue = new WeakMap(), _ConsciousnessPerformanceOptimizer_isProcessing = new WeakMap(), _ConsciousnessPerformanceOptimizer_isRunning = new WeakMap(), _ConsciousnessPerformanceOptimizer_worker = new WeakMap(), _ConsciousnessPerformanceOptimizer_workerTaskQueue = new WeakMap(), _ConsciousnessPerformanceOptimizer_nextTaskId = new WeakMap(), _ConsciousnessPerformanceOptimizer_eventObjectPool = new WeakMap(), _ConsciousnessPerformanceOptimizer_shortTermMemory = new WeakMap(), _ConsciousnessPerformanceOptimizer_longTermMemory = new WeakMap(), _ConsciousnessPerformanceOptimizer_maxLtmSize = new WeakMap(), _ConsciousnessPerformanceOptimizer_metrics = new WeakMap(), _ConsciousnessPerformanceOptimizer_latencySamples = new WeakMap(), _ConsciousnessPerformanceOptimizer_queueLengthSamples = new WeakMap(), _ConsciousnessPerformanceOptimizer_maxSamples = new WeakMap(), _ConsciousnessPerformanceOptimizer_memoizationCache = new WeakMap(), _ConsciousnessPerformanceOptimizer_instances = new WeakSet(), _ConsciousnessPerformanceOptimizer_initializeWorker = function _ConsciousnessPerformanceOptimizer_initializeWorker() {
    const workerCode = `
            // --- Worker Scope ---
            // A simple function to simulate a heavy, blocking computation.
            function performComplexAnalysis(data) {
                const start = performance.now();
                // Simulate CPU-intensive work (e.g., pattern recognition, data correlation)
                let result = 0;
                for (let i = 0; i < data.iterations; i++) {
                    result += Math.sqrt(i) * Math.sin(i);
                }
                const duration = performance.now() - start;
                return { result, duration };
            }

            self.onmessage = (e) => {
                const { taskId, taskType, payload } = e.data;
                if (taskType === 'COMPLEX_ANALYSIS') {
                    const result = performComplexAnalysis(payload);
                    self.postMessage({ taskId, result });
                }
            };
        `;
    const blob = new Blob([workerCode], { type: 'application/javascript' });
    __classPrivateFieldSet(this, _ConsciousnessPerformanceOptimizer_worker, new Worker(URL.createObjectURL(blob)), "f");
    __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_worker, "f").onmessage = (e) => {
        const { taskId, result } = e.data;
        const task = __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_workerTaskQueue, "f").get(taskId);
        if (task) {
            task.resolve(result);
            __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_workerTaskQueue, "f").delete(taskId);
        }
    };
    __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_worker, "f").onerror = (error) => {
        console.error("Consciousness Worker Error:", error);
        // Reject all pending promises for this worker
        for (const [taskId, task] of __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_workerTaskQueue, "f").entries()) {
            task.reject(error);
            __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_workerTaskQueue, "f").delete(taskId);
        }
    };
}, _ConsciousnessPerformanceOptimizer_scheduleProcessing = function _ConsciousnessPerformanceOptimizer_scheduleProcessing() {
    if (__classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_isProcessing, "f") || !__classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_isRunning, "f"))
        return;
    __classPrivateFieldSet(this, _ConsciousnessPerformanceOptimizer_isProcessing, true, "f");
    if ('requestIdleCallback' in window) {
        requestIdleCallback(__classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_instances, "m", _ConsciousnessPerformanceOptimizer_processQueue).bind(this), { timeout: 100 });
    }
    else {
        setTimeout(__classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_instances, "m", _ConsciousnessPerformanceOptimizer_processQueue).bind(this), 16); // Fallback to ~60fps timing
    }
}, _ConsciousnessPerformanceOptimizer_processQueue = 
/**
 * The main processing loop. It processes events from the queue until the
 * deadline provided by `requestIdleCallback` is reached or the queue is empty.
 * @param {IdleDeadline} [deadline] - The deadline object from `requestIdleCallback`.
 */
async function _ConsciousnessPerformanceOptimizer_processQueue(deadline) {
    __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_instances, "m", _ConsciousnessPerformanceOptimizer_recordQueueLength).call(this);
    while (__classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_eventQueue, "f").length > 0) {
        // For environments without requestIdleCallback or if time is up
        if (deadline && deadline.timeRemaining() <= 1 && deadline.didTimeout === false) {
            break; // Stop processing to yield to the main thread
        }
        const event = __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_eventQueue, "f").shift(); // Get the highest priority event
        const startTime = performance.now();
        // --- Simulate Cognitive Functions ---
        await __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_instances, "m", _ConsciousnessPerformanceOptimizer_handleEvent).call(this, event);
        const latency = performance.now() - startTime;
        __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_instances, "m", _ConsciousnessPerformanceOptimizer_recordLatency).call(this, latency);
        __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_instances, "m", _ConsciousnessPerformanceOptimizer_releaseEventObject).call(this, event); // Return object to the pool
        __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_metrics, "f").eventsProcessed++;
    }
    __classPrivateFieldSet(this, _ConsciousnessPerformanceOptimizer_isProcessing, false, "f");
    // If there are still events, schedule the next processing cycle
    if (__classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_eventQueue, "f").length > 0) {
        __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_instances, "m", _ConsciousnessPerformanceOptimizer_scheduleProcessing).call(this);
    }
}, _ConsciousnessPerformanceOptimizer_handleEvent = 
/**
 * Routes an event to the appropriate handler based on its type.
 * This simulates the core decision-making part of the consciousness.
 * @param {object} event - The event object to handle.
 */
async function _ConsciousnessPerformanceOptimizer_handleEvent(event) {
    // Use short-term memory (WeakMap) to check for recently processed similar data
    if (__classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_shortTermMemory, "f").has(event.data)) {
        __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_metrics, "f").cacheHits++;
        return; // Déjà vu: already processed this exact object recently.
    }
    __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_metrics, "f").cacheMisses++;
    switch (event.type) {
        case 'SENSORY_INPUT':
            // Offload heavy analysis to the worker
            await __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_instances, "m", _ConsciousnessPerformanceOptimizer_offloadComputation).call(this, 'COMPLEX_ANALYSIS', { iterations: 5e6, source: event.data })
                .then(result => {
                __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_instances, "m", _ConsciousnessPerformanceOptimizer_integrateMemory).call(this, `Analyzed sensory input. Duration: ${result.duration.toFixed(2)}ms`);
            });
            break;
        case 'INTERNAL_THOUGHT':
            // Use memoization for pure, repeatable computations
            const thoughtHash = __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_instances, "m", _ConsciousnessPerformanceOptimizer_hashObject).call(this, event.data);
            __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_instances, "m", _ConsciousnessPerformanceOptimizer_memoizedCognitiveAnalysis).call(this, thoughtHash, event.data);
            break;
        case 'SYSTEM_MAINTENANCE':
            __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_instances, "m", _ConsciousnessPerformanceOptimizer_pruneLongTermMemory).call(this);
            break;
    }
    // Store a reference in short-term memory to prevent immediate re-processing
    __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_shortTermMemory, "f").set(event.data, { processedAt: performance.now() });
}, _ConsciousnessPerformanceOptimizer_offloadComputation = function _ConsciousnessPerformanceOptimizer_offloadComputation(taskType, payload) {
    return new Promise((resolve, reject) => {
        var _a, _b;
        const taskId = (__classPrivateFieldSet(this, _ConsciousnessPerformanceOptimizer_nextTaskId, (_b = __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_nextTaskId, "f"), _a = _b++, _b), "f"), _a);
        __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_workerTaskQueue, "f").set(taskId, { resolve, reject });
        __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_worker, "f").postMessage({ taskId, taskType, payload });
        __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_metrics, "f").workerTasks++;
    });
}, _ConsciousnessPerformanceOptimizer_memoizedCognitiveAnalysis = function _ConsciousnessPerformanceOptimizer_memoizedCognitiveAnalysis(key, data) {
    if (__classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_memoizationCache, "f").has(key)) {
        __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_metrics, "f").cacheHits++;
        return __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_memoizationCache, "f").get(key);
    }
    __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_metrics, "f").cacheMisses++;
    // Simulate an expensive, synchronous computation
    let result = 0;
    for (let i = 0; i < 1e5; i++) {
        result += Math.tan(i);
    }
    const analysisResult = { computed: result, source: data };
    __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_memoizationCache, "f").set(key, analysisResult);
    // Prune the cache if it gets too large
    if (__classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_memoizationCache, "f").size > 500) {
        const oldestKey = __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_memoizationCache, "f").keys().next().value;
        __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_memoizationCache, "f").delete(oldestKey);
    }
    return analysisResult;
}, _ConsciousnessPerformanceOptimizer_integrateMemory = function _ConsciousnessPerformanceOptimizer_integrateMemory(memory) {
    const timestamp = Date.now();
    __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_longTermMemory, "f").set(timestamp, memory);
    if (__classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_longTermMemory, "f").size > __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_maxLtmSize, "f")) {
        __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_instances, "m", _ConsciousnessPerformanceOptimizer_pruneLongTermMemory).call(this);
    }
}, _ConsciousnessPerformanceOptimizer_pruneLongTermMemory = function _ConsciousnessPerformanceOptimizer_pruneLongTermMemory() {
    // Remove 10% of the oldest memories when pruning
    const toRemove = Math.floor(__classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_maxLtmSize, "f") * 0.1);
    const keys = Array.from(__classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_longTermMemory, "f").keys()).sort((a, b) => a - b);
    for (let i = 0; i < toRemove && i < keys.length; i++) {
        __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_longTermMemory, "f").delete(keys[i]);
    }
}, _ConsciousnessPerformanceOptimizer_initializeObjectPool = function _ConsciousnessPerformanceOptimizer_initializeObjectPool(size) {
    for (let i = 0; i < size; i++) {
        __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_eventObjectPool, "f").push({});
    }
}, _ConsciousnessPerformanceOptimizer_acquireEventObject = function _ConsciousnessPerformanceOptimizer_acquireEventObject() {
    if (__classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_eventObjectPool, "f").length > 0) {
        return __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_eventObjectPool, "f").pop();
    }
    // Pool is empty, create a new object (less ideal)
    return {};
}, _ConsciousnessPerformanceOptimizer_releaseEventObject = function _ConsciousnessPerformanceOptimizer_releaseEventObject(obj) {
    // Reset object properties before returning to the pool
    obj.type = null;
    obj.data = null;
    obj.priority = null;
    obj.timestamp = null;
    __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_eventObjectPool, "f").push(obj);
}, _ConsciousnessPerformanceOptimizer_recordLatency = function _ConsciousnessPerformanceOptimizer_recordLatency(latency) {
    __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_latencySamples, "f").push(latency);
    if (__classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_latencySamples, "f").length > __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_maxSamples, "f")) {
        __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_latencySamples, "f").shift();
    }
    if (latency > __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_metrics, "f").maxProcessingLatencyMs) {
        __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_metrics, "f").maxProcessingLatencyMs = latency;
    }
}, _ConsciousnessPerformanceOptimizer_recordQueueLength = function _ConsciousnessPerformanceOptimizer_recordQueueLength() {
    __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_queueLengthSamples, "f").push(__classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_eventQueue, "f").length);
    if (__classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_queueLengthSamples, "f").length > __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_maxSamples, "f")) {
        __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_queueLengthSamples, "f").shift();
    }
}, _ConsciousnessPerformanceOptimizer_calculateAverage = function _ConsciousnessPerformanceOptimizer_calculateAverage(samples) {
    if (samples.length === 0)
        return 0;
    const sum = samples.reduce((a, b) => a + b, 0);
    return sum / samples.length;
}, _ConsciousnessPerformanceOptimizer_hashObject = function _ConsciousnessPerformanceOptimizer_hashObject(obj) {
    // A simple, non-cryptographic hash for memoization keys.
    // For production, a more robust hashing library might be used.
    const str = JSON.stringify(obj);
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
        const char = str.charCodeAt(i);
        hash = (hash << 5) - hash + char;
        hash |= 0; // Convert to 32bit integer
    }
    return String(hash);
};
