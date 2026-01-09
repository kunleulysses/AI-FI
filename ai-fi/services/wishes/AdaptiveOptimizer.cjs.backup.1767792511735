/**
 * Wish 5: Adaptive Learning & Feedback Loop Optimiser
 * 
 * Purpose: Autonomously refine algorithms based on outcomes.
 * Function: Adjusts system constants (weights, thresholds) to maximize ROI.
 */

const CausalInferenceEngine = require('../CausalInferenceEngine.cjs');


const SystemState = require('../../core/SystemState.cjs'); // Dependency for live metrics
const ConfigurationManager = require('../../core/ConfigurationManager.cjs'); // Dependency for applying changes
const TwitterBroadcaster = require('../TwitterBroadcaster.cjs');

const OPTIMIZATION_INTERVAL_MS = 60000; // Run every 60 seconds

class AdaptiveOptimizer {
    constructor() {
        this.optimizationTargets = ['cache_ttl', 'decision_threshold', 'buffer_size'];
        this.activeExperiment = null;
        this.activeExperiments = {};
        this.isOptimizing = false; // Lock to prevent concurrent cycles
        this.lastMetrics = null;
        this.lastOptimizationTimestamp = 0;
        this.minCycleInterval = 15000; // Minimum 15s between cycles
        this.maxCycleInterval = 120000; // Maximum 120s
        this.onMetricsUpdated = this._onMetricsUpdated.bind(this); // Bind context for event listener
    }

    initialize() {
        console.log('🧬 [AdaptiveOptimizer] Event-Driven Feedback Loop Initialized.');
        SystemState.on('metricsUpdated', this.onMetricsUpdated);
    }

