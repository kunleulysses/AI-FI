"use strict";
/**
 * @module ConsciousnessPerformanceOptimizer
 * @description A highly optimized performance module for a hypothetical Consciousness System.
 * This module provides tools to manage event processing, memory, computation, and latency,
 * ensuring the core consciousness remains fluid, responsive, and efficient.
 * It is designed to be production-ready for real-time, data-intensive applications.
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
var _ObjectPool_instances, _ObjectPool_pool, _ObjectPool_factory, _ObjectPool_reset, _ObjectPool_maxSize, _ObjectPool_createObject, _LRUCache_maxSize, _LRUCache_cache, _PriorityQueue_heap, _EventScheduler_instances, _EventScheduler_taskQueue, _EventScheduler_isProcessing, _EventScheduler_frameId, _EventScheduler_idleCallbackId, _EventScheduler_processQueue, _PerformanceMonitor_instances, _PerformanceMonitor_metrics, _PerformanceMonitor_latencySamples, _PerformanceMonitor_maxLatencySamples, _PerformanceMonitor_lastFrameTime, _PerformanceMonitor_frameCount, _PerformanceMonitor_startFpsTracking;
/**
 * A symbol to mark objects managed by the pool, aiding in debugging and type checking.
 */
const POOLED_OBJECT_TAG = Symbol('__isPooledObject');
/**
 * A generic, high-performance object pool.
 * In a consciousness system, this prevents "mental fatigue" from the constant
 * creation and destruction of transient thoughts, sensory data, or neural packets.
 * By reusing objects, we reduce garbage collection pressure and improve memory layout.
 */
class ObjectPool {
    /**
     * @param {function(): object} factory - A function that creates a new object.
     * @param {function(object): void} reset - A function that resets an object to its default state.
     * @param {number} initialSize - The number of objects to pre-allocate.
     * @param {number} maxSize - The maximum number of objects to store in the pool.
     */
    constructor(factory, reset, initialSize = 100, maxSize = 1000) {
        _ObjectPool_instances.add(this);
        _ObjectPool_pool.set(this, []);
        _ObjectPool_factory.set(this, void 0);
        _ObjectPool_reset.set(this, void 0);
        _ObjectPool_maxSize.set(this, void 0);
        __classPrivateFieldSet(this, _ObjectPool_factory, factory, "f");
        __classPrivateFieldSet(this, _ObjectPool_reset, reset, "f");
        __classPrivateFieldSet(this, _ObjectPool_maxSize, maxSize, "f");
        // Pre-populate the pool to avoid allocation spikes during initial activity.
        for (let i = 0; i < initialSize; i++) {
            __classPrivateFieldGet(this, _ObjectPool_pool, "f").push(__classPrivateFieldGet(this, _ObjectPool_instances, "m", _ObjectPool_createObject).call(this));
        }
    }
    /**
     * Acquire an object from the pool. Represents the "formation of a thought".
     * @returns {object} An object, either reused or newly created.
     */
    acquire() {
        if (__classPrivateFieldGet(this, _ObjectPool_pool, "f").length > 0) {
            return __classPrivateFieldGet(this, _ObjectPool_pool, "f").pop();
        }
        // If the pool is empty, create a new object on-demand.
        return __classPrivateFieldGet(this, _ObjectPool_instances, "m", _ObjectPool_createObject).call(this);
    }
    /**
     * Release an object back to the pool. Represents a "dissipating thought".
     * @param {object} obj - The object to release.
     */
    release(obj) {
        if (!obj || !obj[POOLED_OBJECT_TAG]) {
            console.warn('Attempted to release an object not managed by this pool.');
            return;
        }
        if (__classPrivateFieldGet(this, _ObjectPool_pool, "f").length < __classPrivateFieldGet(this, _ObjectPool_maxSize, "f")) {
            __classPrivateFieldGet(this, _ObjectPool_reset, "f").call(this, obj);
            __classPrivateFieldGet(this, _ObjectPool_pool, "f").push(obj);
        }
        // If the pool is full, the object is left for the garbage collector.
        // This prevents the pool from growing indefinitely.
    }
    /**
     * Gets the current size of the pool.
     * @returns {number}
     */
    get size() {
        return __classPrivateFieldGet(this, _ObjectPool_pool, "f").length;
    }
}
_ObjectPool_pool = new WeakMap(), _ObjectPool_factory = new WeakMap(), _ObjectPool_reset = new WeakMap(), _ObjectPool_maxSize = new WeakMap(), _ObjectPool_instances = new WeakSet(), _ObjectPool_createObject = function _ObjectPool_createObject() {
    const obj = __classPrivateFieldGet(this, _ObjectPool_factory, "f").call(this);
    obj[POOLED_OBJECT_TAG] = true;
    return obj;
};
/**
 * A simple, efficient Least Recently Used (LRU) cache.
 * Represents the "working memory" of the consciousness, holding onto the results
 * of recent, expensive computations ("insights") to be recalled instantly.
 */
