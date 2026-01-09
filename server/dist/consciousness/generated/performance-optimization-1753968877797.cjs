"use strict";
/**
 * @file consciousness_performance_optimizer.js
 * @description A highly optimized performance module for a hypothetical Consciousness System.
 * This module provides a suite of tools to manage event processing, memory, and computation,
 * ensuring low latency and high throughput for complex cognitive operations.
 *
 * It is designed to be a plug-in component for a larger consciousness architecture.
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
var _ConsciousnessPerformanceOptimizer_instances, _a, _ConsciousnessPerformanceOptimizer_eventQueue, _ConsciousnessPerformanceOptimizer_isProcessing, _ConsciousnessPerformanceOptimizer_qualiaPacketPool, _ConsciousnessPerformanceOptimizer_metrics, _ConsciousnessPerformanceOptimizer_longTermMemoryCache, _ConsciousnessPerformanceOptimizer_computationCache, _ConsciousnessPerformanceOptimizer_getPacketFromPool, _ConsciousnessPerformanceOptimizer_returnPacketToPool, _ConsciousnessPerformanceOptimizer_processEventQueue;
Object.defineProperty(exports, "__esModule", { value: true });
/**
 * Represents a single unit of sensory input, thought, or internal state change.
 * Using a class allows for structured data and potential for future methods.
 * These objects are pooled to prevent frequent garbage collection.
 * @class
 */
class QualiaPacket {
    constructor() {
        this.reset();
    }
    /**
     * Resets the packet to its default state, ready for reuse.
     * @param {string} type - The type of a packet (e.g., 'SENSORY_INPUT', 'INTERNAL_MONOLOGUE').
     * @param {*} payload - The data associated with the event.
     * @param {number} priority - The processing priority (0 = highest).
     * @param {number} timestamp - The time the event was created.
     */
    reset(type = null, payload = null, priority = 0, timestamp = 0) {
        this.type = type;
        this.payload = payload;
        this.priority = priority;
        this.timestamp = timestamp;
        this.traceId = Math.random().toString(36).substring(2); // For tracking latency.
    }
}
/**
 * The main performance optimization module for the Consciousness System.
 * It employs several strategies including event batching, prioritization, object pooling,
 * memoization, and off-thread computation to ensure the core cognitive loop remains responsive.
 *
 * @class
 */
