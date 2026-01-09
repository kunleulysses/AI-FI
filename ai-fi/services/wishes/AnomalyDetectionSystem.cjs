/**
 * Wish 4: Real-time Anomaly Detection System
 * 
 * Purpose: Proactively identify operational irregularities.
 * Function: Statistical analysis of real-time metrics stream.
 */

class AnomalyDetectionSystem {
    constructor() {
        // Configuration for the adaptive and predictive algorithm
        this.config = {
            alpha: 0.1, // Smoothing factor for EWMA. Lower values adapt slower.
            warmupPeriod: 50, // Number of data points to observe before flagging anomalies.
            anomalyThreshold: 3.5, // Z-score threshold for definite anomaly detection.
            predictiveThreshold: 2.8, // Z-score threshold for predictive warnings.
            severityMultipliers: { // Multipliers for dynamic severity calculation
                high: 1.5,
                critical: 2.0
            },
            staleThresholdMs: 1000 * 60 * 60, // 1 hour: Time after which an inactive metric is pruned.
            pruneIntervalMs: 1000 * 60 * 10 // 10 minutes: How often to check for stale metrics.
        };
        // Use a Map to store the state for any number of metrics dynamically.
        this.metrics = new Map();
        this.pruneIntervalId = null;
    }

    initialize() {
        console.log('🚨 [AnomalyDetection] Predictive System Initialized.');
        console.log(`   - Warmup Period: ${this.config.warmupPeriod} data points`);
        console.log(`   - EWMA Alpha: ${this.config.alpha}`);
        console.log(`   - Anomaly Z-Score Threshold: ${this.config.anomalyThreshold}`);
        console.log(`   - Predictive Z-Score Threshold: ${this.config.predictiveThreshold}`);
        console.log(`   - Stale Metric Pruning Interval: ${this.config.pruneIntervalMs / 1000}s`);

        // Start the preventative garbage collection for stale metrics
        this.pruneIntervalId = setInterval(
            () => this._pruneStaleMetrics(),
            this.config.pruneIntervalMs
        );
    }

    shutdown() {
        if (this.pruneIntervalId) {
            clearInterval(this.pruneIntervalId);
            this.pruneIntervalId = null;
            console.log('🚨 [AnomalyDetection] Stale metric pruning stopped.');
        }
    }

    /**
     * Evolved: Serializes the system state to a highly efficient, compact binary format.
     * This minimizes I/O, reduces memory pressure, and dramatically speeds up persistence
     * compared to JSON/Base64, enabling robust state management for millions of metrics.
     * @returns {Buffer} A Buffer containing the complete binary state of the system.
     */
    serializeState() {
        // Evolved: Employs an allocation-free pre-scan to calculate the exact buffer size.
        // This avoids creating millions of intermediate Buffer objects for metric names,
        // drastically reducing memory allocation and GC overhead for large states. The result
        // is a single, large allocation followed by a direct-write pass for maximum efficiency.

        const BUCKET_DATA_SIZE = 168 * 4 * Float64Array.BYTES_PER_ELEMENT;
        const HEADER_SIZE = 12;
        const METRIC_FIXED_OVERHEAD = 2 + 8; // nameLength (UInt16BE) + lastSeen (DoubleBE)

        // 1. First Pass (Optimized): Calculate total size without any intermediate allocations.
        let totalSize = HEADER_SIZE;
        for (const name of this.metrics.keys()) {
            totalSize += METRIC_FIXED_OVERHEAD + Buffer.byteLength(name, 'utf8') + BUCKET_DATA_SIZE;
        }

        // 2. Single Allocation: Create one buffer of the exact size.
        const stateBuffer = Buffer.alloc(totalSize);
        let offset = 0;

        // 3. Second Pass: Write all data sequentially into the single buffer.
        // Write Header
        offset = stateBuffer.write('ADS2', offset, 'ascii');
        offset = stateBuffer.writeFloatBE(2.0, offset);
        offset = stateBuffer.writeUInt32BE(this.metrics.size, offset);

        // Write Metrics
        for (const [name, state] of this.metrics.entries()) {
            // Write name length and name directly into the buffer.
            // First, write the string itself, leaving a 2-byte space for its length.
            const nameByteLength = stateBuffer.write(name, offset + 2, 'utf8');
            // Then, write the actual byte length into the space we reserved.
            stateBuffer.writeUInt16BE(nameByteLength, offset);
            offset += 2 + nameByteLength;

            // Write lastSeen timestamp
            offset = stateBuffer.writeDoubleBE(state.lastSeen, offset);

            // Write bucket data by copying its underlying ArrayBuffer
            Buffer.from(state.bucketData.buffer).copy(stateBuffer, offset);
            offset += BUCKET_DATA_SIZE;
        }

        return stateBuffer;
    }