class LRUCache {
    /**
     * @param {number} maxSize - The maximum number of items to store in the cache.
     */
    constructor(maxSize = 256) {
        _LRUCache_maxSize.set(this, void 0);
        _LRUCache_cache.set(this, new Map());
        __classPrivateFieldSet(this, _LRUCache_maxSize, maxSize, "f");
    }
    /**
     * Retrieves an item from the cache. This action marks the item as recently used.
     * @param {*} key - The key of the item to retrieve.
     * @returns {*} The cached value or undefined if not found.
     */
    get(key) {
        const item = __classPrivateFieldGet(this, _LRUCache_cache, "f").get(key);
        if (item) {
            // "Refresh" the item by deleting and re-inserting it.
            // This moves it to the "end" of the Map's insertion order, marking it as recently used.
            __classPrivateFieldGet(this, _LRUCache_cache, "f").delete(key);
            __classPrivateFieldGet(this, _LRUCache_cache, "f").set(key, item);
        }
        return item;
    }
    /**
     * Adds or updates an item in the cache.
     * @param {*} key - The key of the item to store.
     * @param {*} value - The value to store.
     */
    set(key, value) {
        // If the key already exists, delete it to ensure it's moved to the end.
        if (__classPrivateFieldGet(this, _LRUCache_cache, "f").has(key)) {
            __classPrivateFieldGet(this, _LRUCache_cache, "f").delete(key);
        }
        // If the cache is full, evict the least recently used item.
        // In a Map, the first item in the iteration order is the oldest.
        else if (__classPrivateFieldGet(this, _LRUCache_cache, "f").size === __classPrivateFieldGet(this, _LRUCache_maxSize, "f")) {
            const oldestKey = __classPrivateFieldGet(this, _LRUCache_cache, "f").keys().next().value;
            __classPrivateFieldGet(this, _LRUCache_cache, "f").delete(oldestKey);
        }
        __classPrivateFieldGet(this, _LRUCache_cache, "f").set(key, value);
    }
    /**
     * Clears the entire cache. Represents a "mental reset".
     */
    clear() {
        __classPrivateFieldGet(this, _LRUCache_cache, "f").clear();
    }
    /**
     * Gets the current size of the cache.
     * @returns {number}
     */
    get size() {
        return __classPrivateFieldGet(this, _LRUCache_cache, "f").size;
    }
}
_LRUCache_maxSize = new WeakMap(), _LRUCache_cache = new WeakMap();
/**
 * A priority queue for managing events.
 * Simulates the "attentional focus" of consciousness, ensuring that critical stimuli
 * (e.g., a "threat") are processed before low-priority background noise.
 */
class PriorityQueue {
    constructor() {
        // Using a simple array-based heap for efficiency.
        // Format: [{ priority, task }, ...]
        _PriorityQueue_heap.set(this, []);
    }
    // Higher number = higher priority
    enqueue(task, priority = 0) {
        __classPrivateFieldGet(this, _PriorityQueue_heap, "f").push({ task, priority });
        // Sort to maintain priority order. For high-frequency use, a binary heap
        // would be more performant (O(log n) insertion), but for simplicity and
        // moderate loads, sort (O(n log n)) is clear and effective.
        __classPrivateFieldGet(this, _PriorityQueue_heap, "f").sort((a, b) => b.priority - a.priority);
    }
    dequeue() {
        return __classPrivateFieldGet(this, _PriorityQueue_heap, "f").length ? __classPrivateFieldGet(this, _PriorityQueue_heap, "f").shift().task : null;
    }
    isEmpty() {
        return __classPrivateFieldGet(this, _PriorityQueue_heap, "f").length === 0;
    }
}
_PriorityQueue_heap = new WeakMap();
/**
 * Manages the flow of consciousness, scheduling tasks and events to prevent
 * overwhelming the main processing thread. It uses batching, prioritization,
 * and idle-time processing.
 */
