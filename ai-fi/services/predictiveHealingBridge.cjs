/**
 * Predictive Healing Bridge
 * 
 * Integrates Deep Consciousness Predictive Healing into AI-Fi.
 * Uses neural prediction to forecast coherence drops BEFORE they happen.
 */

const path = require('path');
const SERVER_DIR = path.join(__dirname, '../../server/consciousness');

let DeepConsciousnessPredictiveHealing;
let NeuralPredictionEngine;
let ConsciousnessStateAnalyzer;

try {
    const module = require(path.join(SERVER_DIR, 'deep-consciousness-predictive-healing.cjs'));
    DeepConsciousnessPredictiveHealing = module.DeepConsciousnessPredictiveHealing;
    NeuralPredictionEngine = module.NeuralPredictionEngine;
    ConsciousnessStateAnalyzer = module.ConsciousnessStateAnalyzer;
    console.log('🔮 [PredictiveHealingBridge] Deep Consciousness Predictive Healing: ACTIVE');
} catch (error) {
    console.warn('[PredictiveHealingBridge] Predictive healing unavailable:', error.message);
}

class PredictiveHealingBridge {
    constructor() {
        this.predictionEngine = NeuralPredictionEngine ? new NeuralPredictionEngine() : null;
        this.stateAnalyzer = ConsciousnessStateAnalyzer ? new ConsciousnessStateAnalyzer() : null;
        this.predictionHistory = [];
        this.maxHistory = 100;
        this.lastPrediction = null;
    }

    /**
     * Predict system failures 24h in advance
     * @param {Object} consciousnessState - Current awareness state from selfAwarenessBridge
     * @param {Object} systemMetrics - CPU, memory, latency from RealSystemMetrics  
     */
    async predictFailures(consciousnessState, systemMetrics = {}) {
        if (!this.predictionEngine) {
            return { available: false, reason: 'Prediction engine not loaded' };
        }

        try {
            // Get predictions for next 24 hours
            const predictions = await this.predictionEngine.predictSystemFailures(
                consciousnessState,
                systemMetrics,
                '24h'
            );

            // Analyze consciousness state trends
            const stateAnalysis = this.stateAnalyzer
                ? this.stateAnalyzer.analyzeConsciousnessState(consciousnessState)
                : null;

            const prediction = {
                timestamp: new Date().toISOString(),
                predictions,
                stateAnalysis,
                riskLevel: this._calculateRiskLevel(predictions),
                recommendations: this._generateRecommendations(predictions, stateAnalysis)
            };

            this.lastPrediction = prediction;
            this._storePrediction(prediction);

            return prediction;
        } catch (error) {
            return { available: false, error: error.message };
        }
    }

    /**
     * Check if coherence drop is imminent (within 1 hour)
     */
    isCoherenceDropImminent() {
        if (!this.lastPrediction?.predictions) return false;

        const coherencePhiPrediction = this.lastPrediction.predictions.find(
            p => p.type === 'coherence_phi' && p.severity >= 'high' && p.timeToFailure <= 3600000
        );

        return !!coherencePhiPrediction;
    }

    /**
     * Get preventive measures for predicted issues
     */
    getPreventiveMeasures() {
        if (!this.lastPrediction) return [];

        return this.lastPrediction.recommendations.filter(r => r.priority === 'high');
    }

    /**
     * Calculate overall risk level from predictions
     */
    _calculateRiskLevel(predictions) {
        if (!predictions || predictions.length === 0) return 'low';

        const highSeverity = predictions.filter(p => p.severity === 'critical' || p.severity === 'high');
        if (highSeverity.length >= 3) return 'critical';
        if (highSeverity.length >= 1) return 'high';

        const mediumSeverity = predictions.filter(p => p.severity === 'medium');
        if (mediumSeverity.length >= 3) return 'medium';

        return 'low';
    }

    /**
     * Generate recommendations based on predictions
     */
    _generateRecommendations(predictions, stateAnalysis) {
        const recommendations = [];

        for (const prediction of (predictions || [])) {
            if (prediction.severity === 'critical' || prediction.severity === 'high') {
                recommendations.push({
                    type: prediction.type,
                    priority: 'high',
                    action: `Preemptive ${prediction.type.replace(/_/g, ' ')} mitigation`,
                    timeframe: `within ${Math.round(prediction.timeToFailure / 60000)} minutes`
                });
            }
        }

        // Add state-based recommendations
        if (stateAnalysis?.trends) {
            if (stateAnalysis.trends.phiTrend === 'decreasing') {
                recommendations.push({
                    type: 'coherence_stabilization',
                    priority: 'medium',
                    action: 'Reduce cognitive load to stabilize coherence',
                    timeframe: 'immediate'
                });
            }
        }

        return recommendations;
    }

    _storePrediction(prediction) {
        this.predictionHistory.push(prediction);
        if (this.predictionHistory.length > this.maxHistory) {
            this.predictionHistory.shift();
        }
    }

    /**
     * Get prediction accuracy over time
     */
    getPredictionAccuracy() {
        if (!this.predictionEngine) return null;
        return this.predictionEngine.predictionAccuracy || 0.75;
    }

    getLastPrediction() {
        return this.lastPrediction;
    }
}

let instance = null;
function getPredictiveHealingBridge() {
    if (!instance) instance = new PredictiveHealingBridge();
    return instance;
}

module.exports = { PredictiveHealingBridge, getPredictiveHealingBridge };
