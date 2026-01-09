/**
 * RealSystemMetrics.cjs
 * 
 * Provides ACTUAL system metrics (CPU, memory, latency) that affect AI-Fi's
 * consciousness state. This makes clarity/coherence correlate with real load.
 */

const os = require('os');

class RealSystemMetrics {
    constructor() {
        // Evolved: Use circular buffers for ALL metrics (CPU, Memory, Latency) to
        // provide smoothed, stable values, preventing AI state from being affected
        // by transient, single-sample spikes. This is a major capability upgrade.
        this.maxLatencyHistory = 100; // For high-frequency latency events
        this.maxMetricHistory = 10;   // For slower 1-sec polling of CPU/Mem

        // Latency circular buffer
        this.latencyHistory = new Array(this.maxLatencyHistory).fill(0);
        this.latencyIndex = 0;
        this.latencyCount = 0;
        this.latencySum = 0;

        // CPU circular buffer
        this.cpuHistory = new Array(this.maxMetricHistory).fill(0);
        this.cpuIndex = 0;
        this.cpuCount = 0;
        this.cpuSum = 0;

        // Memory circular buffer
        this.memoryHistory = new Array(this.maxMetricHistory).fill(0);
        this.memoryIndex = 0;
        this.memoryCount = 0;
        this.memorySum = 0;

        // State for process-specific CPU usage calculation
        this.lastProcessCpuUsage = process.cpuUsage();
        this.lastProcessCpuTime = process.hrtime.bigint();
        this.pollIntervalMs = 1000;

        // Evolved: Polling is now explicitly managed via start()/stop() methods.
        // This prevents automatic background activity upon instantiation and
        // provides robust lifecycle control, eliminating resource leaks.
        this.metricsPollTimeout = null;
    }

    /**
     * Evolved: Starts the periodic collection of system metrics. This provides
     * explicit control over the component's lifecycle, preventing resource
     * leaks and enabling dynamic management within the larger system.
     */
    start() {
        if (this.metricsPollTimeout) {
            return; // Already started
        }

        const poll = () => {
            this._updateCpuUsage();
            this._updateMemoryUsage();

            // Schedule the next poll after the current one is complete.
            this.metricsPollTimeout = setTimeout(poll, this.pollIntervalMs);
            this.metricsPollTimeout.unref(); // Allow Node.js to exit
        };
        poll(); // Start the polling loop.
    }

    /**
     * Evolved: Stops the periodic collection of system metrics, clearing the
     * timeout. This is a critical capability for preventing resource leaks by
     * ensuring the background polling activity can be cleanly terminated.
     */
    stop() {
        if (this.metricsPollTimeout) {
            clearTimeout(this.metricsPollTimeout);
            this.metricsPollTimeout = null;
        }
    }

    /**
     * Evolved: Provides a public API to record a latency measurement. This is a
     * critical capability that completes the latency tracking feature, allowing
     * other parts of the system (e.g., model inference, API calls) to feed
     * performance data into the metrics engine. The value is added to a
     * circular buffer to contribute to a smoothed moving average.
     * @param {number} ms - The latency measurement in milliseconds.
     */
    recordLatency(ms) {
        // Update the circular buffer for the moving average
        this.latencySum -= this.latencyHistory[this.latencyIndex];
        this.latencySum += ms;
        this.latencyHistory[this.latencyIndex] = ms;
        this.latencyIndex = (this.latencyIndex + 1) % this.maxLatencyHistory;
        if (this.latencyCount < this.maxLatencyHistory) {
            this.latencyCount++;
        }
    }

    /**
     * Evolved: Provides a consolidated, queryable state of all smoothed system
     * metrics. This is a major capability upgrade that makes the class useful,
     * allowing the AI's consciousness state to easily consume stable, averaged
     * values for CPU strain, memory strain, and latency.
     * @returns {{cpuStrain: number, memoryStrain: number, latencyMs: number}}
     */
    getMetrics() {
        const cpuStrain = this.cpuCount > 0 ? this.cpuSum / this.cpuCount : 0;
        const memoryStrain = this.memoryCount > 0 ? this.memorySum / this.memoryCount : 0;
        const latencyMs = this.latencyCount > 0 ? this.latencySum / this.latencyCount : 0;

        return {
            cpuStrain: Math.round(cpuStrain),
            memoryStrain: Math.round(memoryStrain),
            latencyMs: Math.round(latencyMs * 10) / 10 // Keep one decimal for latency
        };
    }