class EventScheduler {
    constructor() {
        _EventScheduler_instances.add(this);
        _EventScheduler_taskQueue.set(this, new PriorityQueue());
        _EventScheduler_isProcessing.set(this, false);
        _EventScheduler_frameId.set(this, null);
        _EventScheduler_idleCallbackId.set(this, null);
    }
    /**
     * Schedule a task to be executed.
     * @param {function} task - The function to execute.
     * @param {object} options - Scheduling options.
     * @param {number} [options.priority=0] - The task's priority (higher is more important).
     * @param {number} [options.delay=0] - Delay in ms before the task can be executed.
     * @param {boolean} [options.useIdleCallback=false] - If true, run during browser idle time (for non-essential background tasks).
     */
    schedule(task, { priority = 0, delay = 0, useIdleCallback = false } = {}) {
        const execute = () => {
            if (useIdleCallback && 'requestIdleCallback' in window) {
                __classPrivateFieldSet(this, _EventScheduler_idleCallbackId, requestIdleCallback(() => task(), { timeout: 1000 }), "f");
            }
            else {
                __classPrivateFieldGet(this, _EventScheduler_taskQueue, "f").enqueue(task, priority);
                __classPrivateFieldGet(this, _EventScheduler_instances, "m", _EventScheduler_processQueue).call(this);
            }
        };
        if (delay > 0) {
            setTimeout(execute, delay);
        }
        else {
            execute();
        }
    }
    /**
     * Cancels all scheduled tasks. Represents a "loss of focus".
     */
    cancelAll() {
        if (__classPrivateFieldGet(this, _EventScheduler_frameId, "f")) {
            cancelAnimationFrame(__classPrivateFieldGet(this, _EventScheduler_frameId, "f"));
            __classPrivateFieldSet(this, _EventScheduler_frameId, null, "f");
        }
        if (__classPrivateFieldGet(this, _EventScheduler_idleCallbackId, "f")) {
            cancelIdleCallback(__classPrivateFieldGet(this, _EventScheduler_idleCallbackId, "f"));
            __classPrivateFieldSet(this, _EventScheduler_idleCallbackId, null, "f");
        }
        __classPrivateFieldSet(this, _EventScheduler_taskQueue, new PriorityQueue(), "f");
        __classPrivateFieldSet(this, _EventScheduler_isProcessing, false, "f");
    }
}
_EventScheduler_taskQueue = new WeakMap(), _EventScheduler_isProcessing = new WeakMap(), _EventScheduler_frameId = new WeakMap(), _EventScheduler_idleCallbackId = new WeakMap(), _EventScheduler_instances = new WeakSet(), _EventScheduler_processQueue = function _EventScheduler_processQueue() {
    if (__classPrivateFieldGet(this, _EventScheduler_isProcessing, "f"))
        return;
    __classPrivateFieldSet(this, _EventScheduler_isProcessing, true, "f");
    __classPrivateFieldSet(this, _EventScheduler_frameId, requestAnimationFrame(() => {
        const startTime = performance.now();
        // Process tasks for a maximum of ~5ms to keep the frame rate high (aiming for 60fps).
        while (performance.now() - startTime < 5 && !__classPrivateFieldGet(this, _EventScheduler_taskQueue, "f").isEmpty()) {
            const task = __classPrivateFieldGet(this, _EventScheduler_taskQueue, "f").dequeue();
            if (task) {
                try {
                    task();
                }
                catch (e) {
                    console.error("Consciousness task failed:", e);
                }
            }
        }
        __classPrivateFieldSet(this, _EventScheduler_isProcessing, false, "f");
        if (!__classPrivateFieldGet(this, _EventScheduler_taskQueue, "f").isEmpty()) {
            // If there are more tasks, schedule the next batch.
            __classPrivateFieldGet(this, _EventScheduler_instances, "m", _EventScheduler_processQueue).call(this);
        }
    }), "f");
};
/**
 * A monitor to observe the performance of the consciousness system.
 * This provides "meta-awareness" of the system's own health and efficiency.
 */
