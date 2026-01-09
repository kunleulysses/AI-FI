"use strict";
/**
 * @module ConsciousnessPerformanceOptimizer
 * @description A highly optimized module for managing performance aspects of a
 *              simulated consciousness system. It focuses on event processing,
 *              memory management, computational efficiency, and latency reduction.
 *
 * @version 1.0.0
 * @author A.I. Architect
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
var _ObjectPool_instances, _ObjectPool_pool, _ObjectPool_factory, _ObjectPool_sanitizer, _ObjectPool_metrics, _ObjectPool_prepopulate, _PriorityQueue_items, _ConsciousnessPerformanceOptimizer_instances, _ConsciousnessPerformanceOptimizer_isRunning, _ConsciousnessPerformanceOptimizer_eventQueue, _ConsciousnessPerformanceOptimizer_sensoryEventPool, _ConsciousnessPerformanceOptimizer_cognitiveTasks, _ConsciousnessPerformanceOptimizer_memoizationCaches, _ConsciousnessPerformanceOptimizer_metrics, _ConsciousnessPerformanceOptimizer_processTick, _ConsciousnessPerformanceOptimizer_recordTiming, _ConsciousnessPerformanceOptimizer_updateQueueMetrics;
Object.defineProperty(exports, "__esModule", { value: true });
/**
 * A generic, high-performance object pool.
 * Reduces memory allocation overhead and garbage collection pressure by recycling objects.
 * This is critical for high-frequency data structures like sensory events or temporary calculation vectors.
 */
class ObjectPool {
    /**
     * @param {function(): object} factory - A function that creates a new object for the pool.
     * @param {function(object): void} sanitizer - A function that resets an object's state before it's returned to the pool.
     * @param {number} initialSize - The number of objects to pre-allocate.
     * @param {object} metrics - A reference to the performance monitoring object.
     */
    constructor(factory, sanitizer, initialSize = 100, metrics) {
        _ObjectPool_instances.add(this);
        _ObjectPool_pool.set(this, []);
        _ObjectPool_factory.set(this, void 0);
        _ObjectPool_sanitizer.set(this, void 0);
        _ObjectPool_metrics.set(this, void 0);
        __classPrivateFieldSet(this, _ObjectPool_factory, factory, "f");
        __classPrivateFieldSet(this, _ObjectPool_sanitizer, sanitizer, "f");
        __classPrivateFieldSet(this, _ObjectPool_metrics, metrics, "f");
        __classPrivateFieldGet(this, _ObjectPool_metrics, "f").pools = __classPrivateFieldGet(this, _ObjectPool_metrics, "f").pools || {};
        __classPrivateFieldGet(this, _ObjectPool_metrics, "f").pools[factory.name || 'anonymous'] = { hits: 0, misses: 0, size: 0 };
        __classPrivateFieldGet(this, _ObjectPool_instances, "m", _ObjectPool_prepopulate).call(this, initialSize);
    }
    /**
     * Acquire an object from the pool.
     * @returns {object} An object, either recycled or newly created.
     */
    acquire() {
        const poolMetrics = __classPrivateFieldGet(this, _ObjectPool_metrics, "f").pools[__classPrivateFieldGet(this, _ObjectPool_factory, "f").name || 'anonymous'];
        if (__classPrivateFieldGet(this, _ObjectPool_pool, "f").length > 0) {
            poolMetrics.hits++;
            return __classPrivateFieldGet(this, _ObjectPool_pool, "f").pop();
        }
        poolMetrics.misses++;
        poolMetrics.size++;
        return __classPrivateFieldGet(this, _ObjectPool_factory, "f").call(this);
    }
    /**
     * Release an object back to the pool for later reuse.
     * @param {object} obj - The object to release.
     */
    release(obj) {
        __classPrivateFieldGet(this, _ObjectPool_sanitizer, "f").call(this, obj);
        __classPrivateFieldGet(this, _ObjectPool_pool, "f").push(obj);
    }
}
_ObjectPool_pool = new WeakMap(), _ObjectPool_factory = new WeakMap(), _ObjectPool_sanitizer = new WeakMap(), _ObjectPool_metrics = new WeakMap(), _ObjectPool_instances = new WeakSet(), _ObjectPool_prepopulate = function _ObjectPool_prepopulate(size) {
    for (let i = 0; i < size; i++) {
        __classPrivateFieldGet(this, _ObjectPool_pool, "f").push(__classPrivateFieldGet(this, _ObjectPool_factory, "f").call(this));
    }
    __classPrivateFieldGet(this, _ObjectPool_metrics, "f").pools[__classPrivateFieldGet(this, _ObjectPool_factory, "f").name || 'anonymous'].size = __classPrivateFieldGet(this, _ObjectPool_pool, "f").length;
};
/**
 * A simple, efficient priority queue.
 * Ensures that critical events (e.g., "threat detected") are processed before
 * low-priority ones (e.g., "ambient temperature reading").
 */