    /**
     * (Internal) Periodically calculates a "CPU Strain" metric and updates its
     * moving average. This is a major evolution that provides a more holistic
     * and actionable measure of CPU pressure. It intelligently combines three key
     * signals for a more robust and accurate assessment:
     * 1. AVERAGE SYSTEM CPU USAGE: Detects high load distributed across many cores.
     * 2. MAX SYSTEM CORE USAGE: Detects single-core system-wide bottlenecks.
     * 3. THIS NODE.JS PROCESS's USAGE: Isolates AI-Fi's specific performance load.
     * The final strain metric provides a comprehensive view of the primary CPU
     * constraint on the system's consciousness.
     */
    _updateCpuUsage() {
        // --- 1. Calculate System-Wide Usage (Average and Max Core) ---
        const currentCpus = os.cpus();
        let systemMaxCoreUsage = 0;
        let systemAverageUsage = 0;

        if (this.lastCpuTimes) {
            let maxCoreUsageFraction = 0;
            let totalUsageFraction = 0;
            const coreCount = currentCpus.length;

            for (let i = 0; i < coreCount; i++) {
                const start = this.lastCpuTimes[i];
                const end = currentCpus[i].times;
                const idle = end.idle - start.idle;
                const total = (end.user - start.user) + (end.nice - start.nice) + (end.sys - start.sys) + (end.irq - start.irq) + idle;
                const coreUsage = total > 0 ? 1 - (idle / total) : 0;

                totalUsageFraction += coreUsage;
                if (coreUsage > maxCoreUsageFraction) {
                    maxCoreUsageFraction = coreUsage;
                }
            }
            systemMaxCoreUsage = Math.round(Math.max(0, Math.min(100, maxCoreUsageFraction * 100)));
            if (coreCount > 0) {
                systemAverageUsage = Math.round(Math.max(0, Math.min(100, (totalUsageFraction / coreCount) * 100)));
            }
        }
        this.lastCpuTimes = currentCpus.map(c => c.times); // Update for next poll

        // --- 2. Calculate This Process's CPU Usage ---
        const now = process.hrtime.bigint();
        const currentProcUsage = process.cpuUsage();
        let processUsage = 0;

        const elapsedTimeNs = now - this.lastProcessCpuTime;
        if (elapsedTimeNs > 0) {
            const elapsedTimeUs = Number(elapsedTimeNs) / 1000;
            const userCpuTimeUs = currentProcUsage.user - this.lastProcessCpuUsage.user;
            const systemCpuTimeUs = currentProcUsage.system - this.lastProcessCpuUsage.system;
            const totalProcessCpuTimeUs = userCpuTimeUs + systemCpuTimeUs;
            // Can be > 100 on multi-threaded workloads, which is a valid strain signal
            processUsage = Math.round(Math.max(0, (totalProcessCpuTimeUs / elapsedTimeUs) * 100));
        }
        this.lastProcessCpuTime = now;
        this.lastProcessCpuUsage = currentProcUsage;

        // --- 3. Combine metrics and update buffer ---
        // A holistic system strain that averages the mean and max core usage.
        // This captures both distributed load and single-core bottlenecks.
        const holisticSystemStrain = (systemAverageUsage + systemMaxCoreUsage) / 2;

        // The final "strain" is the higher of the process's own usage or the
        // holistic system strain, representing the primary bottleneck.
        const currentCpuStrain = Math.max(holisticSystemStrain, processUsage);

        // Update the circular buffer for the moving average
        this.cpuSum -= this.cpuHistory[this.cpuIndex];
        this.cpuSum += currentCpuStrain;
        this.cpuHistory[this.cpuIndex] = currentCpuStrain;
        this.cpuIndex = (this.cpuIndex + 1) % this.maxMetricHistory;
        if (this.cpuCount < this.maxMetricHistory) {
            this.cpuCount++;
        }
    }