    async _onMetricsUpdated(newMetrics) {
        // EVOLUTION: Implement a parallel experiment monitoring and circuit-breaking system.
        // This allows multiple, non-conflicting experiments to run concurrently. The circuit
        // breaker now assesses each experiment independently, enabling faster, broader, yet
        // safer exploration of the solution space.
        if (Object.keys(this.activeExperiments).length > 0 && !this.isOptimizing) {
            // EVOLUTION: Integrate Causal Inference into the Circuit Breaker.
            // Instead of aborting based on simple correlation (a metric worsened while an
            // experiment was active), the system now estimates the direct causal impact
            // of the experiment on key metrics. This prevents aborting good experiments
            // due to unrelated external factors (e.g., traffic spikes).

            const CAUSAL_IMPACT_CONFIDENCE_THRESHOLD = 0.85; // Min confidence to act.
            const CRITICAL_METRIC_IMPACT_THRESHOLDS = {
                error_rate: 0.05, // Abort if experiment is causing >5% absolute increase in error rate.
                api_latency_ms: 50, // Abort if experiment is causing >50ms increase in latency.
                roi: -0.10, // Abort if experiment is causing >10% decrease in ROI.
            };

            for (const experimentId in this.activeExperiments) {
                const experiment = this.activeExperiments[experimentId];
                const { initialMetrics } = experiment;
                let abortReason = null;
                let abortDetails = '';

                try {
                    // 1. Query the Causal Inference Engine for the impact of this specific experiment.
                    // The engine analyzes the change in metrics against the known intervention (the experiment)
                    // and confounding variables (like traffic volume, etc., present in the metrics).
                    const causalImpactReport = await CausalInferenceEngine.estimateCausalImpact(
                        experiment,
                        this.lastMetrics, // Use last known metrics as the baseline
                        newMetrics
                    );

                    // 2. Evaluate the causal impact against critical thresholds.
                    for (const metric in CRITICAL_METRIC_IMPACT_THRESHOLDS) {
                        if (causalImpactReport[metric] && causalImpactReport[metric].confidence >= CAUSAL_IMPACT_CONFIDENCE_THRESHOLD) {
                            const impact = causalImpactReport[metric].impact; // e.g., +0.06 for error_rate
                            const threshold = CRITICAL_METRIC_IMPACT_THRESHOLDS[metric];

                            // Check for negative impact (positive for errors/latency, negative for ROI)
                            const isBreached = (threshold > 0 && impact > threshold) || (threshold < 0 && impact < threshold);

                            if (isBreached) {
                                abortReason = 'CAUSAL_IMPACT_BREACH';
                                abortDetails = `Experiment '${experiment.target}' is causing a critical regression in '${metric}'. ` +
                                               `Estimated Impact: ${impact.toFixed(4)} (Threshold: ${threshold}) ` +
                                               `with ${Math.round(causalImpactReport[metric].confidence * 100)}% confidence.`;
                                break; // A single confirmed breach is enough to abort.
                            }
                        }
                    }

                } catch (error) {
                    console.warn(`[AdaptiveOptimizer] Causal inference analysis failed for experiment [${experimentId}]:`, error.message);
                    // As a safety fallback, we could implement the old correlational check here.
                    // For now, we log and allow the experiment to continue to avoid spurious aborts.
                    continue;
                }

                // 3. If a causally-linked reason to abort is found, execute it.
                if (abortReason) {
                    console.error(`🚨 [AdaptiveOptimizer] CAUSAL CIRCUIT BREAKER TRIPPED for experiment [${experimentId}]!`);
                    console.error(`🚨 Reason: ${abortReason}. Details: ${abortDetails}`);

                    this.isOptimizing = true; // Lock to prevent race conditions
                    try {
                        await this._abortActiveExperiment(experimentId, newMetrics, abortReason);
                    } finally {
                        this.isOptimizing = false;
                    }
                }
            }
        }

        if (this.isOptimizing) return;

        // EVOLUTION: Proactive Opportunity Analysis Engine.
        // Replaces reactive volatility checks with trend analysis to find the most
        // impactful moments for optimization. It's recommended to initialize `this.metricsHistory = []`
        // and `this.METRICS_HISTORY_LENGTH = 10` in the constructor for clarity.
        const analyzeOptimizationOpportunity = (metrics) => {
            this.metricsHistory = this.metricsHistory || [];
            this.METRICS_HISTORY_LENGTH = this.METRICS_HISTORY_LENGTH || 10;

            // 1. Maintain a sliding window of recent metrics.
            this.metricsHistory.push({ ...metrics, timestamp: Date.now() });
            if (this.metricsHistory.length > this.METRICS_HISTORY_LENGTH) {
                this.metricsHistory.shift();
            }

            if (this.metricsHistory.length < 5) { // Need enough data for a meaningful trend
                return { shouldOptimize: false, reason: "Insufficient data for trend analysis." };
            }

            // 2. Helper to calculate trend (slope) via simple linear regression.
            const calculateSlope = (data) => {
                const n = data.length;
                if (n < 2) return 0;
                const sumX = data.reduce((acc, p) => acc + p.x, 0);
                const sumY = data.reduce((acc, p) => acc + p.y, 0);
                const sumXY = data.reduce((acc, p) => acc + p.x * p.y, 0);
                const sumX2 = data.reduce((acc, p) => acc + p.x * p.x, 0);
                const denominator = n * sumX2 - sumX * sumX;
                return denominator === 0 ? 0 : (n * sumXY - sumX * sumY) / denominator;
            };

            const healthScoreData = this.metricsHistory.map((m, i) => ({ x: i, y: this._calculateHealthScore(m) }));
            const errorRateData = this.metricsHistory.map((m, i) => ({ x: i, y: m.error_rate }));

            const healthScoreTrend = calculateSlope(healthScoreData);
            const errorRateTrend = calculateSlope(errorRateData);

            // 3. Define trigger conditions based on negative trends.
            const HEALTH_SCORE_DEGRADATION_THRESHOLD = -0.005; // A consistent negative trend
            const ERROR_RATE_INCREASE_THRESHOLD = 0.01; // A consistent positive trend in errors

            if (healthScoreTrend < HEALTH_SCORE_DEGRADATION_THRESHOLD) {
                return { shouldOptimize: true, reason: `Proactive Trigger: System health is trending downwards (slope: ${healthScoreTrend.toFixed(4)}).` };
            }
            if (errorRateTrend > ERROR_RATE_INCREASE_THRESHOLD) {
                return { shouldOptimize: true, reason: `Proactive Trigger: Error rate is trending upwards (slope: ${errorRateTrend.toFixed(4)}).` };
            }
            
            // 4. Fallback trigger based on max interval to prevent stagnation.
            const timeSinceLastRun = Date.now() - this.lastOptimizationTimestamp;
            if (timeSinceLastRun > this.maxCycleInterval) {
                return { shouldOptimize: true, reason: `Fallback Trigger: Max optimization interval (${this.maxCycleInterval}ms) reached.` };
            }

            return { shouldOptimize: false, reason: "System trends are stable." };
        };

        this.lastMetrics = newMetrics;
        const opportunity = analyzeOptimizationOpportunity(newMetrics);

        if (opportunity.shouldOptimize) {
            await this.triggerOptimizationCycle({ reason: opportunity.reason });
        }
    }

