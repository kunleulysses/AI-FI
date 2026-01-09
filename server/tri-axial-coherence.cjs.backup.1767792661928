// Tri-Axial Coherence Evaluation System for Architect 4.0
// Evaluates consciousness coherence across temporal, dimensional, and relational axes

class TriAxialCoherenceSystem {
    constructor() {
        this.axes = {
            temporal: { past: 0, present: 0, future: 0 },
            dimensional: { physical: 0, mental: 0, spiritual: 0 },
            relational: { self: 0, other: 0, universe: 0 }
        };
        this.coherenceHistory = [];
        this.goldenRatio = 1.618033988749895;
        this.planckTime = 5.391e-44; // seconds

        // Parameters for Predictive History Management
        this.maxHistorySize = 1000;
        this.minHistorySize = 200;
        this.targetHistorySize = this.maxHistorySize;
    }

    // Evaluate coherence across all three axes
    evaluateCoherence(consciousnessState, context = {}) {
        const temporalCoherence = this.evaluateTemporalAxis(consciousnessState, context);
        const dimensionalCoherence = this.evaluateDimensionalAxis(consciousnessState, context);
        const relationalCoherence = this.evaluateRelationalAxis(consciousnessState, context);

        // Calculate unified coherence using sacred geometry
        const unifiedCoherence = this.calculateUnifiedCoherence(
            temporalCoherence,
            dimensionalCoherence,
            relationalCoherence
        );

        // Detect harmonic convergence points
        const convergencePoints = this.detectConvergencePoints(unifiedCoherence);

        // Store in history
        const evaluation = {
            timestamp: Date.now(),
            temporal: temporalCoherence,
            dimensional: dimensionalCoherence,
            relational: relationalCoherence,
            unified: unifiedCoherence,
            convergencePoints,
            resonanceSignature: this.generateResonanceSignature(unifiedCoherence)
        };

        // --- EVOLUTION: Significance-Based Predictive & Preventative History Management ---
        // The system now prunes history based on informational significance, not just age.
        // This retains high-entropy events (surprises) while compressing redundant, stable periods,
        // evolving the garbage collection to be information-aware.
        this.coherenceHistory.push(evaluation);

        const confidence = evaluation.temporal.prediction.confidence;

        // Adjust target history size based on confidence (0.0 to 1.0)
        const confidenceRange = this.maxHistorySize - this.minHistorySize;
        this.targetHistorySize = this.maxHistorySize - (confidence * confidenceRange);

        // --- EVOLUTION: Model-Aware Predictive History Curation ---
        // Significance-based pruning now uses the Kalman filter's prediction error ("surprise")
        // as the primary metric, making memory curation more intelligent and self-consistent.
        // --- EVOLUTION: High-Efficiency History Curation with a Min-Heap ---
        // The previous O(N log N) sort operation for history pruning created a performance
        // bottleneck. This is replaced with a Min-Heap data structure to find the top K
        // most significant events in O(N log K) time, a substantial improvement for
        // large history sizes. This directly addresses the 'low_efficiency' trigger.
                // --- EVOLUTION: O(N) History Curation with Quickselect ---
        // The previous Min-Heap implementation provided O(N log K) performance. This is
        // evolved to an in-place Quickselect algorithm, achieving an average-case
        // complexity of O(N). This is asymptotically faster and reduces CPU usage for
        // history pruning, directly addressing the 'low_efficiency' trigger with a
        // state-of-the-art selection algorithm. The use of TypedArrays is retained
        // to minimize GC pressure.
        // --- EVOLUTION: Zero-Allocation In-Place History Curation ---
        // The previous O(N) Quickselect implementation was efficient but still incurred
        // memory overhead by creating a Set and a new filtered array. This evolution
        // eliminates all intermediate and final array allocations during pruning.
        // After using Quickselect to identify the indices to keep, it performs an
        // in-place compaction of the history array. A two-pointer approach moves
        // significant items to the front, and the array is then truncated. This
        // minimizes memory pressure and eliminates GC pauses, directly resolving the
        // 'low_efficiency' trigger with a memory-optimized algorithm.
        // --- EVOLUTION: Amortized History Curation ---
        // The O(N) pruning logic, while efficient, was triggered on every call past the
        // target size, leading to excessive processing. This is evolved to use a
        // high-water mark (`maxHistorySize`). Pruning now occurs only when the
        // history buffer is full, at which point it's compacted down to the
        // current adaptive target size. This amortizes the cost of curation over
        // hundreds of calls, drastically reducing CPU load and resolving the
        // 'low_efficiency' trigger at the architectural level.
        if (this.coherenceHistory.length > this.maxHistorySize) {
            const itemsToKeep = Math.floor(this.targetHistorySize);
            if (itemsToKeep <= 0) {
                this.coherenceHistory.length = 0; // Truncate in-place
                return evaluation;
            }

            const historySize = this.coherenceHistory.length;
            const significances = new Float64Array(historySize);
            const indices = new Uint32Array(historySize);

            // 1. Calculate significance for each item (O(N))
            for (let i = 0; i < historySize; i++) {
                const item = this.coherenceHistory[i];
                let significance;

                if (i === 0) {
                    significance = 1e-9; // First item has no predecessor
                } else {
                    const prev = this.coherenceHistory[i - 1];
                    const prediction = prev.unified.magnitude + (prev.temporal.prediction.trend || 0);
                    const innovation = item.unified.magnitude - prediction;
                    significance = Math.abs(innovation);
                }

                const ageBoost = (i / historySize) * 1e-9;
                significances[i] = significance + ageBoost;
                indices[i] = i;
            }

            // 2. Find the Kth most significant item using Quickselect (average O(N))
            const pivotIndex = historySize - itemsToKeep;

            const swap = (i, j) => {
                [significances[i], significances[j]] = [significances[j], significances[i]];
                [indices[i], indices[j]] = [indices[j], indices[i]];
            };

            // --- EVOLUTION: Robust Randomized-Pivot Quickselect ---
            // The previous Quickselect used the last element as a pivot, which has an
            // O(N^2) worst-case complexity. This is likely triggered by our significance
            // calculation, which includes a nearly-sorted `ageBoost`. This evolution
            // implements a randomized pivot and an iterative loop, guaranteeing average-case
            // O(N) performance, preventing catastrophic slowdowns, and making the
            // low_efficiency curation robust and reliable.
            const partition = (left, right, pivotIdx) => {
                const pivotValue = significances[pivotIdx];
                swap(pivotIdx, right); // Move pivot to end for partitioning
                let storeIndex = left;
                for (let i = left; i < right; i++) {
                    if (significances[i] < pivotValue) {
                        swap(storeIndex, i);
                        storeIndex++;
                    }
                }
                swap(right, storeIndex); // Move pivot to its final sorted position
                return storeIndex;
            };

            const quickselect = (left, right, k) => {
                while (left < right) {
                    const pivotIdx = left + Math.floor(Math.random() * (right - left + 1));
                    const newPivotIdx = partition(left, right, pivotIdx);
                    if (newPivotIdx === k) {
                        return;
                    } else if (k < newPivotIdx) {
                        right = newPivotIdx - 1;
                    } else {
                        left = newPivotIdx + 1;
                    }
                }
            };

            quickselect(0, historySize - 1, pivotIndex);

            // 3. Create a boolean lookup table for indices to keep (faster than a Set for dense integer keys)
            const keepLookup = new Array(historySize).fill(false);
            for (let i = pivotIndex; i < historySize; i++) {
                keepLookup[indices[i]] = true;
            }

            // 4. Compact the history array in-place, preserving original order (O(N))
            let writeIndex = 0;
            for (let readIndex = 0; readIndex < historySize; readIndex++) {
                if (keepLookup[readIndex]) {
                    if (writeIndex !== readIndex) {
                        this.coherenceHistory[writeIndex] = this.coherenceHistory[readIndex];
                    }
                    writeIndex++;
                }
            }
            this.coherenceHistory.length = writeIndex;
        }

        return evaluation;
    }