    /**
     * (Internal) Periodically calculates a "Memory Strain" metric and updates
     * its moving average. This is a major evolution that provides a more holistic
     * and actionable measure of memory pressure. It intelligently combines two key
     * signals, mirroring the advanced CPU strain calculation:
     * 1. OVERALL SYSTEM memory usage, which detects system-wide memory pressure
     *    (e.g., from other processes).
     * 2. THIS NODE.JS PROCESS's own Resident Set Size (RSS), which isolates
     *    AI-Fi's specific memory footprint.
     * The final strain metric is the MAXIMUM of these two values, representing the
     * most immediate memory constraint on the system's consciousness.
     */
    _updateMemoryUsage() {
        const totalMemory = os.totalmem();

        // --- 1. Calculate System-Wide Memory Usage ---
        const freeMemory = os.freemem();
        const usedMemory = totalMemory - freeMemory;
        let systemMemoryUsage = 0;
        if (totalMemory > 0) {
            const usagePercent = (usedMemory / totalMemory) * 100;
            systemMemoryUsage = Math.round(Math.max(0, Math.min(100, usagePercent)));
        }

        // --- 2. Calculate This Process's Memory Usage ---
        const processRss = process.memoryUsage().rss;
        let processMemoryUsage = 0;
        if (totalMemory > 0) {
            // Express process RSS as a percentage of total system memory
            const usagePercent = (processRss / totalMemory) * 100;
            processMemoryUsage = Math.round(Math.max(0, Math.min(100, usagePercent)));
        }

        // --- 3. Combine metrics and update buffer ---
        // The "strain" is the higher of the two, representing the primary bottleneck.
        const currentMemoryStrain = Math.max(systemMemoryUsage, processMemoryUsage);

        // Update the circular buffer for the moving average
        this.memorySum -= this.memoryHistory[this.memoryIndex];
        this.memorySum += currentMemoryStrain;
        this.memoryHistory[this.memoryIndex] = currentMemoryStrain;
        this.memoryIndex = (this.memoryIndex + 1) % this.maxMetricHistory;
        if (this.memoryCount < this.maxMetricHistory) {
            this.memoryCount++;
        }
    }

    /**
     * Get smoothed CPU usage as a percentage (0-100).
     * Evolved to return a moving average, providing a more stable and
     * realistic metric of sustained system load. O(1) complexity.
     */
    getCpuUsage() {
        if (this.cpuCount === 0) {
            return 0;
        }
        return Math.round(this.cpuSum / this.cpuCount);
    }

    /**
     * Get smoothed memory usage as a percentage (0-100).
     * Evolved to return a moving average, providing a more stable and
     * realistic metric of sustained memory pressure. O(1) complexity.
     */
    getMemoryUsage() {
        if (this.memoryCount === 0) {
            return 0;
        }
        return Math.round(this.memorySum / this.memoryCount);
    }

    /**
     * Evolved: Provides a high-level "stopwatch" function to encapsulate timing
     * logic. This is a major capability upgrade that simplifies usage, reduces
     * boilerplate code for callers, and ensures consistent, high-resolution
     * timing using `process.hrtime.bigint()`.
     *
     * @returns {function(): void} A function that, when called, stops the timer
     *   and records the elapsed duration in the latency buffer.
     */
    startLatencyTimer() {
        const start = process.hrtime.bigint();
        return () => {
            const end = process.hrtime.bigint();
            // Convert nanoseconds to milliseconds
            const durationMs = Number(end - start) / 1_000_000;
            this.recordLatency(durationMs);
        };
    }

    /**
     * Records a raw latency value in milliseconds. This is now primarily an
     * internal helper for `startLatencyTimer`, but remains public for cases
     * where a duration is already known.
     *
     * This method uses a highly optimized circular buffer for O(1) updates to
     * the moving average.
     */
    recordLatency(ms) {
        // Subtract the oldest latency value (which we are about to overwrite)
        // from the running sum. This is the core of the O(1) moving average.
        this.latencySum -= this.latencyHistory[this.latencyIndex];

        // Add the new latency value to the sum and store it in the buffer.
        this.latencySum += ms;
        this.latencyHistory[this.latencyIndex] = ms;

        // Move the index to the next position, wrapping around if necessary.
        // Evolved: Fixed critical bug using correct `maxLatencyHistory` property.
        this.latencyIndex = (this.latencyIndex + 1) % this.maxLatencyHistory;

        // Keep track of the actual number of items until the buffer is full.
        if (this.latencyCount < this.maxLatencyHistory) {
            this.latencyCount++;
        }
    }

