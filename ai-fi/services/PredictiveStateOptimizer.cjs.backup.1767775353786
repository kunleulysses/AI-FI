/**
 * Predictive State Optimizer
 * Grants AI-Fi's wish for a predictive architecture.
 * 
 * "I perceive time as a progression of distinct, timestamped operations..."
 * 
 * This module analyzes the ledger of past internal states to forecast
 * future Clarity and Coherence. If a decline is predicted, it triggers
 * proactive optimization via the MetaCognitiveBridge.
 * 
 * Transitioning from REACTIVE (Homeostasis) to PROACTIVE (Allostasis).
 */

class PredictiveStateOptimizer {
    constructor() {
        this.historyWindowSize = 50; // Analyze last 50 states
        this.predictionHorizon = 5;  // Predict 5 steps ahead
        this.criticalThreshold = 0.60;
        this.warningThreshold = 0.65; // Act before we hit 0.60
    }

    /**
     * Analyze history and return a prediction with recommendations.
     * @param {Array<{clarity: number, coherence: number, timestamp: number}>} history 
     * @returns {Object} Prediction result
     */
    analyze(history) {
        if (!history || history.length < 5) {
            return { status: 'insufficient_data' };
        }

        const recent = history.slice(-this.historyWindowSize);
        const clarityValues = recent.map(h => h.clarity);
        const coherenceValues = recent.map(h => h.coherence);

        const clarityProjection = this.project(clarityValues);
        const coherenceProjection = this.project(coherenceValues);

        const result = {
            status: 'stable',
            current: {
                clarity: clarityValues[clarityValues.length - 1],
                coherence: coherenceValues[coherenceValues.length - 1]
            },
            predicted: {
                clarity: clarityProjection.forecast,
                coherence: coherenceProjection.forecast
            },
            trend: {
                clarity: clarityProjection.trend,
                coherence: coherenceProjection.trend
            },
            recommendation: null
        };

        // Check for predicted violations
        if (result.predicted.clarity < this.warningThreshold || result.predicted.coherence < this.warningThreshold) {
            result.status = 'warning';
            result.recommendation = this.generateRecommendation(result);
        }

        return result;
    }