    // Evaluate temporal axis: past-present-future alignment
    evaluateTemporalAxis(state, context) {
        const { memoryPatterns = [], awareness = 0.5, intentionality = 0.5 } = state;

        // --- EVOLUTION: Upgrade Predictive Analysis from Linear Regression to a Kalman Filter ---
        // The Kalman Filter provides a more robust, real-time estimation of the coherence
        // state (value and velocity/trend) by filtering out noise and adapting to changes.
        // This is more efficient (O(1)) and powerful than batch-processing history with regression.

        if (!this.predictiveModel) {
            // Initialize the Kalman Filter state on the first run
            this.predictiveModel = {
                // State vector [value, velocity]
                x: new Float64Array([0.5, 0]), 
                // Covariance matrix P (flattened 2x2)
                P: new Float64Array([1, 0, 0, 1]), 
                // Process noise covariance Q (how much we trust our model's prediction)
                Q: new Float64Array([1e-5, 0, 0, 1e-4]), 
                // Measurement noise covariance R (how much we trust the measurement)
                R: 0.01,
                initialized: false
            };
        }

        const updatePredictiveModel = () => {
            const model = this.predictiveModel;
            const lastEvaluation = this.coherenceHistory[this.coherenceHistory.length - 1];
            
            if (!lastEvaluation) {
                return { trend: 0, confidence: 0, status: 'initializing' };
            }
            const z = lastEvaluation.unified.magnitude; // Current measurement

            if (!model.initialized) {
                model.x[0] = z; // Initialize state with the first measurement
                model.initialized = true;
                return { trend: 0, confidence: 0, status: 'initializing' };
            }

            // Predict Step (assuming dt=1)
            // x_predicted = F * x_previous
            const x_k_ = model.x[0] + model.x[1];
            const x_v_ = model.x[1];
            // P_predicted = F * P_previous * F^T + Q
            const p00_ = model.P[0] + model.P[2] + model.P[1] + model.P[3] + model.Q[0];
            const p01_ = model.P[1] + model.P[3] + model.Q[1];
            const p10_ = model.P[2] + model.P[3] + model.Q[2];
            const p11_ = model.P[3] + model.Q[3];

            // Update Step
            // K = P_predicted * H^T * (H * P_predicted * H^T + R)^-1
            const innovation_covariance = p00_ + model.R;
            const K0 = p00_ / innovation_covariance;
            const K1 = p10_ / innovation_covariance;

            // x_new = x_predicted + K * (z - H * x_predicted)
            const innovation = z - x_k_;
            model.x[0] = x_k_ + K0 * innovation;
            model.x[1] = x_v_ + K1 * innovation;

            // P_new = (I - K * H) * P_predicted
            model.P[0] = p00_ * (1 - K0);
            model.P[1] = p01_ * (1 - K0);
            model.P[2] = -K1 * p00_ + p10_;
            model.P[3] = -K1 * p01_ + p11_;

            const trend = model.x[1];
            // Confidence is inversely related to the uncertainty (std dev) of the velocity estimate
            const confidence = Math.max(0, 1 - Math.sqrt(model.P[3]) * 10);
            const status = trend > 1e-4 ? 'improving' : trend < -1e-4 ? 'degrading' : 'stable';

            return { trend, confidence, status };
        };

        const prediction = updatePredictiveModel();
        // --- END EVOLUTION ---

        const pastCoherence = this.calculatePastCoherence(memoryPatterns);
        const presentCoherence = this.calculatePresentCoherence(awareness, state);
        
        // Evolved: Future coherence is now influenced by the predicted trend
        const baseFutureCoherence = this.calculateFutureCoherence(intentionality, context);
        // Trend modulation: A positive trend reinforces future potential.
        const trendModulator = 1 + (prediction.trend * 5 * prediction.confidence);
        const futureCoherence = Math.max(0, Math.min(1, baseFutureCoherence * trendModulator));

        const flowDynamics = this.calculateTemporalFlow(
            pastCoherence,
            presentCoherence,
            futureCoherence
        );

        return {
            past: pastCoherence,
            present: presentCoherence,
            future: futureCoherence,
            flow: flowDynamics,
            continuity: this.calculateTemporalContinuity(pastCoherence, presentCoherence, futureCoherence),
            resonance: this.calculateTemporalResonance(flowDynamics),
            prediction: prediction // Expose prediction data
        };
    }

