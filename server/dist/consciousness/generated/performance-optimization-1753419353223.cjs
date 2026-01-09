"use strict";
var __classPrivateFieldGet = (this && this.__classPrivateFieldGet) || function (receiver, state, kind, f) {
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
    return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
};
var _ConsciousnessPerformanceOptimizer_instances, _ConsciousnessPerformanceOptimizer_scheduleCognitiveCycle, _ConsciousnessPerformanceOptimizer_cognitiveCycle, _ConsciousnessPerformanceOptimizer_consolidateMemories, _ConsciousnessPerformanceOptimizer_memoize, _ConsciousnessPerformanceOptimizer_createSimulatedWorker, _ConsciousnessPerformanceOptimizer_updateMetrics;
Object.defineProperty(exports, "__esModule", { value: true });
/**
 * @module ConsciousnessPerformanceOptimizer
 * @description A highly optimized module for managing the performance of a hypothetical
 *              JavaScript-based consciousness system. It focuses on event processing,
 *              memory management, computational efficiency, and latency reduction.
 */
class ConsciousnessPerformanceOptimizer {
    /**
     * @typedef {object} ConsciousnessCore
     * @property {function(object): Promise<any>} onProcessEvent - The core logic to process a single sensory event.
     * @property {function(Array<object>): Promise<any>} onConsolidateMemory - The logic for long-term memory consolidation.
     * @property {function(...any): any} onPerformComputation - A pure, potentially heavy computational function.
     */
    /**
     * Initializes the performance optimization module.
     * @param {ConsciousnessCore} core - The core consciousness logic callbacks.
     * @param {object} [config={}] - Configuration options.
     * @param {number} [config.maxEventQueueSize=10000] - Max sensory events to queue before dropping.
     * @param {number} [config.eventBatchSize=100] - Number of events to process per cycle.
     * @param {number} [config.shortTermMemoryCapacity=5000] - Max items in the short-term memory cache.
     * @param {number} [config.memoryConsolidationInterval=30000] - How often to run memory consolidation (in ms).
     */
    constructor(core, config = {}) {
        _ConsciousnessPerformanceOptimizer_instances.add(this);
        // --- Configuration ---
        this.config = {
            maxEventQueueSize: 10000,
            eventBatchSize: 100,
            shortTermMemoryCapacity: 5000,
            memoryConsolidationInterval: 30000,
            ...config
        };
        if (!core || typeof core.onProcessEvent !== 'function' || typeof core.onConsolidateMemory !== 'function' || typeof core.onPerformComputation !== 'function') {
            throw new Error("ConsciousnessPerformanceOptimizer: A valid 'core' object with required functions must be provided.");
        }
        this.core = core;
        // --- 1. Event Processing Optimization ---
        // Priority queue for sensory inputs. Lower number = higher priority.
        // Structure: [{ priority: 1, timestamp: 12345, data: {...} }]
        this.sensoryEventQueue = [];
        this.isProcessing = false; // Prevents re-entrant processing loops.
        this.cognitiveCycleHandle = null;
        // --- 2. Memory Management Improvement ---
        // LRU (Least Recently Used) cache for short-term memories.
        // A Map is used as it maintains insertion order and provides O(1) for get/set/delete.
        this.shortTermMemoryCache = new Map();
        this.memoryConsolidationTimer = null;
        // --- 3. Computational Efficiency Enhancement ---
        // Memoization for expensive, pure computations.
        this.memoizedComputation = __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_instances, "m", _ConsciousnessPerformanceOptimizer_memoize).call(this, this.core.onPerformComputation);
        // Simulated Web Worker for offloading heavy, non-blocking tasks.
        // In a real browser environment, this would use `new Worker('path/to/worker.cjs')`.
        // Here, we simulate the async, non-blocking pattern with `setTimeout`.
        this.computationalOffloader = __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_instances, "m", _ConsciousnessPerformanceOptimizer_createSimulatedWorker).call(this);
        // --- 5. Performance Monitoring ---
        this.metrics = {
            startTime: performance.now(),
            eventsReceived: 0,
            eventsProcessed: 0,
            eventsDropped: 0,
            cyclesCompleted: 0,
            lastCycleDurationMs: 0,
            avgLatencyMs: 0,
            totalLatency: 0,
            cacheHits: 0,
            cacheMisses: 0,
            memoriesConsolidated: 0,
            offloadedTasks: 0,
        };
        this.metricsUpdateInterval = setInterval(() => __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_instances, "m", _ConsciousnessPerformanceOptimizer_updateMetrics).call(this), 1000);
    }
    /**
     * Starts the cognitive cycle and background processes.
     */
    start() {
        if (this.cognitiveCycleHandle)
            return; // Already running
        console.log("Consciousness Optimizer: Activating cognitive cycles.");
        __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_instances, "m", _ConsciousnessPerformanceOptimizer_scheduleCognitiveCycle).call(this);
        this.memoryConsolidationTimer = setInterval(() => __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_instances, "m", _ConsciousnessPerformanceOptimizer_consolidateMemories).call(this), this.config.memoryConsolidationInterval);
    }
    /**
     * Stops all processing loops and timers.
     */
    stop() {
        console.log("Consciousness Optimizer: Deactivating cognitive cycles.");
        if (this.cognitiveCycleHandle) {
            cancelAnimationFrame(this.cognitiveCycleHandle);
            this.cognitiveCycleHandle = null;
        }
        if (this.memoryConsolidationTimer) {
            clearInterval(this.memoryConsolidationTimer);
            this.memoryConsolidationTimer = null;
        }
        if (this.metricsUpdateInterval) {
            clearInterval(this.metricsUpdateInterval);
            this.metricsUpdateInterval = null;
        }
    }
    /**
     * Public interface to submit a new sensory input (event) to the system.
     * @param {object} data - The payload of the event.
     * @param {number} [priority=10] - The priority of the event (lower is more important).
     */
    processSensoryInput(data, priority = 10) {
        this.metrics.eventsReceived++;
        if (this.sensoryEventQueue.length >= this.config.maxEventQueueSize) {
            this.metrics.eventsDropped++;
            console.warn("Consciousness Optimizer: Event queue full. Dropping oldest event.");
            // Drop the lowest priority (highest number) event
            this.sensoryEventQueue.pop();
        }
        const event = {
            priority,
            timestamp: performance.now(),
            data,
        };
        // Insert into sorted queue. For high-frequency, a heap is better, but this is clear and effective.
        const insertIndex = this.sensoryEventQueue.findIndex(e => e.priority > priority);
        if (insertIndex === -1) {
            this.sensoryEventQueue.push(event);
        }
        else {
            this.sensoryEventQueue.splice(insertIndex, 0, event);
        }
        // Wake up the cognitive cycle if it's idle.
        if (!this.isProcessing && !this.cognitiveCycleHandle) {
            __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_instances, "m", _ConsciousnessPerformanceOptimizer_scheduleCognitiveCycle).call(this);
        }
    }
    /**
     * Retrieves a value from the short-term memory, updating its position in the LRU cache.
     * @param {any} key - The key for the memory to retrieve.
     * @returns {any | undefined} The cached value or undefined if not found.
     */
    getMemory(key) {
        if (this.shortTermMemoryCache.has(key)) {
            this.metrics.cacheHits++;
            const value = this.shortTermMemoryCache.get(key);
            // Move to end of map to mark as recently used
            this.shortTermMemoryCache.delete(key);
            this.shortTermMemoryCache.set(key, value);
            return value;
        }
        this.metrics.cacheMisses++;
        return undefined;
    }
    /**
     * Stores a value in the short-term memory cache.
     * @param {any} key - The key for the memory.
     * @param {any} value - The value to store.
     */
    setMemory(key, value) {
        // Evict least recently used if cache is full
        if (this.shortTermMemoryCache.size >= this.config.shortTermMemoryCapacity) {
            const oldestKey = this.shortTermMemoryCache.keys().next().value;
            this.shortTermMemoryCache.delete(oldestKey);
        }
        this.shortTermMemoryCache.set(key, value);
    }
    /**
     * Returns the current performance metrics.
     * @returns {object} A snapshot of the performance metrics.
     */
    getMetrics() {
        return {
            ...this.metrics,
            uptimeSeconds: (performance.now() - this.metrics.startTime) / 1000,
            currentQueueSize: this.sensoryEventQueue.length,
            shortTermMemoryUsage: this.shortTermMemoryCache.size / this.config.shortTermMemoryCapacity,
        };
    }
}
_ConsciousnessPerformanceOptimizer_instances = new WeakSet(), _ConsciousnessPerformanceOptimizer_scheduleCognitiveCycle = function _ConsciousnessPerformanceOptimizer_scheduleCognitiveCycle() {
    this.cognitiveCycleHandle = requestAnimationFrame(__classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_instances, "m", _ConsciousnessPerformanceOptimizer_cognitiveCycle).bind(this));
}, _ConsciousnessPerformanceOptimizer_cognitiveCycle = 
/**
 * The main processing loop of the consciousness system.
 * @private
 */