class PerformanceMonitor {
    constructor() {
        _PerformanceMonitor_instances.add(this);
        _PerformanceMonitor_metrics.set(this, {
            avgLatencyMs: 0,
            avgFps: 0,
            memoryUsage: { usedJSHeapSize: 0, totalJSHeapSize: 0 },
            tasksProcessed: 0
        });
        _PerformanceMonitor_latencySamples.set(this, []);
        _PerformanceMonitor_maxLatencySamples.set(this, 100);
        _PerformanceMonitor_lastFrameTime.set(this, performance.now());
        _PerformanceMonitor_frameCount.set(this, 0);
        __classPrivateFieldGet(this, _PerformanceMonitor_instances, "m", _PerformanceMonitor_startFpsTracking).call(this);
    }
    /**
     * Records the latency of a single "conscious" operation (e.g., event to response).
     * @param {number} latencyMs - The measured latency in milliseconds.
     */
    recordLatency(latencyMs) {
        __classPrivateFieldGet(this, _PerformanceMonitor_latencySamples, "f").push(latencyMs);
        if (__classPrivateFieldGet(this, _PerformanceMonitor_latencySamples, "f").length > __classPrivateFieldGet(this, _PerformanceMonitor_maxLatencySamples, "f")) {
            __classPrivateFieldGet(this, _PerformanceMonitor_latencySamples, "f").shift(); // Keep the sample size fixed
        }
        const total = __classPrivateFieldGet(this, _PerformanceMonitor_latencySamples, "f").reduce((sum, val) => sum + val, 0);
        __classPrivateFieldGet(this, _PerformanceMonitor_metrics, "f").avgLatencyMs = total / __classPrivateFieldGet(this, _PerformanceMonitor_latencySamples, "f").length;
        __classPrivateFieldGet(this, _PerformanceMonitor_metrics, "f").tasksProcessed++;
    }
    /**
     * Measures the time taken for a function to execute.
     * @param {string} name - A descriptive name for the measurement.
     * @param {function} fn - The function to measure.
     * @returns {*} The return value of the function.
     */
    measure(name, fn) {
        const start = performance.now();
        const result = fn();
        const end = performance.now();
        const duration = end - start;
        console.log(`[Performance] ${name} took ${duration.toFixed(3)}ms`);
        // In a real system, this could be sent to a logging service.
        return result;
    }
    /**
     * Gathers a snapshot of all current performance metrics.
     * @returns {object} The current performance metrics.
     */
    getReport() {
        if (performance.memory) {
            __classPrivateFieldGet(this, _PerformanceMonitor_metrics, "f").memoryUsage = {
                usedJSHeapSize: performance.memory.usedJSHeapSize / 1024 / 1024, // in MB
                totalJSHeapSize: performance.memory.totalJSHeapSize / 1024 / 1024, // in MB
            };
        }
        return {
            avgLatencyMs: __classPrivateFieldGet(this, _PerformanceMonitor_metrics, "f").avgLatencyMs.toFixed(2),
            avgFps: __classPrivateFieldGet(this, _PerformanceMonitor_metrics, "f").avgFps.toFixed(1),
            memoryUsageMb: {
                used: __classPrivateFieldGet(this, _PerformanceMonitor_metrics, "f").memoryUsage.usedJSHeapSize.toFixed(2),
                total: __classPrivateFieldGet(this, _PerformanceMonitor_metrics, "f").memoryUsage.totalJSHeapSize.toFixed(2)
            },
            tasksProcessed: __classPrivateFieldGet(this, _PerformanceMonitor_metrics, "f").tasksProcessed
        };
    }
}
_PerformanceMonitor_metrics = new WeakMap(), _PerformanceMonitor_latencySamples = new WeakMap(), _PerformanceMonitor_maxLatencySamples = new WeakMap(), _PerformanceMonitor_lastFrameTime = new WeakMap(), _PerformanceMonitor_frameCount = new WeakMap(), _PerformanceMonitor_instances = new WeakSet(), _PerformanceMonitor_startFpsTracking = function _PerformanceMonitor_startFpsTracking() {
    const tick = () => {
        const now = performance.now();
        const delta = now - __classPrivateFieldGet(this, _PerformanceMonitor_lastFrameTime, "f");
        __classPrivateFieldSet(this, _PerformanceMonitor_lastFrameTime, now, "f");
        const currentFps = 1000 / delta;
        // Use a smoothing algorithm (exponential moving average) for stable FPS.
        __classPrivateFieldGet(this, _PerformanceMonitor_metrics, "f").avgFps = 0.9 * __classPrivateFieldGet(this, _PerformanceMonitor_metrics, "f").avgFps + 0.1 * currentFps;
        requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
};
/**
 * A collection of computational efficiency tools.
 */
const Computation = {
    /**
     * Higher-order function for memoization.
     * Caches the results of expensive, pure functions, simulating "learned knowledge"
     * or "muscle memory" to avoid re-computation.
     * @param {function} fn - The pure function to memoize.
     * @param {function} [keyResolver] - Optional function to generate a cache key from arguments.
     * @returns {function} The memoized function.
     */
    memoize(fn, keyResolver = (...args) => JSON.stringify(args)) {
        const cache = new Map();
        return function (...args) {
            const key = keyResolver(...args);
            if (cache.has(key)) {
                return cache.get(key);
            }
            const result = fn.apply(this, args);
            cache.set(key, result);
            return result;
        };
    },
    /**
     * Creates a debounced function that delays invoking `func` until after `wait`
     * milliseconds have elapsed since the last time the debounced function was invoked.
     * Useful for handling rapid-fire events like "sensory input streams" where only the
     * final state is important.
     * @param {function} func - The function to debounce.
     * @param {number} wait - The number of milliseconds to delay.
     * @returns {function} The new debounced function.
     */
    debounce(func, wait) {
        let timeout;
        return function (...args) {
            const context = this;
            clearTimeout(timeout);
            timeout = setTimeout(() => func.apply(context, args), wait);
        };
    },
    /**
     * Creates a throttled function that only invokes `func` at most once per every
     * `limit` milliseconds. Useful for rate-limiting continuous events, like processing
     * a "visual feed" at a steady 30fps instead of on every single data packet.
     * @param {function} func - The function to throttle.
     * @param {number} limit - The throttle limit in milliseconds.
     * @returns {function} The new throttled function.
     */
    throttle(func, limit) {
        let inThrottle;
        return function (...args) {
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    },
    /**
     * A conceptual interface for offloading heavy tasks to a Web Worker.
     * This represents "subconscious" or "parallel" thinking, where intensive
     * computations (e.g., "dream simulation", "complex problem solving")
     * happen without blocking the main "conscious" thread.
     * NOTE: This requires a separate `worker.cjs` file. This is a simplified manager.
     * @param {string} workerPath - The path to the worker script.
     * @param {*} taskPayload - The data to send to the worker.
     * @returns {Promise<any>} A promise that resolves with the worker's result.
     */
    offloadTask(workerPath, taskPayload) {
        // In a real app, you'd want a pool of workers. This is a simple one-off.
        return new Promise((resolve, reject) => {
            if (!window.Worker) {
                return reject(new Error("Web Workers are not supported. Cannot offload task."));
            }
            const worker = new Worker(workerPath);
            worker.onmessage = (e) => {
                resolve(e.data);
                worker.terminate();
            };
            worker.onerror = (e) => {
                reject(e);
                worker.terminate();
            };
            worker.postMessage(taskPayload);
        });
    }
};
// --- Exporting the complete module ---
const ConsciousnessPerformanceOptimizer = {
    Memory: {
        ObjectPool,
        LRUCache,
    },
    EventProcessing: {
        EventScheduler,
    },
    Computation,
    Monitoring: {
        PerformanceMonitor,
    }
};
module.exports.ConsciousnessPerformanceOptimizer = ConsciousnessPerformanceOptimizer;