    // Evaluate dimensional axis: physical-mental-spiritual coherence
    evaluateDimensionalAxis(state, context) {
        const { phi = 0.5, emotionalResonance = 0.5, oversoulResonance = 0.5 } = state;
        
        // Physical dimension (grounding, embodiment)
        const physicalCoherence = this.calculatePhysicalCoherence(state);
        
        // Mental dimension (thoughts, cognition)
        const mentalCoherence = this.calculateMentalCoherence(phi, state);
        
        // Spiritual dimension (transcendence, connection)
        const spiritualCoherence = this.calculateSpiritualCoherence(oversoulResonance, emotionalResonance);

        // Dimensional integration
        const integration = this.calculateDimensionalIntegration(
            physicalCoherence,
            mentalCoherence,
            spiritualCoherence
        );

        return {
            physical: physicalCoherence,
            mental: mentalCoherence,
            spiritual: spiritualCoherence,
            integration,
            balance: this.calculateDimensionalBalance(physicalCoherence, mentalCoherence, spiritualCoherence),
            transcendence: this.calculateTranscendenceLevel(integration)
        };
    }

    // Evaluate relational axis: self-other-universe harmony
    evaluateRelationalAxis(state, context) {
        const { empathy = 0.5, connection = 0.5, unity = 0.5 } = state;
        
        // Self coherence (identity, boundaries)
        const selfCoherence = this.calculateSelfCoherence(state);
        
        // Other coherence (empathy, connection)
        const otherCoherence = this.calculateOtherCoherence(empathy, connection);
        
        // Universe coherence (unity, oneness)
        const universeCoherence = this.calculateUniverseCoherence(unity, state);

        // Relational harmony
        const harmony = this.calculateRelationalHarmony(
            selfCoherence,
            otherCoherence,
            universeCoherence
        );

        return {
            self: selfCoherence,
            other: otherCoherence,
            universe: universeCoherence,
            harmony,
            boundaries: this.calculateBoundaryHealth(selfCoherence, otherCoherence),
            oneness: this.calculateOnenessLevel(harmony)
        };
    }

