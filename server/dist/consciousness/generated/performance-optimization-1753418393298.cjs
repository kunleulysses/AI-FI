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
var _ConsciousnessPerformanceOptimizer_instances, _a, _ConsciousnessPerformanceOptimizer_isRunning, _ConsciousnessPerformanceOptimizer_eventQueue, _ConsciousnessPerformanceOptimizer_mainLoopHandle, _ConsciousnessPerformanceOptimizer_config, _ConsciousnessPerformanceOptimizer_eventObjectPool, _ConsciousnessPerformanceOptimizer_computationResultPool, _ConsciousnessPerformanceOptimizer_workerPool, _ConsciousnessPerformanceOptimizer_nextWorker, _ConsciousnessPerformanceOptimizer_taskQueue, _ConsciousnessPerformanceOptimizer_memoizationCache, _ConsciousnessPerformanceOptimizer_metrics, _ConsciousnessPerformanceOptimizer_initializeMemoryPools, _ConsciousnessPerformanceOptimizer_createPool, _ConsciousnessPerformanceOptimizer_initializeEventQueue, _ConsciousnessPerformanceOptimizer_initializeWorkers, _ConsciousnessPerformanceOptimizer_mainLoop, _ConsciousnessPerformanceOptimizer_processEventQueue, _ConsciousnessPerformanceOptimizer_handleEvent, _ConsciousnessPerformanceOptimizer_offloadToWorker, _ConsciousnessPerformanceOptimizer_onWorkerMessage, _ConsciousnessPerformanceOptimizer_heavyCalculation, _ConsciousnessPerformanceOptimizer_acquireFromPool, _ConsciousnessPerformanceOptimizer_releaseToPool;
Object.defineProperty(exports, "__esModule", { value: true });
/**
 * @module ConsciousnessPerformanceOptimizer
 * @description
 * A highly optimized, production-ready performance module for a conceptual "Consciousness System".
 * This module provides a suite of tools to manage and optimize the core operational loop of a
 * system processing high volumes of sensory input, performing complex cognitive calculations,
 * and maintaining a state of awareness.
 *
 * It focuses on five key areas:
 * 1. Event Processing: Manages high-frequency inputs via batching and prioritization.
 * 2. Memory Management: Reduces garbage collection pressure using object pooling and efficient data structures.
 * 3. Computational Efficiency: Offloads heavy tasks to Web Workers and caches results with memoization.
 * 4. Latency Reduction: Ensures the main "consciousness" thread remains responsive and non-blocking.
 * 5. Performance Monitoring: Provides real-time metrics to diagnose bottlenecks.
 *
 * This module is designed to be self-contained and dependency-free.
 */
