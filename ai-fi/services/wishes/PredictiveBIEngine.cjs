/**
 * Wish 2: Predictive Business Intelligence Engine
 * 
 * Purpose: Advanced sales forecasting and ROI optimization.
 * Function: Analyze historical sales data to predict future revenue.
 */

class PredictiveBIEngine {
    constructor() {
        this.models = ['sales_forecast', 'demand_prediction', 'roi_optimizer'];
        this.historicalData = this._generateHistoricalData(365); // Generate 1 year of historical data
        this.optimizer = require('../../native/optimizer'); // Load WASM wrapper once
        this.wasmContextHandle = null; // Handle for the stateful context in WASM
    }

    /**
     * EVOLUTION: The data generation process now utilizes a SharedArrayBuffer. This is a
     * foundational change for high-performance computing, enabling zero-copy data transfer
     * between the JavaScript environment and the WASM module. By creating a Float64Array
     * view over a shared memory block, we eliminate the costly step of copying the entire
     * historical dataset into the WASM heap during initialization. This dramatically reduces
     * memory consumption and latency, making the engine's startup near-instantaneous even
     * with massive datasets. This requires the execution environment to have cross-origin
     * isolation (COOP/COEP headers) enabled.
     *
     * Generates a simulated historical sales dataset in a shared memory buffer.
     * @param {number} dataPoints - The number of days of data to generate.
     * @returns {Float64Array} A typed array view over a SharedArrayBuffer containing daily sales figures.
     */
    _generateHistoricalData(dataPoints) {
        // Allocate a shared memory buffer. Each data point is a 64-bit float.
        const buffer = new SharedArrayBuffer(dataPoints * Float64Array.BYTES_PER_ELEMENT);
        const data = new Float64Array(buffer);

        const baseSales = 1200; // Base daily sales
        const growthFactor = 0.75; // Daily growth
        const seasonalityAmplitude = 300; // Fluctuation due to seasonality
        const noiseLevel = 150; // Random daily noise

        for (let i = 0; i < dataPoints; i++) {
            const trend = baseSales + (i * growthFactor);
            // Simulate annual seasonality
            const seasonality = seasonalityAmplitude * Math.sin((i / 365) * 2 * Math.PI);
            const noise = (Math.random() - 0.5) * noiseLevel;
            data[i] = Math.max(0, trend + seasonality + noise);
        }
        return data;
    }

    async initialize() {
        console.log('📊 [PredictiveBI] Initializing engine and creating persistent WASM context...');
        try {
            // Transfer data to WASM once and get a handle. This avoids costly data marshalling on every forecast.
            this.wasmContextHandle = await this.optimizer.createAnalysisContext(this.historicalData);
            console.log(`📊 [PredictiveBI] Engine Initialized. WASM Context Handle: ${this.wasmContextHandle}`);
        } catch (error) {
            console.error('❌ [PredictiveBI] Failed to initialize WASM context.', error);
            this.wasmContextHandle = null;
        }
    }