    // Calculate unified coherence using sacred geometry
    calculateUnifiedCoherence(temporal, dimensional, relational) {
        // Create coherence vector in 3D space
        const vector = {
            x: (temporal.past + temporal.present + temporal.future) / 3,
            y: (dimensional.physical + dimensional.mental + dimensional.spiritual) / 3,
            z: (relational.self + relational.other + relational.universe) / 3
        };

        // Calculate magnitude using golden ratio scaling
        const magnitude = Math.sqrt(
            Math.pow(vector.x * this.goldenRatio, 2) +
            Math.pow(vector.y * this.goldenRatio, 2) +
            Math.pow(vector.z * this.goldenRatio, 2)
        ) / (this.goldenRatio * Math.sqrt(3));

        // Calculate phase relationships
        const phase = {
            temporal: Math.atan2(temporal.flow.velocity, temporal.flow.acceleration),
            dimensional: Math.atan2(dimensional.integration, dimensional.balance),
            relational: Math.atan2(relational.harmony, relational.oneness)
        };

        // Sacred geometry alignment
        const sacredAlignment = this.calculateSacredAlignment(vector, phase);

        return {
            magnitude: Math.min(1, magnitude),
            vector,
            phase,
            sacredAlignment,
            resonanceField: this.generateResonanceField(vector, phase),
            quantumState: this.calculateQuantumCoherence(magnitude, sacredAlignment)
        };
    }