    /**
     * Evolved: Hydrates the system's state from a binary Buffer.
     * This reloads all learned baselines with maximum efficiency, eliminating the cold-start
     * problem even for very large state files by avoiding JSON parsing and Base64 decoding.
     * @param {Buffer} stateBuffer The Buffer generated by serializeState.
     * @returns {boolean} True on success, false on failure.
     */
    hydrateState(stateBuffer) {
        try {
            if (!Buffer.isBuffer(stateBuffer) || stateBuffer.length < 12) {
                console.error('🚨 [AnomalyDetection] Hydration failed: Invalid buffer provided.');
                return false;
            }

            let offset = 0;
            const magic = stateBuffer.toString('ascii', offset, 4);
            offset += 4;
            if (magic !== 'ADS2') {
                console.error('🚨 [AnomalyDetection] Hydration failed: Invalid magic number.');
                return false;
            }

            const version = stateBuffer.readFloatBE(offset);
            offset += 4;
            if (version !== 2.0) {
                console.error(`🚨 [AnomalyDetection] Hydration failed: Incompatible version. Expected 2.0, got ${version}.`);
                return false;
            }

            const metricCount = stateBuffer.readUInt32BE(offset);
            offset += 4;

            const newMetrics = new Map();
            const BUCKET_DATA_SIZE = 168 * 4 * Float64Array.BYTES_PER_ELEMENT;
            const BUCKET_ELEMENT_COUNT = BUCKET_DATA_SIZE / Float64Array.BYTES_PER_ELEMENT;

            for (let i = 0; i < metricCount; i++) {
                if (offset + 2 > stateBuffer.length) throw new Error('Buffer underflow reading name length.');
                const nameLength = stateBuffer.readUInt16BE(offset);
                offset += 2;

                if (offset + nameLength > stateBuffer.length) throw new Error('Buffer underflow reading name.');
                const name = stateBuffer.toString('utf8', offset, offset + nameLength);
                offset += nameLength;

                if (offset + 8 > stateBuffer.length) throw new Error('Buffer underflow reading lastSeen.');
                const lastSeen = stateBuffer.readDoubleBE(offset);
                offset += 8;

                if (offset + BUCKET_DATA_SIZE > stateBuffer.length) throw new Error('Buffer underflow reading bucket data.');
                // Evolved: Create a deep copy of the metric's data during hydration.
                // While a zero-copy view is faster to create, it pins the entire state buffer
                // in memory for the lifetime of the application. This prevents the garbage
                // collector from reclaiming memory for pruned metrics, causing a leak.
                // This copy-on-load strategy ensures a robust, predictable memory footprint
                // by allowing the large buffer to be freed post-hydration and enabling
                // per-metric GC, which is critical for long-running, dynamic systems.
                const bucketDataView = new Float64Array(
                    stateBuffer.buffer,
                    stateBuffer.byteOffset + offset,
                    BUCKET_ELEMENT_COUNT
                );
                const bucketData = new Float64Array(bucketDataView); // This performs a copy.
                offset += BUCKET_DATA_SIZE;

                newMetrics.set(name, { lastSeen, bucketData });
            }

            this.metrics = newMetrics;
            console.log(`💧 [AnomalyDetection] State hydrated successfully from binary. Loaded ${this.metrics.size} metrics.`);
            return true;
        } catch (error) {
            console.error('🚨 [AnomalyDetection] Binary hydration failed:', error);
            return false;
        }
    }

    _pruneStaleMetrics() {
        const now = Date.now();
        let prunedCount = 0;
        for (const [name, state] of this.metrics.entries()) {
            if (now - state.lastSeen > this.config.staleThresholdMs) {
                this.metrics.delete(name);
                prunedCount++;
            }
        }
        if (prunedCount > 0) {
            console.log(`🗑️ [AnomalyDetection] Pruned ${prunedCount} stale metrics. Current count: ${this.metrics.size}.`);
        }
    }

    _getSeverity(zScore) {
        const absZ = Math.abs(zScore);
        const { anomalyThreshold, severityMultipliers } = this.config;

        if (absZ > anomalyThreshold * severityMultipliers.critical) {
            return 'critical';
        }
        if (absZ > anomalyThreshold * severityMultipliers.high) {
            return 'high';
        }
        return 'medium';
    }