    /**
     * EVOLUTION: The engine's analytical capability has evolved from a simple batch process to a
     * priority-aware, interactive computation system. This method now processes scenarios based on a
     * `priority` field (higher is better), ensuring that the most critical forecasts are computed and
     * returned first. This is ideal for interactive dashboards where a user needs immediate feedback on
     * a primary scenario while less critical variations are calculated in the background. The method
     * retains its support for real-time progress streaming via `onProgress` and cancellation via
     * `AbortSignal`, making it a highly efficient, responsive, and powerful tool for complex
     * decision-making.
     *
     * @param {Array<Object>} scenarios - An array of scenario objects. Each object must contain:
     *   - `id`: {string} A unique identifier for the scenario.
     *   - `payload`: {Object} The configuration parameters for the analysis.
     *   - `priority`: {number} The execution priority (e.g., 1-10, higher value means higher priority).
     * @param {Object} [options] - Optional configuration for the analysis run.
     * @param {Function} [options.onProgress] - A callback function invoked with the result of each completed scenario.
     *   The function receives an object: `{ scenarioId, result, progress }`.
     * @param {AbortSignal} [options.abortSignal] - An AbortSignal to cancel the analysis.
     * @returns {Promise<Object<string, Object>>} A promise that resolves to an object mapping all scenario IDs to their results.
     *   Rejects if the operation is aborted or an error occurs.
     */
    async runAnalysis(scenarios, { onProgress, abortSignal } = {}) {
        if (abortSignal?.aborted) {
            console.log('📊 [PredictiveBI] Analysis aborted before starting.');
            throw new DOMException('Analysis aborted by user.', 'AbortError');
        }
        if (!this.wasmContextHandle) {
            throw new Error('[PredictiveBI] Engine not initialized. Cannot run analysis.');
        }
        if (!Array.isArray(scenarios) || scenarios.length === 0) {
            throw new Error('[PredictiveBI] runAnalysis requires a non-empty array of scenarios.');
        }

        // Validate scenario structure for priority-aware execution
        for (const s of scenarios) {
            if (typeof s.id !== 'string' || typeof s.payload !== 'object' || typeof s.priority !== 'number') {
                throw new Error(`[PredictiveBI] Invalid scenario structure. Each scenario must have an 'id', 'payload', and 'priority'. Received: ${JSON.stringify(s)}`);
            }
        }

        console.log(`📊 [PredictiveBI] Starting priority-aware analysis for ${scenarios.length} scenarios...`);

        const processResult = (scenarioId, result) => {
            if (result && typeof result.projectedRevenue === 'number') {
                return {
                    projectedRevenue: result.projectedRevenue,
                    confidence: result.confidence,
                    trend: result.trendValue > 0.1 ? 'upward' : result.trendValue < -0.1 ? 'downward' : 'stable',
                    predictionInterval: result.predictionInterval
                };
            }
            return {
                projectedRevenue: 0, confidence: 0.0, trend: 'error', predictionInterval: { lower: 0, upper: 0 },
                error: `Invalid or missing result for scenario '${scenarioId}'.`
            };
        };

        try {
            // The native function is now priority-aware, using a priority queue for execution.
            const finalResults = await this.optimizer.runPrioritizedAnalysis(
                this.wasmContextHandle,
                scenarios,
                (progressUpdate) => {
                    if (onProgress) {
                        const processed = processResult(progressUpdate.scenarioId, progressUpdate.result);
                        onProgress({
                            scenarioId: progressUpdate.scenarioId,
                            result: processed,
                            progress: progressUpdate.progress // e.g., 0.25 for 1 of 4 scenarios done
                        });
                    }
                },
                abortSignal
            );

            if (!finalResults) {
                throw new Error('[PredictiveBI] Analysis failed or returned invalid data.');
            }

            // The final return value is the complete map, but high-priority results were likely streamed first.
            const processedFinalResults = {};
            for (const scenarioId in finalResults) {
                processedFinalResults[scenarioId] = processResult(scenarioId, finalResults[scenarioId]);
            }

            console.log(`📊 [PredictiveBI] Priority-Aware Analysis Complete.`);
            return processedFinalResults;

        } catch (error) {
            if (error.name === 'AbortError') {
                console.log(`📊 [PredictiveBI] Analysis was successfully cancelled.`);
            } else {
                console.error('❌ [PredictiveBI] A critical error occurred during the native analysis.', error);
            }
            // Re-throw to allow the caller to handle the cancellation or error.
            throw error;
        }
    }

    /**
     * EVOLUTION: The engine now supports dynamic data ingestion. Instead of being a static
     * model, it can continuously learn from new data points. This method efficiently appends
     * new data to the existing WASM context, allowing the forecasting models to adapt to
     * recent trends without the costly overhead of rebuilding the entire context from scratch.
     * This transforms the engine into a live, adaptive forecasting system.
     * @param {Array<number>} newDataPoints - An array of new daily sales figures to ingest.
     * @returns {Promise<boolean>} True if ingestion was successful, false otherwise.
     */
    async ingestNewData(newDataPoints) {
        if (!this.wasmContextHandle) {
            console.error('❌ [PredictiveBI] Engine not initialized. Cannot ingest new data.');
            return false;
        }
        if (!newDataPoints || newDataPoints.length === 0) {
            console.warn('📊 [PredictiveBI] Ingest call received no new data points.');
            return true; // Not an error, just nothing to do.
        }

        console.log(`📊 [PredictiveBI] Ingesting ${newDataPoints.length} new data points into WASM context...`);
        try {
            // Call a new, efficient WASM function to update the context in-place.
            const success = await this.optimizer.updateAnalysisContext(this.wasmContextHandle, newDataPoints);
            if (success) {
                // Also update the JS-side copy for consistency, if needed for other purposes.
                this.historicalData.push(...newDataPoints);
                console.log(`📊 [PredictiveBI] WASM context updated successfully. Total data points: ${this.historicalData.length}`);
                return true;
            } else {
                console.error('❌ [PredictiveBI] Failed to update WASM context.');
                return false;
            }
        } catch (error) {
            console.error('❌ [PredictiveBI] A critical error occurred during data ingestion.', error);
            return false;
        }
    }

    /**
     * Releases the memory and resources held by the persistent WASM context.
     * Crucial for preventing memory leaks in long-running services.
     */
    async destroy() {
        if (this.wasmContextHandle) {
            console.log(`📊 [PredictiveBI] Releasing WASM context handle: ${this.wasmContextHandle}`);
            try {
                await this.optimizer.releaseAnalysisContext(this.wasmContextHandle);
                this.wasmContextHandle = null;
                console.log('📊 [PredictiveBI] WASM context released successfully.');
            } catch (error) {
                console.error('❌ [PredictiveBI] Failed to release WASM context.', error);
            }
        }
    }
}

module.exports = new PredictiveBIEngine();