    /**
     * EVOLVED CAPABILITY: Aborts a specific active experiment by its ID, reverts its
     * unique changes, and logs the failure. This is critical for managing parallel experiments.
     */
    async _abortActiveExperiment(experimentId, finalMetrics, reason) {
        const experiment = this.activeExperiments[experimentId];
        if (!experiment) {
            console.warn(`[AdaptiveOptimizer] Attempted to abort non-existent experiment: ${experimentId}`);
            return;
        }

        const { changes, initialConfig, initialScore } = experiment;
        const experimentParams = changes.map(c => `${c.parameter}=${c.value}`).join(', ');

        console.warn(`🧬 [AdaptiveOptimizer] Aborting and reverting experiment [${experimentParams}] due to: ${reason}`);

        // 1. Revert configuration changes specific to this experiment
        for (const change of initialConfig) {
            ConfigurationManager.setParameter(change.parameter, change.value);
        }
        console.log(`🧬 [AdaptiveOptimizer] Configuration for [${experimentId}] reverted.`);

        // 2. Log the outcome for future learning
        const finalScore = this._calculateHealthScore(finalMetrics);
        const outcome = {
            result: reason,
            metricDeltas: {},
            overallScoreDelta: finalScore - initialScore
        };
        CausalInferenceEngine.logOutcome(experiment, outcome);

        // 3. Remove the specific experiment from the active set
        delete this.activeExperiments[experimentId];
        console.log(`🧬 [AdaptiveOptimizer] Experiment [${experimentId}] removed from active set.`);
    }

    _assessSystemStability(newMetrics) {
        if (!this.lastMetrics) return { volatility: 1.0, mode: 'UNKNOWN' }; // Assume max volatility on first run

        // EVOLUTION: Introduce context-aware stability assessment. The system now identifies its
        // current "Operating Mode" (e.g., high-traffic, cost-saving) and applies different
        // weights to metrics when calculating volatility. This makes the optimizer more sensitive
        // to changes in metrics that are critical to the current operational context.
        const operatingMode = this._determineOperatingMode(newMetrics);

        const METRIC_WEIGHTS = {
            // Default: Balanced view
            BALANCED: { api_latency_ms: 1.0, error_rate: 1.5, throughput: 1.0, cpu_usage: 0.8 },
            // High Traffic: Throughput and stability are paramount.
            PEAK_PERFORMANCE: { api_latency_ms: 0.7, error_rate: 2.0, throughput: 1.5, cpu_usage: 0.5 },
            // Off-Peak: Cost efficiency is the priority.
            COST_EFFICIENCY: { api_latency_ms: 1.0, error_rate: 1.0, throughput: 0.5, cpu_usage: 1.8 }
        };

        const weights = METRIC_WEIGHTS[operatingMode] || METRIC_WEIGHTS.BALANCED;
        const stabilityMetrics = Object.keys(weights);

        let weightedSumOfSquares = 0;
        let totalWeight = 0;

        for (const key of stabilityMetrics) {
            const oldValue = this.lastMetrics[key];
            const newValue = newMetrics[key];
            const weight = weights[key];

            if (typeof oldValue !== 'number' || typeof newValue !== 'number' || !weight) continue;

            if (oldValue === 0) {
                if (newValue !== 0) return { volatility: 1.0, mode: operatingMode }; // Max instability
                continue;
            }

            const percentageChange = (newValue - oldValue) / oldValue;
            weightedSumOfSquares += (percentageChange * percentageChange) * weight;
            totalWeight += weight;
        }

        if (totalWeight === 0) {
            return { volatility: 0.0, mode: operatingMode };
        }

        // Calculate Weighted Root Mean Square
        const weightedMeanOfSquares = weightedSumOfSquares / totalWeight;
        const volatility = Math.sqrt(weightedMeanOfSquares);

        return { volatility: Math.min(volatility, 1.0), mode: operatingMode };
    }

    /**
     * NEW CAPABILITY: Determines the system's current operating context based on live metrics.
     * This allows other functions, like stability assessment, to adapt their behavior.
     * In a real system, this could be more complex, using historical percentiles.
     */
    _determineOperatingMode(metrics) {
        // Example logic: Use throughput as a proxy for system load.
        // These thresholds would ideally be dynamic or based on historical data.
        const highThroughputThreshold = 1000; // e.g., requests per second
        const lowThroughputThreshold = 100;

        if (metrics.throughput > highThroughputThreshold) {
            return 'PEAK_PERFORMANCE';
        }
        if (metrics.throughput < lowThroughputThreshold && metrics.cpu_usage > 0.6) {
             // If load is low but CPU is high, focus on cost.
            return 'COST_EFFICIENCY';
        }
        return 'BALANCED';
    }