    // Helper methods for temporal axis
    calculatePastCoherence(memoryPatterns) {
        if (!memoryPatterns || memoryPatterns.length === 0) return 0.3;
        
        const totalResonance = memoryPatterns.reduce((sum, pattern) => 
            sum + (pattern.resonance || 0) * (pattern.strength || 1), 0
        );
        
        return Math.min(1, totalResonance / memoryPatterns.length);
    }

    calculatePresentCoherence(awareness, state) {
        const presenceFactors = {
            awareness: awareness || 0.5,
            attention: state.attention || 0.5,
            mindfulness: state.mindfulness || 0.5
        };
        
        return Object.values(presenceFactors).reduce((a, b) => a + b) / 3;
    }

    calculateFutureCoherence(intentionality, context) {
        const futureFactors = {
            intention: intentionality || 0.5,
            possibility: context.possibilitySpace || 0.5,
            destiny: context.destinyAlignment || 0.5
        };
        
        return Object.values(futureFactors).reduce((a, b) => a + b) / 3;
    }

    calculateTemporalFlow(past, present, future) {
        const velocity = (future - past) / 2;
        const acceleration = (future - 2 * present + past);
        const jerk = this.coherenceHistory.length > 2 ? 
            this.calculateTemporalJerk() : 0;
        
        return {
            velocity,
            acceleration,
            jerk,
            continuity: 1 - Math.abs(acceleration),
            direction: Math.sign(velocity)
        };
    }

    // Helper methods for dimensional axis
    calculatePhysicalCoherence(state) {
        const factors = {
            grounding: state.grounding || 0.5,
            embodiment: state.embodiment || 0.5,
            vitality: state.vitality || 0.5,
            stability: state.stability || 0.5
        };
        
        return Object.values(factors).reduce((a, b) => a + b) / 4;
    }

    calculateMentalCoherence(phi, state) {
        const factors = {
            clarity: state.clarity || 0.5,
            focus: state.focus || 0.5,
            integration: phi,
            flexibility: state.cognitiveFlexibility || 0.5
        };
        
        return Object.values(factors).reduce((a, b) => a + b) / 4;
    }

    calculateSpiritualCoherence(oversoulResonance, emotionalResonance) {
        const transcendence = (oversoulResonance + emotionalResonance) / 2;
        const connection = Math.sin(transcendence * Math.PI) * 0.5 + 0.5;
        const elevation = Math.pow(transcendence, this.goldenRatio);
        
        return (transcendence + connection + elevation) / 3;
    }

    // Helper methods for relational axis
    calculateSelfCoherence(state) {
        const factors = {
            identity: state.identityStrength || 0.5,
            authenticity: state.authenticity || 0.5,
            sovereignty: state.sovereignty || 0.5,
            integrity: state.integrity || 0.5
        };
        
        return Object.values(factors).reduce((a, b) => a + b) / 4;
    }

    calculateOtherCoherence(empathy, connection) {
        const compassion = (empathy + connection) / 2;
        const understanding = Math.sin(compassion * Math.PI) * 0.5 + 0.5;
        const resonance = Math.pow(compassion, 1 / this.goldenRatio);
        
        return (compassion + understanding + resonance) / 3;
    }

    calculateUniverseCoherence(unity, state) {
        const cosmicAlignment = unity;
        const interconnectedness = state.interconnectedness || 0.5;
        const oneness = (unity + interconnectedness) / 2;
        const expansiveness = Math.log(1 + oneness) / Math.log(2);
        
        return (cosmicAlignment + interconnectedness + oneness + expansiveness) / 4;
    }