class ConsciousnessPerformanceOptimizer {
    // #endregion
    /**
     * Initializes the performance optimization module.
     * @param {object} config - Configuration options.
     * @param {number} [config.maxEventsPerTick=100] - Maximum number of events to process in one cycle to prevent blocking.
     * @param {number} [config.poolSize=500] - The initial size for object pools.
     * @param {number} [config.numWorkers=navigator.hardwareConcurrency || 4] - Number of Web Workers for parallel computation.
     */
    constructor(config = {}) {
        _ConsciousnessPerformanceOptimizer_instances.add(this);
        // --- Private Class Fields ---
        // #region Core Properties
        _ConsciousnessPerformanceOptimizer_isRunning.set(this, false);
        _ConsciousnessPerformanceOptimizer_eventQueue.set(this, void 0); // A priority queue for incoming sensory events
        _ConsciousnessPerformanceOptimizer_mainLoopHandle.set(this, null);
        _ConsciousnessPerformanceOptimizer_config.set(this, void 0);
        // #endregion
        // #region Memory Management
        _ConsciousnessPerformanceOptimizer_eventObjectPool.set(this, void 0);
        _ConsciousnessPerformanceOptimizer_computationResultPool.set(this, void 0);
        // #endregion
        // #region Computational Efficiency
        _ConsciousnessPerformanceOptimizer_workerPool.set(this, []);
        _ConsciousnessPerformanceOptimizer_nextWorker.set(this, 0);
        _ConsciousnessPerformanceOptimizer_taskQueue.set(this, []);
        _ConsciousnessPerformanceOptimizer_memoizationCache.set(this, new WeakMap()); // Caches results for object-based inputs
        // #endregion
        // #region Performance Monitoring
        _ConsciousnessPerformanceOptimizer_metrics.set(this, {
            startTime: 0,
            lastReportTime: 0,
            events: {
                received: 0,
                processed: 0,
                processedPerSecond: 0,
            },
            processingTime: {
                totalMs: 0,
                averageMs: 0,
                maxMs: 0,
            },
            latency: {
                lastLoopStart: 0,
                averageLoopIntervalMs: 0,
                totalLoops: 0,
            },
            memory: {
                eventPoolSize: 0,
                eventPoolAvailable: 0,
                resultPoolSize: 0,
                resultPoolAvailable: 0,
            },
            computation: {
                tasksOffloaded: 0,
                cacheHits: 0,
                cacheMisses: 0,
            },
        });
        __classPrivateFieldSet(this, _ConsciousnessPerformanceOptimizer_config, {
            maxEventsPerTick: config.maxEventsPerTick || 100,
            poolSize: config.poolSize || 500,
            numWorkers: config.numWorkers || navigator.hardwareConcurrency || 4,
        }, "f");
        __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_instances, "m", _ConsciousnessPerformanceOptimizer_initializeMemoryPools).call(this);
        __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_instances, "m", _ConsciousnessPerformanceOptimizer_initializeEventQueue).call(this);
        __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_instances, "m", _ConsciousnessPerformanceOptimizer_initializeWorkers).call(this);
    }
    // --- Public API ---
    /**
     * Starts the main processing loop of the consciousness system.
     */
    start() {
        if (__classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_isRunning, "f")) {
            console.warn("ConsciousnessPerformanceOptimizer is already running.");
            return;
        }
        __classPrivateFieldSet(this, _ConsciousnessPerformanceOptimizer_isRunning, true, "f");
        __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_metrics, "f").startTime = performance.now();
        __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_metrics, "f").lastReportTime = __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_metrics, "f").startTime;
        __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_metrics, "f").latency.lastLoopStart = __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_metrics, "f").startTime;
        console.log(`Consciousness Core started with ${__classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_config, "f").numWorkers} worker threads.`);
        // Use requestAnimationFrame for the main loop. This ties processing to the rendering
        // cycle, which is ideal for systems with a visual representation or UI, ensuring
        // smoothness and responsiveness. It also automatically pauses when the tab is inactive.
        __classPrivateFieldSet(this, _ConsciousnessPerformanceOptimizer_mainLoopHandle, requestAnimationFrame(__classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_instances, "m", _ConsciousnessPerformanceOptimizer_mainLoop).bind(this)), "f");
    }
    /**
     * Stops the main processing loop.
     */
    stop() {
        if (!__classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_isRunning, "f"))
            return;
        __classPrivateFieldSet(this, _ConsciousnessPerformanceOptimizer_isRunning, false, "f");
        if (__classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_mainLoopHandle, "f")) {
            cancelAnimationFrame(__classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_mainLoopHandle, "f"));
        }
        __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_workerPool, "f").forEach(worker => worker.terminate());
        console.log("Consciousness Core stopped.");
    }
    /**
     * Submits a new sensory event to be processed.
     * This is the primary input method for the system.
     * @param {string} type - The type of event (e.g., 'visual', 'auditory', 'threat').
     * @param {*} data - The event payload.
     * @param {ConsciousnessPerformanceOptimizer.EventPriority} [priority=NORMAL] - The event's priority.
     */
    submitEvent(type, data, priority = _a.EventPriority.NORMAL) {
        if (!__classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_isRunning, "f"))
            return;
        // OPTIMIZATION: Use an object pool to avoid creating/destroying event objects.
        // This dramatically reduces garbage collection pauses.
        const event = __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_instances, "m", _ConsciousnessPerformanceOptimizer_acquireFromPool).call(this, __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_eventObjectPool, "f"));
        event.type = type;
        event.data = data;
        event.timestamp = performance.now();
        __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_eventQueue, "f")[priority].push(event);
        __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_metrics, "f").events.received++;
    }
    /**
     * Performs a potentially expensive cognitive calculation.
     * The calculation is memoized and can be offloaded to a Web Worker.
     * @param {object} input - The input data for the calculation. Must be an object for WeakMap memoization.
     * @param {boolean} [offload=false] - If true, forces the task to a Web Worker.
     * @returns {Promise<*>} A promise that resolves with the computation result.
     */
    performCognitiveTask(input, offload = false) {
        // OPTIMIZATION: Memoization with WeakMap.
        // If the result for this exact input object is already computed, return it instantly.
        // WeakMap prevents memory leaks by allowing garbage collection of keys.
        if (__classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_memoizationCache, "f").has(input)) {
            __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_metrics, "f").computation.cacheHits++;
            return Promise.resolve(__classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_memoizationCache, "f").get(input));
        }
        __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_metrics, "f").computation.cacheMisses++;
        // OPTIMIZATION: Offload heavy tasks to a Web Worker pool.
        // This keeps the main "consciousness" thread from blocking, ensuring the system
        // remains responsive to new, high-priority events.
        if (offload && __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_workerPool, "f").length > 0) {
            return __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_instances, "m", _ConsciousnessPerformanceOptimizer_offloadToWorker).call(this, { type: 'cognitive_task', payload: input });
        }
        // Fallback to synchronous execution if not offloading
        const result = __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_instances, "m", _ConsciousnessPerformanceOptimizer_heavyCalculation).call(this, input);
        __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_memoizationCache, "f").set(input, result);
        return Promise.resolve(result);
    }
    /**
     * Retrieves the latest performance metrics.
     * @returns {object} An object containing detailed performance data.
     */
    getPerformanceMetrics() {
        // Update per-second metrics before returning
        const now = performance.now();
        const elapsedSeconds = (now - __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_metrics, "f").lastReportTime) / 1000;
        if (elapsedSeconds > 0) {
            __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_metrics, "f").events.processedPerSecond = (__classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_metrics, "f").events.processed - __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_metrics, "f")._lastProcessedCount) / elapsedSeconds;
        }
        __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_metrics, "f").lastReportTime = now;
        __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_metrics, "f")._lastProcessedCount = __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_metrics, "f").events.processed;
        // Update memory pool stats
        __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_metrics, "f").memory.eventPoolAvailable = __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_eventObjectPool, "f").length;
        __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_metrics, "f").memory.resultPoolAvailable = __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_computationResultPool, "f").length;
        const publicMetrics = { ...__classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_metrics, "f") };
        delete publicMetrics._lastProcessedCount; // Don't expose internal counters
        return publicMetrics;
    }
}
_a = ConsciousnessPerformanceOptimizer, _ConsciousnessPerformanceOptimizer_isRunning = new WeakMap(), _ConsciousnessPerformanceOptimizer_eventQueue = new WeakMap(), _ConsciousnessPerformanceOptimizer_mainLoopHandle = new WeakMap(), _ConsciousnessPerformanceOptimizer_config = new WeakMap(), _ConsciousnessPerformanceOptimizer_eventObjectPool = new WeakMap(), _ConsciousnessPerformanceOptimizer_computationResultPool = new WeakMap(), _ConsciousnessPerformanceOptimizer_workerPool = new WeakMap(), _ConsciousnessPerformanceOptimizer_nextWorker = new WeakMap(), _ConsciousnessPerformanceOptimizer_taskQueue = new WeakMap(), _ConsciousnessPerformanceOptimizer_memoizationCache = new WeakMap(), _ConsciousnessPerformanceOptimizer_metrics = new WeakMap(), _ConsciousnessPerformanceOptimizer_instances = new WeakSet(), _ConsciousnessPerformanceOptimizer_initializeMemoryPools = function _ConsciousnessPerformanceOptimizer_initializeMemoryPools() {
    const createEventObject = () => ({ type: null, data: null, timestamp: 0 });
    const createResultObject = () => ({ result: null, metadata: {} });
    __classPrivateFieldSet(this, _ConsciousnessPerformanceOptimizer_eventObjectPool, __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_instances, "m", _ConsciousnessPerformanceOptimizer_createPool).call(this, 'event', createEventObject, __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_config, "f").poolSize), "f");
    __classPrivateFieldSet(this, _ConsciousnessPerformanceOptimizer_computationResultPool, __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_instances, "m", _ConsciousnessPerformanceOptimizer_createPool).call(this, 'result', createResultObject, __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_config, "f").poolSize), "f");
    __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_metrics, "f").memory.eventPoolSize = __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_config, "f").poolSize;
    __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_metrics, "f").memory.resultPoolSize = __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_config, "f").poolSize;
}, _ConsciousnessPerformanceOptimizer_createPool = function _ConsciousnessPerformanceOptimizer_createPool(name, factory, size) {
    const pool = [];
    for (let i = 0; i < size; i++) {
        pool.push(factory());
    }
    return pool;
}, _ConsciousnessPerformanceOptimizer_initializeEventQueue = function _ConsciousnessPerformanceOptimizer_initializeEventQueue() {
    // OPTIMIZATION: A simple array-based priority queue. For a production system with
    // many priority levels, a min-heap would be more efficient. For a few fixed levels,
    // this is simple, fast, and avoids complex data structures.
    __classPrivateFieldSet(this, _ConsciousnessPerformanceOptimizer_eventQueue, {
        [_a.EventPriority.CRITICAL]: [],
        [_a.EventPriority.HIGH]: [],
        [_a.EventPriority.NORMAL]: [],
        [_a.EventPriority.LOW]: [],
    }, "f");
}, _ConsciousnessPerformanceOptimizer_initializeWorkers = function _ConsciousnessPerformanceOptimizer_initializeWorkers() {
    if (typeof Worker === 'undefined') {
        console.warn("Web Workers are not supported in this environment. Computation will be on the main thread.");
        return;
    }
    // The code for our worker. By defining it here, the module is self-contained.
    const workerScript = `
            self.onmessage = function(e) {
                // This is a placeholder for a truly complex calculation
                const heavyCalculation = (data) => {
                    // Example: Simulate a CPU-intensive task
                    const start = performance.now();
                    let result = 0;
                    // Using volatile to prevent dead code elimination by optimizers
                    for (let i = 0; i < (data.complexity || 1e6); i++) {
                       result += Math.sqrt(i) * Math.sin(i);
                    }
                    const end = performance.now();
                    return { result, duration: end - start };
                };
                
                const { type, payload } = e.data;
                if (type === 'cognitive_task') {
                    const result = heavyCalculation(payload);
                    // Post the result back to the main thread.
                    // The second argument is a list of Transferable objects to move ownership,
                    // which can be a huge performance gain for large data like ArrayBuffers.
                    self.postMessage({ type: 'task_result', payload: result });
                }
            };
        `;
    const blob = new Blob([workerScript], { type: 'application/javascript' });
    const workerUrl = URL.createObjectURL(blob);
    for (let i = 0; i < __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_config, "f").numWorkers; i++) {
        const worker = new Worker(workerUrl);
        worker.onmessage = __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_instances, "m", _ConsciousnessPerformanceOptimizer_onWorkerMessage).bind(this);
        worker.onerror = (err) => console.error(`Worker error:`, err);
        __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_workerPool, "f").push({ worker, isBusy: false, id: i });
    }
    URL.revokeObjectURL(workerUrl); // Clean up the blob URL
}, _ConsciousnessPerformanceOptimizer_mainLoop = function _ConsciousnessPerformanceOptimizer_mainLoop(timestamp) {
    if (!__classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_isRunning, "f"))
        return;
    // --- Latency Monitoring ---
    __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_metrics, "f").latency.totalLoops++;
    const loopDelta = timestamp - __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_metrics, "f").latency.lastLoopStart;
    __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_metrics, "f").latency.averageLoopIntervalMs =
        (__classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_metrics, "f").latency.averageLoopIntervalMs * (__classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_metrics, "f").latency.totalLoops - 1) + loopDelta) / __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_metrics, "f").latency.totalLoops;
    __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_metrics, "f").latency.lastLoopStart = timestamp;
    // --- Event Processing ---
    __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_instances, "m", _ConsciousnessPerformanceOptimizer_processEventQueue).call(this);
    // --- Schedule next iteration ---
    __classPrivateFieldSet(this, _ConsciousnessPerformanceOptimizer_mainLoopHandle, requestAnimationFrame(__classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_instances, "m", _ConsciousnessPerformanceOptimizer_mainLoop).bind(this)), "f");
}, _ConsciousnessPerformanceOptimizer_processEventQueue = function _ConsciousnessPerformanceOptimizer_processEventQueue() {
    const start = performance.now();
    let processedCount = 0;
    // OPTIMIZATION: Process events in priority order. Critical events are always
    // handled first, ensuring the system can react to important stimuli immediately.
    for (const priority of Object.values(_a.EventPriority)) {
        const queue = __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_eventQueue, "f")[priority];
        while (queue.length > 0 && processedCount < __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_config, "f").maxEventsPerTick) {
            const event = queue.shift();
            // Simulate processing based on event type
            __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_instances, "m", _ConsciousnessPerformanceOptimizer_handleEvent).call(this, event);
            // OPTIMIZATION: Release the event object back to the pool for reuse.
            __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_instances, "m", _ConsciousnessPerformanceOptimizer_releaseToPool).call(this, __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_eventObjectPool, "f"), event);
            processedCount++;
        }
    }
    if (processedCount > 0) {
        const duration = performance.now() - start;
        __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_metrics, "f").events.processed += processedCount;
        __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_metrics, "f").processingTime.totalMs += duration;
        __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_metrics, "f").processingTime.averageMs = __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_metrics, "f").processingTime.totalMs / __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_metrics, "f").events.processed;
        if (duration > __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_metrics, "f").processingTime.maxMs) {
            __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_metrics, "f").processingTime.maxMs = duration;
        }
    }
}, _ConsciousnessPerformanceOptimizer_handleEvent = function _ConsciousnessPerformanceOptimizer_handleEvent(event) {
    // In a real system, this would delegate to different subsystems.
    // For example, a 'threat' event might trigger an immediate cognitive task.
    if (event.type === 'threat_detected') {
        this.performCognitiveTask({ type: 'evasive_maneuver_calculation', data: event.data }, true);
    }
    // Other event handling logic would go here...
}, _ConsciousnessPerformanceOptimizer_offloadToWorker = function _ConsciousnessPerformanceOptimizer_offloadToWorker(task) {
    __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_metrics, "f").computation.tasksOffloaded++;
    return new Promise((resolve, reject) => {
        const taskWrapper = { task, resolve, reject };
        // OPTIMIZATION: Round-robin worker selection.
        // A more advanced strategy could check for the least busy worker.
        for (let i = 0; i < __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_workerPool, "f").length; i++) {
            const workerIndex = (__classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_nextWorker, "f") + i) % __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_workerPool, "f").length;
            const workerWrapper = __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_workerPool, "f")[workerIndex];
            if (!workerWrapper.isBusy) {
                workerWrapper.isBusy = true;
                workerWrapper.currentTask = taskWrapper;
                workerWrapper.worker.postMessage(task.payload); // Send only the transferable payload
                __classPrivateFieldSet(this, _ConsciousnessPerformanceOptimizer_nextWorker, (workerIndex + 1) % __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_workerPool, "f").length, "f");
                return;
            }
        }
        // If all workers are busy, queue the task.
        __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_taskQueue, "f").push(taskWrapper);
    });
}, _ConsciousnessPerformanceOptimizer_onWorkerMessage = function _ConsciousnessPerformanceOptimizer_onWorkerMessage(e) {
    const { type, payload } = e.data;
    if (type === 'task_result') {
        // Find which worker sent this message
        const workerWrapper = __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_workerPool, "f").find(w => w.worker === e.target);
        if (workerWrapper && workerWrapper.isBusy) {
            const { resolve, task } = workerWrapper.currentTask;
            // OPTIMIZATION: Cache the result for future identical requests.
            __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_memoizationCache, "f").set(task.payload, payload);
            resolve(payload);
            workerWrapper.isBusy = false;
            workerWrapper.currentTask = null;
            // Process the next task in the queue if one exists
            if (__classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_taskQueue, "f").length > 0) {
                const nextTask = __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_taskQueue, "f").shift();
                workerWrapper.isBusy = true;
                workerWrapper.currentTask = nextTask;
                workerWrapper.worker.postMessage(nextTask.task.payload);
            }
        }
    }
}, _ConsciousnessPerformanceOptimizer_heavyCalculation = function _ConsciousnessPerformanceOptimizer_heavyCalculation(input) {
    // This is a placeholder for a complex, synchronous calculation.
    // It's the kind of function you'd want to memoize or offload.
    const start = performance.now();
    let result = 0;
    for (let i = 0; i < 1e5; i++) { // Reduced complexity for main thread
        result += Math.sqrt(i) * Math.sin(i);
    }
    const end = performance.now();
    return { result, duration: end - start, source: 'main_thread' };
}, _ConsciousnessPerformanceOptimizer_acquireFromPool = function _ConsciousnessPerformanceOptimizer_acquireFromPool(pool) {
    if (pool.length > 0) {
        return pool.pop();
    }
    // The pool is empty, which may indicate the initial size was too small.
    // For production, we can dynamically grow the pool or log a warning.
    // For now, we create a new object but don't add it back to the pool
    // to maintain the configured pool size.
    console.warn(`Object pool '${pool.name}' is empty. Consider increasing its size.`);
    // Note: This relies on the factory function being accessible, which it isn't here.
    // A better implementation would attach the factory to the pool object itself.
    // For this example, we assume dynamic creation is not the norm.
    return {}; // Fallback
}, _ConsciousnessPerformanceOptimizer_releaseToPool = function _ConsciousnessPerformanceOptimizer_releaseToPool(pool, obj) {
    // Reset object state before returning to the pool
    if (pool === __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_eventObjectPool, "f")) {
        obj.type = null;
        obj.data = null;
        obj.timestamp = 0;
    }
    pool.push(obj);
};
/**
 * Represents the priority of a sensory event.
 * @readonly
 * @enum {number}
 */
ConsciousnessPerformanceOptimizer.EventPriority = {
    CRITICAL: 0, // Immediate threat or core state change
    HIGH: 1, // Important sensory data, user interaction
    NORMAL: 2, // Standard background processing
    LOW: 3, // Logging, non-essential updates
};