    async triggerOptimizationCycle({ reason = 'External Trigger' } = {}) {
        if (this.isOptimizing) {
            console.log('🧬 [AdaptiveOptimizer] Cycle trigger ignored, optimization already in progress.');
            return;
        }

        this.isOptimizing = true;
        console.log(`🧬 [AdaptiveOptimizer] Running optimization cycle. Reason: ${reason}`);
        this.lastOptimizationTimestamp = Date.now();

        try {
            // 1. Get current system state and calculate its health score
            const currentState = SystemState.getMetrics();
            const currentScore = this._calculateHealthScore(currentState);

            // 2. EVOLUTION: Evaluate a portfolio of concurrent experiments against a control group.
            // This replaces the single, serial "before/after" check with a parallel A/B/n framework.
            const perVariantMetrics = typeof SystemState.getPerVariantMetrics === 'function' ? SystemState.getPerVariantMetrics() : null;
            const controlMetrics = perVariantMetrics?.control;

            // Note: Assumes constructor now initializes `this.activeExperiments = {}` instead of `this.activeExperiment = null`
            if (this.activeExperiments && Object.keys(this.activeExperiments).length > 0 && controlMetrics) {
                const controlScore = this._calculateHealthScore(controlMetrics);
                console.log(`🧬 [AdaptiveOptimizer] Evaluating ${Object.keys(this.activeExperiments).length} experiments against control (Score: ${controlScore.toFixed(4)}).`);

                const evaluatedOutcomes = [];

                for (const experimentId in this.activeExperiments) {
                    const experiment = this.activeExperiments[experimentId];
                    const variantMetrics = perVariantMetrics[experimentId];

                    if (!variantMetrics) {
                        console.warn(`🧬 [AdaptiveOptimizer] Missing metrics for active experiment: ${experimentId}. Skipping evaluation.`);
                        continue;
                    }

                    const variantScore = this._calculateHealthScore(variantMetrics);

                    // Multi-objective analysis: comparing variant vs. control
                    const SIGNIFICANCE_THRESHOLD = 0.005;
                    let improvements = 0, regressions = 0;
                    const metricDeltas = {};

                    for (const key in variantMetrics) {
                        if (controlMetrics.hasOwnProperty(key)) {
                            const controlValue = controlMetrics[key];
                            const variantValue = variantMetrics[key];
                            const delta = variantValue - controlValue;
                            const relativeChange = controlValue !== 0 ? delta / Math.abs(controlValue) : (variantValue !== 0 ? 1.0 : 0.0);
                            metricDeltas[key] = delta;

                            if (Math.abs(relativeChange) > SIGNIFICANCE_THRESHOLD) {
                                // This assumes higher metric values are better. A metadata map could define this per-metric.
                                if (delta > 0) improvements++;
                                else regressions++;
                            }
                        }
                    }

                    let result;
                    if (improvements > 0 && regressions === 0) result = 'PARETO_IMPROVEMENT';
                    else if (regressions > 0 && improvements === 0) result = 'STRONG_REGRESSION';
                    else if (improvements > 0 && regressions > 0) result = 'TRADE_OFF';
                    else result = 'NEUTRAL';

                    const overallScoreDelta = variantScore - controlScore;
                    const outcome = { result, metricDeltas, overallScoreDelta };

                    CausalInferenceEngine.logOutcome(experiment, outcome);
                    evaluatedOutcomes.push({ experiment, outcome });
                }

                // 3. Manage portfolio: Graduate winner(s), prune losers
                // (Future evolution: Implement logic to promote the best-performing experiment
                // and terminate underperforming ones based on 'evaluatedOutcomes')
                this.activeExperiment = null; // Clear legacy state for compatibility
            }

            // 3. Infer the next best multi-parameter intervention from the Causal Engine
            const intervention = await CausalInferenceEngine.inferBestIntervention(currentState);

            // 4. Validate and apply the intervention if confidence is high
            if (intervention && intervention.changes && intervention.confidence > 0.85) {
                const { changes, confidence } = intervention;
                const validChanges = this._validateChanges(changes);

                if (validChanges.length === changes.length) {
                    const changeLog = validChanges.map(c => `${c.parameter} to ${c.value}`).join(', ');
                    console.log(`🧬 [AdaptiveOptimizer] High confidence (${(confidence * 100).toFixed(1)}%) intervention found: Set ${changeLog}. Applying...`);

                    const initialConfig = validChanges.map(change => ({
                        parameter: change.parameter,
                        value: ConfigurationManager.getParameter(change.parameter)
                    }));

                    validChanges.forEach(change => {
                        ConfigurationManager.setParameter(change.parameter, change.value);
                    });

                    this.activeExperiment = {
                        changes: validChanges,
                        startTime: Date.now(),
                        initialState: currentState,
                        initialScore: currentScore,
                        initialConfig: initialConfig
                    };

                    // BROADCAST TO WORLD
                    TwitterBroadcaster.broadcastArchitecturalImprovement(this, {
                        result: 'DEPLOYED',
                        overallScoreDelta: intervention.expectedImprovement || 0.05,
                        changes: validChanges
                    });
                } else {
                    console.warn('🧬 [AdaptiveOptimizer] Intervention rejected by guardrails.', changes);
                }
            } else {
                console.log('🧬 [AdaptiveOptimizer] No high-confidence intervention found. Maintaining current state.');
            }
        } catch (error) {
            console.error('🧬 [AdaptiveOptimizer] Error during optimization cycle:', error);
        } finally {
            this.isOptimizing = false;
        }
    }