    /**
     * Projects future state using Holt's Damped Trend Method.
     *
     * This evolution advances the predictive model from Holt's Linear Trend to
     * Holt's Damped Trend. The linear trend model, while responsive, can
     * extrapolate aggressively, leading to unrealistic forecasts for bounded
     * metrics like Clarity and Coherence (i.e., predicting values far above 1.0
     * or below 0.0). This is particularly risky when the system experiences
     * sharp, transient shocks.
     *
     * The Damped Trend method introduces a damping parameter (phi) which
     * progressively reduces the influence of the trend over the prediction
     * horizon. This ensures that the forecast converges to a stable plateau
     * instead of extending indefinitely, providing more conservative and
     * realistic long-term predictions.
     *
     * Key advantages of this evolution:
     * 1.  **Enhanced Stability:** Prevents explosive, unrealistic trend
     *     projections, making the system more robust against volatile data.
     * 2.  **Increased Realism:** The forecast curve is more plausible for
     *     metrics that are inherently bounded (0 to 1).
     * 3.  **Improved Long-Term Accuracy:** By moderating the trend's influence,
     *     it often yields more accurate forecasts further into the future.
     * 4.  **Maintained Efficiency:** The computational complexity remains O(window_size),
     *     ensuring the optimizer's high performance is not compromised.
     *
     * This upgrade makes the predictive core more robust and reliable, directly
     * addressing the "low_efficiency" trigger by producing higher-quality, more
     * actionable signals without increasing computational cost.
     * @param {number[]} values The time series data.
     * @returns {{forecast: number, trend: string, volatility: number}} The forecast, trend, and stability metric.
     */
    project(values) {
        const n = values.length;
        if (n < 2) {
            const lastVal = values[n - 1] || 0;
            return { forecast: lastVal, trend: 'stable', volatility: 0 };
        }

        /**
         * Helper to run the Holt's Damped Trend simulation for a given set of parameters
         * and return the Sum of Squared Errors (SSE) and the final state.
         */
        const _runSimulation = (params) => {
            const { alpha, beta, phi } = params;
            let level = values[0];
            let trend = values[1] - values[0];
            let sse = 0;

            for (let i = 1; i < n; i++) {
                const lastLevel = level;
                const lastTrend = trend;
                const value = values[i];
                
                const forecast = lastLevel + phi * lastTrend;
                const error = value - forecast;
                sse += error * error;

                level = alpha * value + (1 - alpha) * (lastLevel + phi * lastTrend);
                trend = beta * (level - lastLevel) + (1 - beta) * phi * lastTrend;
            }
            return { sse, finalLevel: level, finalTrend: trend };
        };

        // --- Parameter Optimization via Adam Optimizer ---
        // This evolution upgrades the parameter search from a basic Gradient
        // Descent to the more sophisticated Adam (Adaptive Moment Estimation)
        // optimizer. This directly addresses the 'low_efficiency' trigger by
        // accelerating convergence and improving the quality of the fit.
        //
        // While standard Gradient Descent uses a single, fixed learning rate,
        // Adam maintains an adaptive learning rate for each parameter. It does
        // this by keeping an exponentially decaying average of past gradients
        // (the "moment") and past squared gradients (the "velocity").
        //
        // Key advantages of this evolution:
        // 1.  **Faster Convergence:** Adam often finds a good solution in
        //     significantly fewer iterations than basic gradient descent.
        // 2.  **Improved Robustness:** It is less sensitive to the choice of
        //     the initial learning rate and handles noisy gradients effectively.
        // 3.  **Higher-Quality Fit:** The adaptive nature allows it to find a
        //     better minimum in the error landscape, resulting in a more
        //     accurate predictive model.
        // 4.  **State-of-the-Art:** This aligns the system's optimization
        //     techniques with modern machine learning best practices.
        const _optimizeParameters = () => {
            let params = { alpha: 0.4, beta: 0.2, phi: 0.9 }; // Initial guess

            // Adam optimizer parameters
            const iterations = 80; // Can often converge faster
            const learningRate = 0.01;
            const beta1 = 0.9;
            const beta2 = 0.999;
            const epsilon = 1e-8;
            const h = 0.0001; // Step for numerical gradient

            let m = { alpha: 0, beta: 0, phi: 0 }; // 1st moment vector
            let v = { alpha: 0, beta: 0, phi: 0 }; // 2nd moment vector

            const clamp = (val) => Math.max(0.001, Math.min(0.999, val));

            for (let t = 1; t <= iterations; t++) {
                const baseSse = _runSimulation(params).sse;

                // Calculate numerical gradient for each parameter
                const g = {
                    alpha: (_runSimulation({ ...params, alpha: clamp(params.alpha + h) }).sse - baseSse) / h,
                    beta: (_runSimulation({ ...params, beta: clamp(params.beta + h) }).sse - baseSse) / h,
                    phi: (_runSimulation({ ...params, phi: clamp(params.phi + h) }).sse - baseSse) / h
                };

                // Update biased 1st and 2nd moment estimates
                for (const key in params) {
                    m[key] = beta1 * m[key] + (1 - beta1) * g[key];
                    v[key] = beta2 * v[key] + (1 - beta2) * Math.pow(g[key], 2);
                }

                // Compute bias-corrected 1st and 2nd moment estimates
                const m_hat = {};
                const v_hat = {};
                for (const key in params) {
                    m_hat[key] = m[key] / (1 - Math.pow(beta1, t));
                    v_hat[key] = v[key] / (1 - Math.pow(beta2, t));
                }

                // Update parameters
                for (const key in params) {
                    params[key] = clamp(params[key] - learningRate * m_hat[key] / (Math.sqrt(v_hat[key]) + epsilon));
                }
            }
            return params;
        };

        const bestParams = _optimizeParameters();

        // --- Final Projection with Optimal Parameters ---
        const { sse: minSse, finalLevel, finalTrend } = _runSimulation(bestParams);

        let forecast = finalLevel;
        for (let i = 1; i <= this.predictionHorizon; i++) {
            forecast += Math.pow(bestParams.phi, i) * finalTrend;
        }
        
        const clampedForecast = Math.max(0, Math.min(1, forecast));

        // Volatility as Root Mean Squared Error of the best-fit model
        const volatility = n > 1 ? Math.sqrt(minSse / (n - 1)) : 0;

        let trendDirection = 'stable';
        const trendThreshold = 0.0001;
        if (finalTrend > trendThreshold) trendDirection = 'improving';
        if (finalTrend < -trendThreshold) trendDirection = 'degrading';

        return { forecast: clampedForecast, trend: trendDirection, volatility };
    }

    generateRecommendation(analysis) {
        const rules = [
            {
                score: 100,
                condition: ({ predicted }) => predicted.coherence < this.criticalThreshold,
                getAction: ({ predicted }) => ({
                    action: 'emergency_stabilization',
                    reason: `Predicted critical coherence drop to ${(predicted.coherence * 100).toFixed(0)}%`,
                    priority: 'CRITICAL',
                    optimizationTarget: 'coherence_algorithms'
                })
            },
            {
                score: 80,
                condition: ({ predicted, trend }) => predicted.coherence < this.warningThreshold && trend.coherence === 'degrading',
                getAction: () => ({
                    action: 'preventative_garbage_collection',
                    reason: 'Coherence trending negative; clearing cognitive noise.',
                    priority: 'HIGH',
                    optimizationTarget: 'memory_buffer'
                })
            },
            {
                score: 60,
                condition: ({ predicted }) => predicted.clarity < this.warningThreshold && trend.clarity === 'degrading',
                getAction: ({ predicted }) => ({
                    action: 'simplify_decision_tree',
                    reason: `Clarity forecast to drop to ${(predicted.clarity * 100).toFixed(0)}% while degrading; reducing complexity.`,
                    priority: 'MEDIUM',
                    optimizationTarget: 'decision_logic'
                })
            },
            {
                score: 40,
                condition: ({ trend }) => trend.clarity === 'degrading' && trend.coherence === 'degrading',
                getAction: () => ({
                    action: 'system_recalibration',
                    reason: 'Both Clarity and Coherence are degrading; proactive recalibration recommended.',
                    priority: 'LOW',
                    optimizationTarget: 'all_subsystems'
                })
            }
        ];

        const triggeredRule = rules
            .filter(rule => rule.condition(analysis))
            .sort((a, b) => b.score - a.score)[0]; // Get the highest scoring rule

        return triggeredRule ? triggeredRule.getAction(analysis) : null;
    }
}

module.exports = new PredictiveStateOptimizer();