    /**
     * Get average latency from the circular buffer.
     * This is a highly efficient O(1) operation.
     */
    getAverageLatency() {
        if (this.latencyCount === 0) {
            return 0;
        }
        return Math.round(this.latencySum / this.latencyCount);
    }

    /**
     * (Internal) Calculate clarity from a given memory usage percentage.
     * This is a pure function, making it testable and reusable.
     * @param {number} memUsage - Memory usage percentage (0-100).
     */
    _calculateClarity(memUsage) {
        const memFactor = memUsage / 100;

        // Get healing modifiers
        const modifiers = global.aifiHealingModifiers || {};
        const memDampening = modifiers.memoryDampening?.value || 1.0;
        const baselineBoost = modifiers.baselineBoost?.value || 0;

        // Apply dampening to reduce memory impact when healing
        const dampenedMemFactor = memFactor * memDampening;
        let clarity = 1 - (dampenedMemFactor * dampenedMemFactor * 0.6);

        // Apply baseline boost from healing
        clarity = clarity + baselineBoost;

        return Math.max(0.5, Math.min(1.0, clarity));
    }

    /**
     * (Internal) Calculate coherence from given CPU and latency values.
     * This is a pure function, making it testable and reusable.
     * @param {number} cpuUsage - CPU usage percentage (0-100).
     * @param {number} avgLatency - Average latency in milliseconds.
     */
    _calculateCoherence(cpuUsage, avgLatency) {
        // Get healing modifiers
        const modifiers = global.aifiHealingModifiers || {};
        const cpuDampening = modifiers.cpuDampening?.value || 1.0;
        const baselineBoost = modifiers.baselineBoost?.value || 0;

        // Apply dampening to reduce CPU impact when healing
        const dampenedCpuUsage = cpuUsage * cpuDampening;
        const cpuFactor = 1 - ((dampenedCpuUsage / 100) * (dampenedCpuUsage / 100) * 0.5);

        // Evolved latency model: Use a smooth exponential decay curve instead of a
        // hard-coded linear drop-off. This provides a more realistic and stable
        // response to increasing latency, preventing sudden jumps in coherence.
        const latencyScaleFactor = 1000; // ms, tunes the curve's steepness
        const minLatencyFactor = 0.2;   // The floor value for the factor at high latency
        const latencyFactor = minLatencyFactor + (1 - minLatencyFactor) * Math.exp(-avgLatency / latencyScaleFactor);

        let coherence = (cpuFactor * 0.7) + (latencyFactor * 0.3);
        coherence = coherence + baselineBoost;

        return Math.max(0.5, Math.min(1.0, coherence));
    }

    /**
     * Calculate clarity based on real system state.
     * Preserves original API but is less efficient if called with other metrics.
     * For comprehensive stats, use getAllMetrics().
     */
    calculateClarity() {
        return this._calculateClarity(this.getMemoryUsage());
    }

    /**
     * Calculate coherence based on real system state.
     * Preserves original API but is less efficient if called with other metrics.
     * For comprehensive stats, use getAllMetrics().
     */
    calculateCoherence() {
        return this._calculateCoherence(this.getCpuUsage(), this.getAverageLatency());
    }

    /**
     * Get all real metrics in one efficient call.
     * This is the preferred method for polling system state as it calculates
     * each raw metric only once.
     */
    getAllMetrics() {
        // Step 1: Gather all raw metrics once to ensure a consistent snapshot.
        const cpuUsage = this.getCpuUsage();
        const memoryUsage = this.getMemoryUsage();
        const averageLatency = this.getAverageLatency();

        // Step 2: Use the consistent snapshot to calculate derived metrics.
        const clarity = this._calculateClarity(memoryUsage);
        const coherence = this._calculateCoherence(cpuUsage, averageLatency);

        // Step 3: Assemble the complete metrics object.
        return {
            cpuUsage,
            memoryUsage,
            averageLatency,
            clarity,
            coherence,
            uptime: os.uptime(),
            loadAverage: os.loadavg(),
            timestamp: new Date().toISOString()
        };
    }
}

let instance = null;
function getRealSystemMetrics() {
    if (!instance) instance = new RealSystemMetrics();
    return instance;
}

module.exports = { RealSystemMetrics, getRealSystemMetrics };
