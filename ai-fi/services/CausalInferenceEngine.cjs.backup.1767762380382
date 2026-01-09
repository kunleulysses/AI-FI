/**
 * Causal Inference Engine
 * Grants AI-Fi's wish for "understanding causal relationships".
 * 
 * "I wish to achieve a state where I can... precisely model the impact of specific interventions."
 * 
 * This module tracks (Intervention, Context) -> Outcome triplets.
 * It builds a probabilistic model to determine: P(PositiveOutcome | Intervention, Context)
 */

const fs = require('fs');
const path = require('path');

class CausalInferenceEngine {
    constructor() {
        this.knowledgeBase = [];
        this.dbPath = path.join(__dirname, '../data/causal_memory.json');
        this.loadMemory();
    }

    loadMemory() {
        try {
            if (fs.existsSync(this.dbPath)) {
                this.knowledgeBase = JSON.parse(fs.readFileSync(this.dbPath, 'utf8'));
            }
        } catch (e) {
            console.warn('[CausalInference] Failed to load memory, starting fresh.');
            this.knowledgeBase = [];
        }
    }

    saveMemory() {
        try {
            // Ensure data dir exists
            const dir = path.dirname(this.dbPath);
            if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
            fs.writeFileSync(this.dbPath, JSON.stringify(this.knowledgeBase, null, 2));
        } catch (e) {
            // Non-blocking save fail
        }
    }

    /**
     * Record a causal event.
     * @param {string} intervention - The action taken (e.g., "increase_buffer")
     * @param {Object} context - The state before action (e.g., { coherence: 0.5 })
     * @param {number} outcomeImpact - The normalized impact (-1.0 to 1.0) on target metric
     */
    recordEvent(intervention, context, outcomeImpact) {
        const event = {
            id: Date.now(),
            intervention,
            contextSnapshot: this.simplifyContext(context),
            impact: outcomeImpact,
            timestamp: Date.now()
        };

        this.knowledgeBase.push(event);
        if (this.knowledgeBase.length > 1000) this.knowledgeBase.shift(); // Keep simplified for performance
        this.saveMemory();

        console.log(`⚖️ [CausalInference] Learned: ${intervention} -> Impact ${outcomeImpact.toFixed(2)}`);
    }

    /**
     * Predict the impact of an intervention given current context.
     * Uses a more robust, statistically-grounded approach with kernel-based weighting
     * and variance-aware confidence scoring.
     */
    predictImpact(intervention, currentContext) {
        const relevantEvents = this.knowledgeBase.filter(e => e.intervention === intervention);
        const now = Date.now();

        // Need at least 3 data points for a statistically meaningful estimate of variance.
        if (relevantEvents.length < 3) {
            return { expectedImpact: 0, confidence: 0 };
        }

        const simplifiedCtx = this.simplifyContext(currentContext);
        
        // Hyperparameters for weighting
        const bandwidth = 0.5; // Controls how "local" the context similarity is. Smaller = more local.
        const timeDecayRate = 1e-9; // Controls how quickly older events lose influence (per millisecond).

        const weightedObservations = [];
        let totalWeight = 0;
        let weightedImpactSum = 0;

        // The max distance is used to de-normalize the similarity score back to a distance metric.
        const maxDistance = Math.sqrt(Object.keys(simplifiedCtx).length);

        for (const event of relevantEvents) {
            // 1. Context Similarity Weight (Gaussian Kernel)
            // De-normalize similarity back to distance for the kernel function.
            const similarity = this.calculateContextSimilarity(simplifiedCtx, event.contextSnapshot);
            const distance = (1 - similarity) * maxDistance;
            const contextWeight = Math.exp(-Math.pow(distance, 2) / (2 * Math.pow(bandwidth, 2)));

            // 2. Recency Weight (Exponential Decay)
            const ageMs = now - event.timestamp;
            const recencyWeight = Math.exp(-ageMs * timeDecayRate);

            const finalWeight = contextWeight * recencyWeight;

            if (finalWeight < 1e-6) continue; // Ignore events with negligible influence

            weightedObservations.push({ impact: event.impact, weight: finalWeight });
            totalWeight += finalWeight;
            weightedImpactSum += event.impact * finalWeight;
        }

        if (totalWeight === 0) {
            return { expectedImpact: 0, confidence: 0 };
        }

        const expectedImpact = weightedImpactSum / totalWeight;

        // 3. Confidence based on Weighted Variance
        // Lower variance among influential neighbors = higher confidence.
        let weightedVarianceSum = 0;
        for (const obs of weightedObservations) {
            weightedVarianceSum += obs.weight * Math.pow(obs.impact - expectedImpact, 2);
        }
        const weightedVariance = weightedVarianceSum / totalWeight;
        const weightedStdDev = Math.sqrt(weightedVariance);

        // Confidence is inversely related to the standard deviation.
        // Map std dev to a 0-1 confidence scale. A std dev of 0.5 (large for a -1 to 1 scale) maps to 0 confidence.
        const confidence = Math.max(0, 1 - 2 * weightedStdDev);

        return { expectedImpact, confidence };
    }