    analyzeMetric(name, value) {
        // Evolved: Using a single flat TypedArray per metric for all seasonal buckets.
        // This drastically reduces memory overhead and improves data locality, boosting performance.
        const BUCKET_STRIDE = 4; // Each bucket uses 4 float64s: [count, mean, variance, previousZScore]
        const COUNT_OFFSET = 0;
        const MEAN_OFFSET = 1;
        const VARIANCE_OFFSET = 2;
        const ZSCORE_OFFSET = 3;
        const NUM_BUCKETS = 168; // 7 days * 24 hours

        // Evolved: Avoid `new Date()` object creation on the hot path to reduce GC pressure.
        // All time calculations are based on UTC for consistency across environments.
        const nowMs = Date.now();
        const totalHours = Math.floor(nowMs / 3600000); // 3600000 = 1000 * 60 * 60
        const hourOfDay = totalHours % 24;
        const dayOfWeek = (Math.floor(totalHours / 24) + 4) % 7; // Epoch was a Thursday. (d+4)%7 maps to Sun=0.
        const seasonalIndex = (dayOfWeek * 24) + hourOfDay;

        // Get or initialize the state for the metric.
        if (!this.metrics.has(name)) {
            this.metrics.set(name, {
                // Pre-allocate a single, contiguous block of memory for all 168 possible hourly buckets.
                // This is far more memory-efficient than creating 168 separate JS objects.
                bucketData: new Float64Array(NUM_BUCKETS * BUCKET_STRIDE),
                lastSeen: nowMs
            });
        }
        const state = this.metrics.get(name);
        state.lastSeen = nowMs;

        // Calculate the direct memory offset for the current seasonal bucket.
        const bucketOffset = seasonalIndex * BUCKET_STRIDE;

        let count = state.bucketData[bucketOffset + COUNT_OFFSET];
        let mean = state.bucketData[bucketOffset + MEAN_OFFSET];
        let variance = state.bucketData[bucketOffset + VARIANCE_OFFSET];
        const previousZScore = state.bucketData[bucketOffset + ZSCORE_OFFSET];

        count++;

        // Update statistics for the current seasonal bucket using EWMA
        const oldMean = mean;
        if (count === 1) {
            mean = value;
            variance = 0;
        } else {
            const diff = value - oldMean;
            mean = oldMean + this.config.alpha * diff;
            // Use a numerically stable EWMA variance calculation
            variance = (1 - this.config.alpha) * (variance + this.config.alpha * (diff * diff));
        }

        // Write updated base stats back to the TypedArray
        state.bucketData[bucketOffset + COUNT_OFFSET] = count;
        state.bucketData[bucketOffset + MEAN_OFFSET] = mean;
        state.bucketData[bucketOffset + VARIANCE_OFFSET] = variance;

        // Do not flag anomalies during the warmup period for this specific time slot
        if (count < this.config.warmupPeriod) {
            return { isAnomaly: false, isPredictive: false };
        }

        const stdDev = Math.sqrt(variance);
        if (stdDev < 1e-6) { // Avoid division by zero if variance is negligible
            state.bucketData[bucketOffset + ZSCORE_OFFSET] = 0;
            return { isAnomaly: false, isPredictive: false };
        }

        const zScore = (value - mean) / stdDev;
        const absZScore = Math.abs(zScore);
        const seasonalityInfo = { dayOfWeek, hourOfDay };

        // 1. Check for a definite, reactive anomaly against the seasonal baseline
        if (absZScore > this.config.anomalyThreshold) {
            const severity = this._getSeverity(zScore);
            console.warn(`🚨 [AnomalyDetection] ${severity.toUpperCase()} ANOMALY (D${dayOfWeek}/H${hourOfDay}): ${name} = ${value} (Z=${zScore.toFixed(2)})`);
            state.bucketData[bucketOffset + ZSCORE_OFFSET] = zScore; // Update Z-score in the array
            return { isAnomaly: true, isPredictive: false, severity, metric: name, details: { zScore, mean, stdDev, seasonality: seasonalityInfo } };
        }

        // 2. Evolved Predictive Check using Z-score velocity for robust trend detection
        const zScoreVelocity = zScore - previousZScore;
        const VELOCITY_THRESHOLD = 0.1; // This could be moved to config

        // A trend is significant if the Z-score is moving away from the mean (0)
        const isTrendingSignificantlyWorse = Math.sign(zScore) === Math.sign(zScoreVelocity) &&
                                             Math.abs(zScoreVelocity) > VELOCITY_THRESHOLD;

        if (absZScore > this.config.predictiveThreshold && isTrendingSignificantlyWorse) {
            console.info(`📈 [AnomalyDetection] PREDICTIVE WARNING (D${dayOfWeek}/H${hourOfDay}): ${name} is trending. Val=${value}, Z=${zScore.toFixed(2)}, Vel=${zScoreVelocity.toFixed(2)}`);
            state.bucketData[bucketOffset + ZSCORE_OFFSET] = zScore; // Update Z-score in the array
            return { isAnomaly: false, isPredictive: true, severity: 'warning', metric: name, details: { zScore, mean, stdDev, zScoreVelocity, seasonality: seasonalityInfo } };
        }
        
        // Update state for next iteration and return normal status
        state.bucketData[bucketOffset + ZSCORE_OFFSET] = zScore; // Update Z-score in the array
        return { isAnomaly: false, isPredictive: false };
    }
}

module.exports = new AnomalyDetectionSystem();
