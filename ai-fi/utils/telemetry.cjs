/**
 * AI-Fi Telemetry System
 * Tracks metrics for observability and health monitoring.
 */

const metrics = {
    scans: {
        total: 0,
        success: 0,
        failed: 0,
        avgDurationMs: 0
    },
    errors: {},
    apiRequests: {
        total: 0,
        byEndpoint: {}
    }
};

const Telemetry = {
    /**
     * Record a diagnostic scan result
     * @param {number} durationMs 
     * @param {boolean} success 
     * @param {string} [errorType] 
     */
    recordScan(durationMs, success, errorType) {
        metrics.scans.total++;
        if (success) {
            metrics.scans.success++;
            // Simple moving average for duration
            metrics.scans.avgDurationMs = (metrics.scans.avgDurationMs * (metrics.scans.success - 1) + durationMs) / metrics.scans.success;
        } else {
            metrics.scans.failed++;
            if (errorType) {
                metrics.errors[errorType] = (metrics.errors[errorType] || 0) + 1;
            }
        }
    },

    /**
     * Record an API request
     * @param {string} endpoint 
     * @param {number} statusCode 
     */
    recordRequest(endpoint, statusCode) {
        metrics.apiRequests.total++;
        const key = `${endpoint}:${statusCode}`;
        metrics.apiRequests.byEndpoint[key] = (metrics.apiRequests.byEndpoint[key] || 0) + 1;
    },

    /**
     * Get current snapshot of metrics
     */
    getSnapshot() {
        return {
            ...metrics,
            timestamp: new Date().toISOString(),
            uptime: process.uptime()
        };
    }
};

module.exports = Telemetry;