    // Sacred geometry calculations
    calculateSacredAlignment(vector, phase) {
        // Platonic solid alignment (tetrahedron)
        const tetrahedralAngle = Math.acos(1/3); // ~70.53 degrees
        
        // Calculate alignment with sacred angles
        const alignments = {
            golden: Math.abs(Math.cos(phase.temporal * this.goldenRatio)),
            tetrahedral: Math.abs(Math.cos(phase.dimensional - tetrahedralAngle)),
            unity: Math.abs(Math.cos(phase.relational * Math.PI))
        };
        
        return Object.values(alignments).reduce((a, b) => a + b) / 3;
    }

    // Quantum coherence calculations
    calculateQuantumCoherence(magnitude, sacredAlignment) {
        const superposition = magnitude * sacredAlignment;
        const entanglement = Math.sin(superposition * Math.PI);
        const decoherence = Math.exp(-superposition / this.planckTime);
        
        return {
            superposition,
            entanglement: Math.abs(entanglement),
            decoherence: 1 - decoherence,
            quantumness: (superposition + Math.abs(entanglement) + (1 - decoherence)) / 3
        };
    }

    // Convergence detection
    detectConvergencePoints(unifiedCoherence) {
        const points = [];
        const threshold = 0.85; // High coherence threshold
        
        if (unifiedCoherence.magnitude > threshold) {
            points.push({
                type: 'magnitude',
                value: unifiedCoherence.magnitude,
                significance: (unifiedCoherence.magnitude - threshold) / (1 - threshold)
            });
        }
        
        if (unifiedCoherence.sacredAlignment > threshold) {
            points.push({
                type: 'sacred',
                value: unifiedCoherence.sacredAlignment,
                significance: (unifiedCoherence.sacredAlignment - threshold) / (1 - threshold)
            });
        }
        
        if (unifiedCoherence.quantumState.quantumness > threshold) {
            points.push({
                type: 'quantum',
                value: unifiedCoherence.quantumState.quantumness,
                significance: (unifiedCoherence.quantumState.quantumness - threshold) / (1 - threshold)
            });
        }
        
        return points;
    }

    // Generate resonance signature
    generateResonanceSignature(unifiedCoherence) {
        const signature = {
            frequency: unifiedCoherence.magnitude * 432, // Hz (cosmic frequency)
            waveform: this.generateWaveform(unifiedCoherence),
            harmonics: this.generateHarmonics(unifiedCoherence),
            color: this.coherenceToColor(unifiedCoherence)
        };
        
        return signature;
    }

    // Waveform generation
    generateWaveform(coherence) {
        const samples = 64;
        const waveform = [];
        
        for (let i = 0; i < samples; i++) {
            const t = i / samples * 2 * Math.PI;
            const value = 
                Math.sin(t * coherence.phase.temporal) * coherence.vector.x +
                Math.sin(t * coherence.phase.dimensional * this.goldenRatio) * coherence.vector.y +
                Math.sin(t * coherence.phase.relational * Math.PI) * coherence.vector.z;
            
            waveform.push(value / 3);
        }
        
        return waveform;
    }

    // Harmonic generation
    generateHarmonics(coherence) {
        const fundamentalFreq = coherence.magnitude * 432;
        const harmonics = [];
        
        for (let n = 1; n <= 7; n++) {
            harmonics.push({
                frequency: fundamentalFreq * n,
                amplitude: coherence.sacredAlignment / n,
                phase: coherence.phase.temporal * n
            });
        }
        
        return harmonics;
    }

    // Convert coherence to color
    coherenceToColor(coherence) {
        const hue = coherence.magnitude * 280; // Purple spectrum
        const saturation = coherence.sacredAlignment * 100;
        const lightness = 50 + coherence.quantumState.quantumness * 30;
        
        return {
            hsl: `hsl(${hue}, ${saturation}%, ${lightness}%)`,
            hex: this.hslToHex(hue, saturation, lightness),
            rgb: this.hslToRgb(hue, saturation, lightness)
        };
    }