async function _ConsciousnessPerformanceOptimizer_cognitiveCycle() {
    if (this.isProcessing)
        return;
    this.isProcessing = true;
    const cycleStartTime = performance.now();
    // 1. Process a batch of high-priority events
    const eventsToProcess = this.sensoryEventQueue.splice(0, this.config.eventBatchSize);
    if (eventsToProcess.length > 0) {
        try {
            for (const event of eventsToProcess) {
                await this.core.onProcessEvent(event.data);
                const latency = performance.now() - event.timestamp;
                this.metrics.totalLatency += latency;
                this.metrics.eventsProcessed++;
            }
        }
        catch (error) {
            console.error("Consciousness Optimizer: Error during event processing.", error);
        }
    }
    // 4. Reduce Latency: Perform a core computation (can be offloaded or memoized)
    // Example of using the memoized function:
    // this.memoizedComputation('some_state', 'some_input');
    // Example of offloading a heavier, non-critical task:
    if (this.metrics.cyclesCompleted % 10 === 0) { // Don't do this every cycle
        this.metrics.offloadedTasks++;
        this.computationalOffloader.execute({ task: 'background_analysis', data: '...' })
            .then(result => { });
    }
    const cycleEndTime = performance.now();
    this.metrics.lastCycleDurationMs = cycleEndTime - cycleStartTime;
    this.metrics.cyclesCompleted++;
    this.isProcessing = false;
    // Schedule the next cycle if there's more work to do.
    if (this.sensoryEventQueue.length > 0) {
        __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_instances, "m", _ConsciousnessPerformanceOptimizer_scheduleCognitiveCycle).call(this);
    }
    else {
        this.cognitiveCycleHandle = null; // Go idle
    }
}, _ConsciousnessPerformanceOptimizer_consolidateMemories = 
/**
 * Simulates memory consolidation, moving items from short-term cache to a
 * hypothetical long-term storage via the core callback.
 * @private
 */
