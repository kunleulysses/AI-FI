/**
 * Mock Optimizer for predictive analysis
 * Replaces missing native module to prevent startup crash
 */

module.exports = {
    async createAnalysisContext(data) {
        console.log('[MockOptimizer] Creating analysis context');
        return 1;
    },

    async runCancellableAnalysis(handle, scenarios, onProgress, abortSignal) {
        if (abortSignal?.aborted) return null;

        const results = {};
        let completed = 0;

        for (const scenario of scenarios) {
            if (abortSignal?.aborted) throw new Error('Aborted');

            // Simulate heavy math
            await new Promise(r => setTimeout(r, 10));

            const result = {
                projectedRevenue: 1500 + (Math.random() * 500),
                confidence: 0.85,
                trendValue: 0.5,
                predictionInterval: { lower: 1400, upper: 1700 }
            };

            results[scenario.id] = result;
            completed++;

            if (onProgress) {
                onProgress({
                    scenarioId: scenario.id,
                    result: result,
                    progress: completed / scenarios.length
                });
            }
        }
        return results;
    },

    async updateAnalysisContext(handle, newData) {
        return true;
    },

    async releaseAnalysisContext(handle) {
        return true;
    }
};