class PriorityQueue {
    constructor() {
        // A simple array-based implementation is often sufficient and fast for moderate loads.
        // For extreme loads, a heap-based implementation would be more performant.
        _PriorityQueue_items.set(this, []);
    }
    /**
     * Enqueues an item with a given priority. Lower number means higher priority.
     * @param {*} item - The item to add to the queue.
     * @param {number} priority - The priority of the item (e.g., 0 for critical, 10 for background).
     */
    enqueue(item, priority) {
        const queueElement = { item, priority };
        let added = false;
        // This linear search is O(n), but for typical queue sizes in a real-time
        // system, it's often faster than the overhead of a more complex data structure.
        for (let i = 0; i < __classPrivateFieldGet(this, _PriorityQueue_items, "f").length; i++) {
            if (__classPrivateFieldGet(this, _PriorityQueue_items, "f")[i].priority > priority) {
                __classPrivateFieldGet(this, _PriorityQueue_items, "f").splice(i, 0, queueElement);
                added = true;
                break;
            }
        }
        if (!added) {
            __classPrivateFieldGet(this, _PriorityQueue_items, "f").push(queueElement);
        }
    }
    /**
     * Dequeues the highest-priority item.
     * @returns {*} The highest-priority item, or undefined if the queue is empty.
     */
    dequeue() {
        return __classPrivateFieldGet(this, _PriorityQueue_items, "f").shift()?.item;
    }
    /**
     * @returns {number} The number of items in the queue.
     */
    get size() {
        return __classPrivateFieldGet(this, _PriorityQueue_items, "f").length;
    }
}
_PriorityQueue_items = new WeakMap();
/**
 * The main performance optimization module for the consciousness system.
 */