async function _ConsciousnessPerformanceOptimizer_consolidateMemories() {
    if (this.shortTermMemoryCache.size === 0)
        return;
    console.log("Consciousness Optimizer: Starting memory consolidation...");
    const memoriesToConsolidate = Array.from(this.shortTermMemoryCache.entries());
    // In a real system, you might have more complex logic to decide what to consolidate.
    // Here, we consolidate everything for simplicity.
    try {
        await this.core.onConsolidateMemory(memoriesToConsolidate);
        this.metrics.memoriesConsolidated += memoriesToConsolidate.length;
        // Clear the short-term cache after successful consolidation.
        this.shortTermMemoryCache.clear();
        console.log("Consciousness Optimizer: Memory consolidation complete.");
    }
    catch (error) {
        console.error("Consciousness Optimizer: Failed to consolidate memories.", error);
    }
}, _ConsciousnessPerformanceOptimizer_memoize = function _ConsciousnessPerformanceOptimizer_memoize(fn) {
    const cache = new Map();
    return (...args) => {
        const key = JSON.stringify(args); // Simple key generation
        if (cache.has(key)) {
            return cache.get(key);
        }
        const result = fn.apply(this, args);
        cache.set(key, result);
        return result;
    };
}, _ConsciousnessPerformanceOptimizer_createSimulatedWorker = function _ConsciousnessPerformanceOptimizer_createSimulatedWorker() {
    return {
        execute: (task) => {
            return new Promise((resolve) => {
                // setTimeout(..., 0) pushes the execution to the back of the event queue,
                // effectively simulating a non-blocking operation.
                setTimeout(() => {
                    // In a real worker, you'd post a message and get a result.
                    // Here we just resolve to simulate completion.
                    resolve({ status: 'completed', input: task });
                }, 0);
            });
        }
    };
}, _ConsciousnessPerformanceOptimizer_updateMetrics = function _ConsciousnessPerformanceOptimizer_updateMetrics() {
    if (this.metrics.eventsProcessed > 0) {
        this.metrics.avgLatencyMs = this.metrics.totalLatency / this.metrics.eventsProcessed;
    }
};