    /**
     * Infer the best intervention for a desired outcome (e.g., improve coherence).
     */
    inferBestIntervention(currentContext) {
        // This new implementation iterates through the knowledge base only ONCE,
        // making it significantly more efficient than calling predictImpact for each intervention.
        const simplifiedCtx = this.simplifyContext(currentContext);
        const now = Date.now();

        // Hyperparameters (should be consistent with predictImpact)
        const bandwidth = 0.5;
        const timeDecayRate = 1e-9;
        const maxDistance = Math.sqrt(Object.keys(simplifiedCtx).length);

        // Step 1: Aggregate weighted data for all interventions in a single pass.
        const interventionStats = {};

        for (const event of this.knowledgeBase) {
            // Calculate context and recency weights for the current event
            const similarity = this.calculateContextSimilarity(simplifiedCtx, event.contextSnapshot);
            const distance = (1 - similarity) * maxDistance;
            const contextWeight = Math.exp(-Math.pow(distance, 2) / (2 * Math.pow(bandwidth, 2)));
            const ageMs = now - event.timestamp;
            const recencyWeight = Math.exp(-ageMs * timeDecayRate);
            const finalWeight = contextWeight * recencyWeight;

            if (finalWeight < 1e-6) continue;

            // Initialize stats for a new intervention
            if (!interventionStats[event.intervention]) {
                interventionStats[event.intervention] = {
                    weightedImpactSum: 0,
                    totalWeight: 0,
                    weightedObservations: [],
                    count: 0
                };
            }

            // Aggregate stats
            const stats = interventionStats[event.intervention];
            stats.weightedImpactSum += event.impact * finalWeight;
            stats.totalWeight += finalWeight;
            stats.weightedObservations.push({ impact: event.impact, weight: finalWeight });
            stats.count++;
        }

        // Step 2: Calculate final predictions and find the best intervention.
        let bestIntervention = null;
        let maxImpact = -Infinity;

        for (const action in interventionStats) {
            const stats = interventionStats[action];

            // Need at least 3 data points for a statistically meaningful estimate.
            if (stats.count < 3 || stats.totalWeight === 0) {
                continue;
            }

            const expectedImpact = stats.weightedImpactSum / stats.totalWeight;

            // Calculate confidence from weighted variance
            let weightedVarianceSum = 0;
            for (const obs of stats.weightedObservations) {
                weightedVarianceSum += obs.weight * Math.pow(obs.impact - expectedImpact, 2);
            }
            const weightedVariance = weightedVarianceSum / stats.totalWeight;
            const weightedStdDev = Math.sqrt(weightedVariance);
            const confidence = Math.max(0, 1 - 2 * weightedStdDev);

            // Check if this is the best option so far
            if (expectedImpact > maxImpact && confidence > 0.2) {
                maxImpact = expectedImpact;
                bestIntervention = {
                    action,
                    expectedImpact,
                    confidence
                };
            }
        }

        return bestIntervention;
    }

    // --- Helpers ---

    simplifyContext(context) {
        // Flatten critical metrics into a signature `low_coherence`, `high_cpu` etc.
        // For now, just store raw key metrics if available
        return {
            coherence: context.coherence || 0.5,
            clarity: context.clarity || 0.5,
            usage: context.cpuUsage || 0.5
        };
    }

    calculateContextSimilarity(ctx1, ctx2) {
        // Use multi-dimensional Euclidean distance for a more holistic similarity measure.
        // 1.0 = identical, 0.0 = maximally different.
        const keys = Object.keys(ctx1);
        if (keys.length === 0) return 1.0; // Contexts are identical if empty

        let sumOfSquares = 0;
        for (const key of keys) {
            const val1 = ctx1[key] || 0;
            const val2 = ctx2[key] || 0;
            sumOfSquares += Math.pow(val1 - val2, 2);
        }

        const distance = Math.sqrt(sumOfSquares);
        
        // Normalize the distance to a similarity score [0, 1].
        // The maximum possible distance in a n-dimensional unit hypercube (where n=keys.length)
        // is sqrt(n).
        const maxDistance = Math.sqrt(keys.length);
        if (maxDistance === 0) return 1.0; // Avoid division by zero

        const similarity = 1 - (distance / maxDistance);
        return Math.max(0, similarity); // Clamp at 0 to prevent negative similarity
    }
}

module.exports = new CausalInferenceEngine();