class ConsciousnessPerformanceOptimizer {
    /**
     * Initializes the optimizer with configurable settings.
     * @param {object} [config={}] - Configuration options.
     * @param {number} [config.eventPoolSize=1000] - Initial size of the sensory event object pool.
     * @param {number} [config.maxEventsPerTick=50] - Max number of events to process per frame to prevent blocking.
     */
    constructor(config = {}) {
        _ConsciousnessPerformanceOptimizer_instances.add(this);
        // Private fields for encapsulation
        _ConsciousnessPerformanceOptimizer_isRunning.set(this, false);
        _ConsciousnessPerformanceOptimizer_eventQueue.set(this, void 0);
        _ConsciousnessPerformanceOptimizer_sensoryEventPool.set(this, void 0);
        _ConsciousnessPerformanceOptimizer_cognitiveTasks.set(this, new Map());
        _ConsciousnessPerformanceOptimizer_memoizationCaches.set(this, new WeakMap()); // Use WeakMap to prevent memory leaks from cached results
        // Performance Monitoring
        _ConsciousnessPerformanceOptimizer_metrics.set(this, {
            tickRateHz: 0,
            lastTickTime: 0,
            eventsProcessed: 0,
            cognitiveTasksRun: 0,
            queueStats: {
                maxSize: 0,
                currentSize: 0,
            },
            timings: {
                eventProcessing: [],
                cognitiveProcessing: [],
            },
        });
        this.config = {
            maxEventsPerTick: config.maxEventsPerTick ?? 50,
            eventPoolSize: config.eventPoolSize ?? 1000,
        };
        __classPrivateFieldSet(this, _ConsciousnessPerformanceOptimizer_eventQueue, new PriorityQueue(), "f");
        // Setup object pool for sensory events
        __classPrivateFieldSet(this, _ConsciousnessPerformanceOptimizer_sensoryEventPool, new ObjectPool(() => ({ type: null, data: null, timestamp: 0 }), // Factory
        (event) => {
            event.type = null;
            event.data = null;
            event.timestamp = 0;
        }, this.config.eventPoolSize, __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_metrics, "f")), "f");
        console.log("Consciousness Performance Optimizer Initialized.");
    }
    /**
     * Starts the main processing loop of the consciousness system.
     * Uses requestAnimationFrame for efficient, non-blocking looping that is synchronized
     * with the browser's rendering cycle.
     */
    start() {
        if (__classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_isRunning, "f"))
            return;
        __classPrivateFieldSet(this, _ConsciousnessPerformanceOptimizer_isRunning, true, "f");
        __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_metrics, "f").lastTickTime = performance.now();
        const consciousnessTick = () => {
            if (!__classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_isRunning, "f"))
                return;
            __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_instances, "m", _ConsciousnessPerformanceOptimizer_processTick).call(this);
            requestAnimationFrame(consciousnessTick);
        };
        requestAnimationFrame(consciousnessTick);
        console.log("Consciousness cycle started.");
    }
    /**
     * Stops the main processing loop.
     */
    stop() {
        __classPrivateFieldSet(this, _ConsciousnessPerformanceOptimizer_isRunning, false, "f");
        console.log("Consciousness cycle stopped.");
    }
    /**
     * Ingests a new sensory event into the system.
     * This method is highly optimized to be called at very high frequencies.
     * @param {string} type - The type of event (e.g., 'visual', 'auditory', 'threat').
     * @param {*} data - The payload of the event.
     * @param {number} priority - The event's priority (0 is highest).
     */
    ingestSensoryEvent(type, data, priority = 10) {
        // Acquire a recycled event object instead of creating a new one
        const event = __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_sensoryEventPool, "f").acquire();
        event.type = type;
        event.data = data;
        event.timestamp = performance.now();
        __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_eventQueue, "f").enqueue(event, priority);
    }
    /**
     * Registers a computationally expensive "cognitive task".
     * Wraps the task with performance monitoring and optional memoization.
     * @param {string} name - The unique name of the task.
     * @param {function} taskFunction - The function to execute. Must be pure for memoization to be effective.
     * @param {object} [options={}] - Task options.
     * @param {boolean} [options.memoize=false] - If true, results are cached.
     */
    registerCognitiveTask(name, taskFunction, { memoize = false } = {}) {
        if (__classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_cognitiveTasks, "f").has(name)) {
            console.warn(`Cognitive task "${name}" is already registered. Overwriting.`);
        }
        let taskToRegister = taskFunction;
        if (memoize) {
            const cache = new Map(); // Use a standard Map for primitive keys, WeakMap for object keys
            __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_memoizationCaches, "f").set(taskFunction, cache); // Store for inspection if needed
            taskToRegister = (...args) => {
                // A simple JSON.stringify key works for serializable arguments.
                // For complex objects, a more robust hashing function would be needed.
                const key = JSON.stringify(args);
                if (cache.has(key)) {
                    return cache.get(key);
                }
                const result = taskFunction(...args);
                cache.set(key, result);
                return result;
            };
        }
        __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_cognitiveTasks, "f").set(name, taskToRegister);
    }
    /**
     * Executes a registered cognitive task asynchronously.
     * This prevents long-running computations from blocking the main consciousness loop.
     * It uses `setTimeout(0)` to yield to the event loop, ensuring responsiveness.
     * @param {string} name - The name of the task to run.
     * @param {...*} args - Arguments to pass to the task function.
     * @returns {Promise<*>} A promise that resolves with the result of the task.
     */
    async runCognitiveTaskAsync(name, ...args) {
        const task = __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_cognitiveTasks, "f").get(name);
        if (!task) {
            return Promise.reject(new Error(`Cognitive task "${name}" not found.`));
        }
        // Yield to the event loop before starting a potentially heavy task.
        // This ensures the system remains responsive to new, high-priority events.
        await new Promise(resolve => setTimeout(resolve, 0));
        const markStart = `cognitiveTask_${name}_Start`;
        const markEnd = `cognitiveTask_${name}_End`;
        performance.mark(markStart);
        const result = task(...args);
        performance.mark(markEnd);
        __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_instances, "m", _ConsciousnessPerformanceOptimizer_recordTiming).call(this, 'cognitiveProcessing', markStart, markEnd);
        __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_metrics, "f").cognitiveTasksRun++;
        return result;
    }
    /**
     * Retrieves the latest performance metrics.
     * @returns {object} A snapshot of the current performance metrics.
     */
    getPerformanceMetrics() {
        // Create a deep copy to prevent external modification of internal state.
        const metricsCopy = JSON.parse(JSON.stringify(__classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_metrics, "f")));
        // Calculate averages for timings
        const calculateAverage = (arr) => arr.length ? arr.reduce((a, b) => a + b, 0) / arr.length : 0;
        metricsCopy.timings.averageEventProcessingMs = calculateAverage(__classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_metrics, "f").timings.eventProcessing);
        metricsCopy.timings.averageCognitiveProcessingMs = calculateAverage(__classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_metrics, "f").timings.cognitiveProcessing);
        // Clear timing arrays after reporting to keep them from growing indefinitely
        __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_metrics, "f").timings.eventProcessing = [];
        __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_metrics, "f").timings.cognitiveProcessing = [];
        return metricsCopy;
    }
}
_ConsciousnessPerformanceOptimizer_isRunning = new WeakMap(), _ConsciousnessPerformanceOptimizer_eventQueue = new WeakMap(), _ConsciousnessPerformanceOptimizer_sensoryEventPool = new WeakMap(), _ConsciousnessPerformanceOptimizer_cognitiveTasks = new WeakMap(), _ConsciousnessPerformanceOptimizer_memoizationCaches = new WeakMap(), _ConsciousnessPerformanceOptimizer_metrics = new WeakMap(), _ConsciousnessPerformanceOptimizer_instances = new WeakSet(), _ConsciousnessPerformanceOptimizer_processTick = function _ConsciousnessPerformanceOptimizer_processTick() {
    const startTime = performance.now();
    const tickDelta = startTime - __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_metrics, "f").lastTickTime;
    __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_metrics, "f").tickRateHz = 1000 / tickDelta;
    __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_metrics, "f").lastTickTime = startTime;
    // --- Event Processing ---
    // Process a batch of events, but not so many that we block the main thread.
    let eventsProcessedThisTick = 0;
    const markStart = 'eventProcessingStart';
    performance.mark(markStart);
    while (__classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_eventQueue, "f").size > 0 && eventsProcessedThisTick < this.config.maxEventsPerTick) {
        const event = __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_eventQueue, "f").dequeue();
        if (event) {
            // In a real system, this would trigger handlers based on event.type
            // For this simulation, we just log it and release it.
            // console.log(`Processing event: ${event.type}`, event.data);
            // Recycle the event object to reduce GC pressure
            __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_sensoryEventPool, "f").release(event);
            eventsProcessedThisTick++;
        }
    }
    const markEnd = 'eventProcessingEnd';
    performance.mark(markEnd);
    __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_instances, "m", _ConsciousnessPerformanceOptimizer_recordTiming).call(this, 'eventProcessing', markStart, markEnd);
    __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_metrics, "f").eventsProcessed += eventsProcessedThisTick;
    __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_instances, "m", _ConsciousnessPerformanceOptimizer_updateQueueMetrics).call(this);
}, _ConsciousnessPerformanceOptimizer_recordTiming = function _ConsciousnessPerformanceOptimizer_recordTiming(category, startMark, endMark) {
    const measureName = `${startMark}_to_${endMark}`;
    performance.measure(measureName, startMark, endMark);
    const measure = performance.getEntriesByName(measureName)[0];
    if (measure) {
        __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_metrics, "f").timings[category].push(measure.duration);
        // Keep the timing buffer from growing too large
        if (__classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_metrics, "f").timings[category].length > 1000) {
            __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_metrics, "f").timings[category].shift();
        }
    }
    // Clean up performance marks
    performance.clearMarks(startMark);
    performance.clearMarks(endMark);
    performance.clearMeasures(measureName);
}, _ConsciousnessPerformanceOptimizer_updateQueueMetrics = function _ConsciousnessPerformanceOptimizer_updateQueueMetrics() {
    const currentSize = __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_eventQueue, "f").size;
    __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_metrics, "f").queueStats.currentSize = currentSize;
    if (currentSize > __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_metrics, "f").queueStats.maxSize) {
        __classPrivateFieldGet(this, _ConsciousnessPerformanceOptimizer_metrics, "f").queueStats.maxSize = currentSize;
    }
};