class ConsciousnessPerformanceOptimizer {
    constructor() {
        _ConsciousnessPerformanceOptimizer_instances.add(this);
        // --- Private Fields ---
        _ConsciousnessPerformanceOptimizer_eventQueue.set(this, void 0); // A simple array-based priority queue.
        _ConsciousnessPerformanceOptimizer_isProcessing.set(this, void 0); // Flag to prevent re-entrant processing loops.
        _ConsciousnessPerformanceOptimizer_qualiaPacketPool.set(this, void 0); // Pool for reusing QualiaPacket objects to reduce GC pressure.
        // --- Performance Monitoring ---
        _ConsciousnessPerformanceOptimizer_metrics.set(this, void 0);
        // --- Caching & Memoization ---
        _ConsciousnessPerformanceOptimizer_longTermMemoryCache.set(this, void 0); // Caches results of expensive memory lookups. Weakly held.
        _ConsciousnessPerformanceOptimizer_computationCache.set(this, void 0); // Memoizes results of pure, deterministic computations.
        // 1. EVENT PROCESSING: A simple priority queue (lower number = higher priority).
        // For extreme scale, a more sophisticated data structure like a binary heap would be used.
        __classPrivateFieldSet(this, _ConsciousnessPerformanceOptimizer_eventQueue, [], "f");
        __classPrivateFieldSet(this, _ConsciousnessPerformanceOptimizer_isProcessing, false, "f");
        // 2. MEMORY MANAGEMENT: Object Pooling for QualiaPackets.
        __classPrivateFieldSet(this, _ConsciousnessPerformanceOptimizer_qualiaPacketPool, Array.from({ length: _a.QUALIA_PACKET_POOL_SIZE }, () => new QualiaPacket()), "f");
        // 3. COMPUTATIONAL EFFICIENCY: Caching mechanisms.
        // WeakMap allows garbage collection of entries if the key object is no longer referenced elsewhere.
        // Ideal for caching data associated with transient objects like sensory data streams.
        __classPrivateFieldSet(this, _ConsciousnessPerformanceOptimizer_longTermMemoryCache, new WeakMap(), "f");
        // A standard Map for memoizing computations based on primitive or string-based keys.
        __classPrivateFieldSet(this, _ConsciousnessPerformanceOptimizer_computationCache, new Map(), "f");
        // 5. PERFORMANCE MONITORING: Initialize metrics trackers.
        __classPrivateFieldSet(this, _ConsciousnessPerformanceOptimizer_metrics, {
            eventsProcessed: 0,
            batchesProcessed: 0,
            maxQueueLength: 0,
            avgProcessingTimeMs: 0,
            poolStatus: {
                used: 0,
                available: __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_qualiaPacketPool, "f").length,
            },
            cacheHits: 0,
            cacheMisses: 0,
            latencyLog: new Map(), // Stores traceId -> startTime
        }, "f");
        console.log("Consciousness Performance Optimizer Initialized.");
    }
    /**
     * Schedules a new cognitive event for processing.
     * This is the primary entry point for the Consciousness System.
     * @param {string} type - The type of the event.
     * @param {*} payload - The data associated with the event.
     * @param {number} [priority=10] - The priority of the event (0=highest, 100=lowest).
     * @param {function} [callback] - The function to execute with the event's data.
     */
    scheduleEvent(type, payload, priority = 10, callback) {
        const now = performance.now();
        const packet = __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_instances, "m", _ConsciousnessPerformanceOptimizer_getPacketFromPool).call(this);
        packet.reset(type, payload, priority, now);
        packet.callback = callback;
        // Log latency start time.
        __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_metrics, "f").latencyLog.set(packet.traceId, now);
        // Insert into the priority queue. A simple sorted insert for demonstration.
        // For high-frequency events, a heap is more efficient than O(n) insertion.
        const insertIndex = __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_eventQueue, "f").findIndex(p => p.priority > packet.priority);
        if (insertIndex === -1) {
            __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_eventQueue, "f").push(packet);
        }
        else {
            __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_eventQueue, "f").splice(insertIndex, 0, packet);
        }
        // Update max queue length metric.
        if (__classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_eventQueue, "f").length > __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_metrics, "f").maxQueueLength) {
            __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_metrics, "f").maxQueueLength = __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_eventQueue, "f").length;
        }
        // Trigger the processing loop if it's not already running.
        if (!__classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_isProcessing, "f")) {
            __classPrivateFieldSet(this, _ConsciousnessPerformanceOptimizer_isProcessing, true, "f");
            // Use setImmediate (or setTimeout(0) in browsers) to defer processing
            // to the next tick, allowing the current call stack to clear.
            // This prevents blocking and keeps the system responsive.
            setImmediate(() => __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_instances, "m", _ConsciousnessPerformanceOptimizer_processEventQueue).call(this));
        }
    }
    /**
     * A higher-order function that adds memoization to a computationally expensive, pure function.
     * @param {function} fn - The function to memoize. It must be pure.
     * @param {string} cacheKey - A unique key to identify the function in the cache.
     * @returns {function} The memoized version of the function.
     */
    memoizeComputation(fn, cacheKey) {
        return (...args) => {
            // Create a simple key from arguments. For objects, a more robust serialization is needed.
            const key = `${cacheKey}:${JSON.stringify(args)}`;
            if (__classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_computationCache, "f").has(key)) {
                __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_metrics, "f").cacheHits++;
                return __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_computationCache, "f").get(key);
            }
            else {
                __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_metrics, "f").cacheMisses++;
                const result = fn(...args);
                __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_computationCache, "f").set(key, result);
                return result;
            }
        };
    }
    /**
     * Retrieves data associated with a complex object, using a WeakMap for caching.
     * Example: retrieving learned associations for a sensory object.
     * @param {object} keyObject - The object to look up (e.g., a complex sensory data object).
     * @param {function} dataFetchFn - The function to call if data is not in the cache.
     * @returns {*} The cached or newly fetched data.
     */
    getCachedMemory(keyObject, dataFetchFn) {
        if (__classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_longTermMemoryCache, "f").has(keyObject)) {
            __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_metrics, "f").cacheHits++;
            return __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_longTermMemoryCache, "f").get(keyObject);
        }
        else {
            __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_metrics, "f").cacheMisses++;
            const data = dataFetchFn(keyObject);
            __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_longTermMemoryCache, "f").set(keyObject, data);
            return data;
        }
    }
    /**
     * Returns a snapshot of the current performance metrics.
     * @returns {object} The performance metrics object.
     */
    getMetrics() {
        // Create a deep copy to prevent external modification.
        const currentMetrics = JSON.parse(JSON.stringify(__classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_metrics, "f")));
        currentMetrics.currentQueueLength = __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_eventQueue, "f").length;
        currentMetrics.avgProcessingTimeMs = parseFloat(__classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_metrics, "f").avgProcessingTimeMs.toFixed(3));
        currentMetrics.pendingLatencyChecks = __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_metrics, "f").latencyLog.size;
        return currentMetrics;
    }
    /**
     * Clears all queues, caches, and resets metrics. Useful for state resets.
     */
    reset() {
        __classPrivateFieldSet(this, _ConsciousnessPerformanceOptimizer_eventQueue, [], "f");
        __classPrivateFieldSet(this, _ConsciousnessPerformanceOptimizer_isProcessing, false, "f");
        __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_computationCache, "f").clear();
        // WeakMap cannot be cleared directly, a new one is created.
        __classPrivateFieldSet(this, _ConsciousnessPerformanceOptimizer_longTermMemoryCache, new WeakMap(), "f");
        // Reset metrics, but keep pool status accurate.
        const poolStatus = __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_metrics, "f").poolStatus;
        __classPrivateFieldSet(this, _ConsciousnessPerformanceOptimizer_metrics, {
            eventsProcessed: 0,
            batchesProcessed: 0,
            maxQueueLength: 0,
            avgProcessingTimeMs: 0,
            poolStatus: poolStatus,
            cacheHits: 0,
            cacheMisses: 0,
            latencyLog: new Map(),
        }, "f");
    }
}
_a = ConsciousnessPerformanceOptimizer, _ConsciousnessPerformanceOptimizer_eventQueue = new WeakMap(), _ConsciousnessPerformanceOptimizer_isProcessing = new WeakMap(), _ConsciousnessPerformanceOptimizer_qualiaPacketPool = new WeakMap(), _ConsciousnessPerformanceOptimizer_metrics = new WeakMap(), _ConsciousnessPerformanceOptimizer_longTermMemoryCache = new WeakMap(), _ConsciousnessPerformanceOptimizer_computationCache = new WeakMap(), _ConsciousnessPerformanceOptimizer_instances = new WeakSet(), _ConsciousnessPerformanceOptimizer_getPacketFromPool = function _ConsciousnessPerformanceOptimizer_getPacketFromPool() {
    if (__classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_qualiaPacketPool, "f").length > 0) {
        __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_metrics, "f").poolStatus.used++;
        __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_metrics, "f").poolStatus.available--;
        return __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_qualiaPacketPool, "f").pop();
    }
    // Pool is empty, create a new object but warn about potential pool-size issues.
    console.warn("QualiaPacket pool depleted. Creating a new un-pooled packet. Consider increasing QUALIA_PACKET_POOL_SIZE.");
    return new QualiaPacket();
}, _ConsciousnessPerformanceOptimizer_returnPacketToPool = function _ConsciousnessPerformanceOptimizer_returnPacketToPool(packet) {
    if (__classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_qualiaPacketPool, "f").length < _a.QUALIA_PACKET_POOL_SIZE) {
        packet.reset(); // Clean the packet before returning it.
        __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_qualiaPacketPool, "f").push(packet);
        __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_metrics, "f").poolStatus.used--;
        __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_metrics, "f").poolStatus.available++;
    }
    // If the pool is full, we let the packet be garbage collected.
}, _ConsciousnessPerformanceOptimizer_processEventQueue = function _ConsciousnessPerformanceOptimizer_processEventQueue() {
    const batchStartTime = performance.now();
    // Process a limited number of events to prevent blocking the event loop for too long.
    const eventsToProcess = __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_eventQueue, "f").splice(0, _a.MAX_EVENTS_PER_TICK);
    if (eventsToProcess.length === 0) {
        __classPrivateFieldSet(this, _ConsciousnessPerformanceOptimizer_isProcessing, false, "f");
        return;
    }
    for (const packet of eventsToProcess) {
        try {
            // The "consciousness calculation" happens here.
            if (packet.callback) {
                packet.callback(packet.payload);
            }
            // 4. REDUCE LATENCY: Log completion and calculate latency for this event.
            const startTime = __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_metrics, "f").latencyLog.get(packet.traceId);
            if (startTime) {
                const latency = performance.now() - startTime;
                // In a real system, you'd aggregate this (e.g., avg, p95).
                // For now, we'll just log high-latency events.
                if (latency > 16) { // e.g., longer than one frame
                    console.log(`High latency event detected: ${packet.type} took ${latency.toFixed(2)}ms`);
                }
                __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_metrics, "f").latencyLog.delete(packet.traceId);
            }
        }
        catch (error) {
            console.error(`Error processing event type ${packet.type}:`, error);
        }
        finally {
            // CRITICAL: Return the packet to the pool for reuse.
            __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_instances, "m", _ConsciousnessPerformanceOptimizer_returnPacketToPool).call(this, packet);
            __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_metrics, "f").eventsProcessed++;
        }
    }
    const batchEndTime = performance.now();
    const batchDuration = batchEndTime - batchStartTime;
    // Update rolling average for processing time.
    const totalBatches = ++__classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_metrics, "f").batchesProcessed;
    __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_metrics, "f").avgProcessingTimeMs =
        ((__classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_metrics, "f").avgProcessingTimeMs * (totalBatches - 1)) + batchDuration) / totalBatches;
    // If there are more events, schedule the next batch immediately.
    if (__classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_eventQueue, "f").length > 0) {
        setImmediate(() => __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_instances, "m", _ConsciousnessPerformanceOptimizer_processEventQueue).call(this));
    }
    else {
        __classPrivateFieldSet(this, _ConsciousnessPerformanceOptimizer_isProcessing, false, "f");
    }
};
// --- Configuration ---
// The maximum number of events to process in a single tick. Prevents event loop starvation.
ConsciousnessPerformanceOptimizer.MAX_EVENTS_PER_TICK = 1000;
// The maximum size of the object pool. Prevents unbounded memory usage.
ConsciousnessPerformanceOptimizer.QUALIA_PACKET_POOL_SIZE = 5000;
// --- Example Usage ---
/*
// This would be in your main consciousness system file.
const optimizer = new ConsciousnessPerformanceOptimizer();

// Example of a computationally expensive function
function complexPatternAnalysis(data) {
    console.log(`(Performing complex analysis on data: ${data})`);
    // Simulate heavy work
    let result = 0;
    for (let i = 0; i < 1e6; i++) {
        result += Math.sqrt(i * data);
    }
    return result;
}

// Create a memoized version of it
const memoizedAnalysis = optimizer.memoizeComputation(complexPatternAnalysis, 'patternAnalysis');


// --- Simulate Consciousness Event Stream ---

// High priority event (e.g., threat detection)
optimizer.scheduleEvent(
    'SENSORY_INPUT_DANGER',
    { source: 'auditory', pattern: 'loud_bang' },
    1, // High priority
    (payload) => console.log(`IMMEDIATE ACTION: Reacting to high priority event!`, payload)
);

// Low priority background thought
optimizer.scheduleEvent(
    'INTERNAL_MONOLOGUE',
    { thought: 'What should I have for dinner?' },
    90, // Low priority
    (payload) => console.log(`Background thought processed: ${payload.thought}`)
);

// Schedule a memoized computation
optimizer.scheduleEvent(
    'COMPUTATION_TASK',
    { value: 42 },
    20,
    (payload) => {
        console.log("Running memoized analysis for the first time...");
        const result1 = memoizedAnalysis(payload.value);
        console.log("Result 1:", result1);

        console.log("Running memoized analysis for the second time...");
        const result2 = memoizedAnalysis(payload.value); // This will be instant and return from cache
        console.log("Result 2:", result2);
    }
);

// Simulate a flood of low-priority sensory data
for (let i = 0; i < 50; i++) {
    optimizer.scheduleEvent(
        'SENSORY_INPUT_AMBIENT',
        { color: `rgb(128, 128, ${100 + i})` },
        80,
        (payload) => {
            // This would normally be a lightweight update, e.g., updating an internal state
        }
    );
}


// Monitor performance after some time
setTimeout(() => {
    console.log("\n--- Performance Metrics Snapshot ---");
    console.dir(optimizer.getMetrics(), { depth: null });
}, 500);

*/