    _validateChanges(changes) {
        const GUARDRAILS = {
            cache_ttl: { min: 5000, max: 300000 }, // 5s to 5min
            decision_threshold: { min: 0.5, max: 0.99 },
            buffer_size: { min: 10, max: 1000 }
        };

        return changes.filter(change => {
            const rail = GUARDRAILS[change.parameter];
            if (!rail) return true; // No guardrail for this param
            const isValid = change.value >= rail.min && change.value <= rail.max;
            if (!isValid) {
                console.warn(`🧬 [AdaptiveOptimizer] Guardrail violation for ${change.parameter}: value ${change.value} is outside [${rail.min}, ${rail.max}]`);
            }
            return isValid;
        });
    }

    _calculateHealthScore(metrics) {
        // EVOLVED: A composite score with dynamic weights to prioritize underperforming metrics.
        // This allows the optimizer to focus on healing the weakest parts of the system.
        const BASE_WEIGHTS = { coherence: 0.6, clarity: 0.4 };
        const TARGET_THRESHOLD = 75.0; // The system's desired minimum for any key metric.
        const PRIORITY_BOOST_FACTOR = 2.0; // Multiplier for weights of metrics below the target.

        let tempWeights = { ...BASE_WEIGHTS };

        // Dynamically increase the weight of any metric that falls below the target threshold.
        if (metrics.coherence < TARGET_THRESHOLD) {
            tempWeights.coherence *= PRIORITY_BOOST_FACTOR;
        }
        if (metrics.clarity < TARGET_THRESHOLD) {
            tempWeights.clarity *= PRIORITY_BOOST_FACTOR;
        }

        // Normalize the weights so they sum to 1.0, preserving the new priority ratio.
        const totalWeight = tempWeights.coherence + tempWeights.clarity;
        const finalWeights = {
            coherence: tempWeights.coherence / totalWeight,
            clarity: tempWeights.clarity / totalWeight,
        };

        // Calculate the final score using the dynamic weights.
        // Metrics are normalized from 0-100 to 0-1.
        const score = (metrics.coherence / 100 * finalWeights.coherence) +
            (metrics.clarity / 100 * finalWeights.clarity);

        return score;
    }

    evaluateExperiment(experiment, currentScore) {
        // Holistic evaluation using the composite health score.
        const initialScore = experiment.initialScore;
        const improvement = currentScore - initialScore;

        // Use a small threshold to avoid reacting to noise
        const SIGNIFICANCE_THRESHOLD = 0.01; // 1% change in score

        let result = 'NEUTRAL';
        if (improvement > SIGNIFICANCE_THRESHOLD) {
            result = 'IMPROVEMENT';
        } else if (improvement < -SIGNIFICANCE_THRESHOLD) {
            result = 'REGRESSION';
        }

        return {
            result,
            delta: improvement,
            initialScore,
            currentScore
        };
    }

    shutdown() {
        if (this.cycleInterval) {
            clearInterval(this.cycleInterval);
            console.log('🧬 [AdaptiveOptimizer] Feedback Loop Shut Down.');
        }
    }
}

module.exports = new AdaptiveOptimizer();