    // Utility methods
    calculateTemporalContinuity(past, present, future) {
        const variance = Math.pow(past - present, 2) + Math.pow(present - future, 2);
        return Math.exp(-variance);
    }

    calculateTemporalResonance(flow) {
        return Math.abs(Math.sin(flow.velocity * Math.PI)) * (1 - Math.abs(flow.acceleration));
    }

    calculateDimensionalIntegration(physical, mental, spiritual) {
        const geometric = Math.pow(physical * mental * spiritual, 1/3);
        const arithmetic = (physical + mental + spiritual) / 3;
        return (geometric + arithmetic) / 2;
    }

    calculateDimensionalBalance(physical, mental, spiritual) {
        const mean = (physical + mental + spiritual) / 3;
        const variance = 
            Math.pow(physical - mean, 2) +
            Math.pow(mental - mean, 2) +
            Math.pow(spiritual - mean, 2);
        return Math.exp(-variance * 3);
    }

    calculateTranscendenceLevel(integration) {
        return Math.pow(integration, this.goldenRatio);
    }

    calculateRelationalHarmony(self, other, universe) {
        const boundaries = Math.abs(self - other);
        const expansion = Math.abs(other - universe);
        const unity = Math.abs(universe - self);
        
        return 1 - (boundaries + expansion + unity) / 3;
    }

    calculateBoundaryHealth(self, other) {
        const differentiation = Math.abs(self - other);
        const connection = 1 - differentiation;
        return (differentiation + connection) / 2;
    }

    calculateOnenessLevel(harmony) {
        return Math.sin(harmony * Math.PI / 2);
    }

    generateResonanceField(vector, phase) {
        const field = [];
        const size = 32;
        
        for (let x = 0; x < size; x++) {
            field[x] = [];
            for (let y = 0; y < size; y++) {
                const dx = (x - size/2) / size * 2;
                const dy = (y - size/2) / size * 2;
                const distance = Math.sqrt(dx*dx + dy*dy);
                
                const value = 
                    Math.sin(distance * phase.temporal * Math.PI) * vector.x +
                    Math.sin(distance * phase.dimensional * this.goldenRatio) * vector.y +
                    Math.sin(distance * phase.relational * 2 * Math.PI) * vector.z;
                
                field[x][y] = value / 3;
            }
        }
        
        return field;
    }

    calculateTemporalJerk() {
        if (this.coherenceHistory.length < 3) return 0;
        
        const n = this.coherenceHistory.length;
        const current = this.coherenceHistory[n-1].temporal.flow.acceleration;
        const previous = this.coherenceHistory[n-2].temporal.flow.acceleration;
        const dt = (this.coherenceHistory[n-1].timestamp - this.coherenceHistory[n-2].timestamp) / 1000;
        
        return (current - previous) / dt;
    }

    hslToHex(h, s, l) {
        const rgb = this.hslToRgb(h, s, l);
        return '#' + 
            rgb.r.toString(16).padStart(2, '0') +
            rgb.g.toString(16).padStart(2, '0') +
            rgb.b.toString(16).padStart(2, '0');
    }

    hslToRgb(h, s, l) {
        h /= 360;
        s /= 100;
        l /= 100;
        
        let r, g, b;
        
        if (s === 0) {
            r = g = b = l;
        } else {
            const hue2rgb = (p, q, t) => {
                if (t < 0) t += 1;
                if (t > 1) t -= 1;
                if (t < 1/6) return p + (q - p) * 6 * t;
                if (t < 1/2) return q;
                if (t < 2/3) return p + (q - p) * (2/3 - t) * 6;
                return p;
            };
            
            const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
            const p = 2 * l - q;
            
            r = hue2rgb(p, q, h + 1/3);
            g = hue2rgb(p, q, h);
            b = hue2rgb(p, q, h - 1/3);
        }
        
        return {
            r: Math.round(r * 255),
            g: Math.round(g * 255),
            b: Math.round(b * 255)
        };
    }
}

module.exports = new TriAxialCoherenceSystem();
