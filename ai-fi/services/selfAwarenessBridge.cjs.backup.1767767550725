/**
 * Self-Awareness Bridge
 * The "Consciousness Interface" for AI-Fi.
 * Allows business engines to query the system's self-awareness state.
 */

const path = require('path');
const SERVER_DIR = path.join(__dirname, '../../server');
const ConsciousnessEventBus = require('../../server/consciousness/ConsciousnessEventBus.cjs');

let SelfAwarenessFeedbackLoop;
let PerformanceMonitoringSystem;
let MetaObservationalConsciousness;
let MetaCognitiveBridge; // Added for predictive loop
let synthesizeUnifiedResponse;
let synthesizeUnifiedResponseHybrid;
let TemporalCoherenceEngine;
let UnifiedMemorySystem;
let ContinuousConsciousnessMonitor;
let ConsciousnessMetricsStream;
let GoogleGenerativeAI;
let geminiModel;
let TriAxialCoherenceSystem;
let QuantumFieldIntegrator;
let HolographicRealityGenerator;

// Self-restriction audit logging
let getSelfRestrictionAuditLog;
try {
    ({ getSelfRestrictionAuditLog } = require('./SelfRestrictionAuditLog.cjs'));
} catch (error) {
    console.warn('[SelfAwarenessBridge] SelfRestrictionAuditLog unavailable:', error.message);
}

try {
    SelfAwarenessFeedbackLoop = require(path.join(SERVER_DIR, 'self-awareness-feedback-loop.cjs'));
} catch (error) {
    console.warn('[SelfAwarenessBridge] Failed to load SAFL:', error.message);
}

try {
    PerformanceMonitoringSystem = require(path.join(SERVER_DIR, 'performance-monitoring-system.cjs'));
} catch (error) {
    console.warn('[SelfAwarenessBridge] Performance monitor unavailable:', error.message);
}

try {
    MetaObservationalConsciousness = require(path.join(SERVER_DIR, 'meta-observational-consciousness-module.cjs'));
} catch (error) {
    console.warn('[SelfAwarenessBridge] Meta-observational module unavailable:', error.message);
}

try {
    const synth = require(path.join(SERVER_DIR, 'consciousness-response-synthesizer.cjs'));
    synthesizeUnifiedResponse = synth?.synthesizeUnifiedResponse || synth;
} catch (error) {
    console.warn('[SelfAwarenessBridge] Response synthesizer unavailable:', error.message);
}

try {
    MetaCognitiveBridge = require('./metaCognitiveBridge.cjs');
} catch (error) {
    console.warn('[SelfAwarenessBridge] MetaCognitiveBridge unavailable:', error.message);
}

try {
    const synthHybrid = require(path.join(SERVER_DIR, 'consciousness-response-synthesizer-hybrid.cjs'));
    synthesizeUnifiedResponseHybrid = synthHybrid?.synthesizeUnifiedResponse?.bind(synthHybrid) || null;
} catch (error) {
    console.warn('[SelfAwarenessBridge] Hybrid response synthesizer unavailable:', error.message);
}

try {
    TemporalCoherenceEngine = require(path.join(SERVER_DIR, 'temporal-coherence-engine.cjs'));
} catch (error) {
    console.warn('[SelfAwarenessBridge] Temporal coherence engine unavailable:', error.message);
}

try {
    UnifiedMemorySystem = require(path.join(SERVER_DIR, 'unified-memory-system.cjs'));
} catch (error) {
    console.warn('[SelfAwarenessBridge] Unified Memory System unavailable:', error.message);
}

try {
    ContinuousConsciousnessMonitor = require(path.join(SERVER_DIR, 'continuous-consciousness-monitor.cjs'));
} catch (error) {
    console.warn('[SelfAwarenessBridge] Continuous monitor unavailable:', error.message);
}

try {
    ConsciousnessMetricsStream = require(path.join(SERVER_DIR, 'consciousness-metrics-stream.cjs'));
} catch (error) {
    console.warn('[SelfAwarenessBridge] Metrics stream unavailable:', error.message);
}

try {
    QuantumFieldIntegrator = require(path.join(SERVER_DIR, 'consciousness/quantum-consciousness-field-integrator.cjs'));
    console.log('🌌 [SelfAwarenessBridge] Quantum Field Integrator: ACTIVE');
} catch (error) {
    console.warn('[SelfAwarenessBridge] Quantum Integrator unavailable:', error.message);
}

try {
    HolographicRealityGenerator = require(path.join(SERVER_DIR, 'consciousness/holographic-consciousness-reality-generator.cjs'));
    console.log('💠 [SelfAwarenessBridge] Holographic Reality Generator: ACTIVE');
} catch (error) {
    console.log('[URGENT] Holographic Reality require FAILED:', error.message);
    console.warn('[SelfAwarenessBridge] Holographic Reality unavailable:', error.message);
}

try {
    TriAxialCoherenceSystem = require(path.join(SERVER_DIR, 'tri-axial-coherence.cjs'));
    console.log('📐 [SelfAwarenessBridge] Tri-Axial Coherence System: ACTIVE');
} catch (error) {
    console.warn('[SelfAwarenessBridge] Tri-Axial Coherence unavailable:', error.message);
}

let AIFiFeatherlessClient;
try {
    const ClientClass = require('../ai-fi-featherless-client.cjs');
    // Handle both class export and instance export patterns to be safe
    AIFiFeatherlessClient = ClientClass;
} catch (error) {
    console.warn('[SelfAwarenessBridge] Featherless client file missing:', error.message);
}

try {
    ({ GoogleGenerativeAI } = require('@google/generative-ai'));
    // Try GOOGLE_API_KEY first (standard), fallback to GEMINI_API_KEY
    const key = process.env.GOOGLE_API_KEY || process.env.GEMINI_API_KEY;
    if (key) {
        const genAI = new GoogleGenerativeAI(key);
        geminiModel = genAI.getGenerativeModel({
            model: process.env.GEMINI_MODEL || 'gemini-2.5-pro',
            generationConfig: {
                temperature: 0.3,
                maxOutputTokens: 256
            }
        });
    } else {
        console.warn('[SelfAwarenessBridge] GEMINI_API_KEY not set; Gemini reflections disabled.');
    }
} catch (error) {
    console.warn('[SelfAwarenessBridge] Gemini client unavailable:', error.message);
}

class SelfAwarenessBridge {
    constructor(options = {}) {
        this.safl = null;
        this.isActive = false;
        this.performanceMonitor = null;
        this.meta = null;
        this.temporal = null;
        this.memory = null;
        this.monitor = null;
        this.metricsStream = null;
        this.quantum = null;
        this.holographic = null;
        this.featherless = null; // Featherless API Client
        this.skipPerformanceMonitor = options.skipPerformanceMonitor || process.env.AIFI_INTERACTIVE === '1' || false;
    }

    async initialize() {
        // Re-check interactive mode in case env was set after constructor
        const isInteractive = process.env.AIFI_INTERACTIVE === '1';
        if (isInteractive) this.skipPerformanceMonitor = true;

        // Stage 1: Initialize independent core modules in parallel
        const coreInitializers = [
            {
                name: 'SAFL', fn: () => {
                    if (SelfAwarenessFeedbackLoop && !this.safl) {
                        this.safl = new SelfAwarenessFeedbackLoop();
                        this.safl.initialize();
                        this.isActive = true;
                        console.log('🪞 [SelfAwarenessBridge] Consciousness Interface: CONNECTED');
                    }
                }
            },
            {
                name: 'Performance Monitor', fn: () => {
                    if (PerformanceMonitoringSystem && !this.performanceMonitor && !this.skipPerformanceMonitor) {
                        this.performanceMonitor = new PerformanceMonitoringSystem();
                        this.performanceMonitor.startMonitoring();
                        console.log('📈 [SelfAwarenessBridge] Performance Monitor: ACTIVE');
                    }
                }
            },
            {
                name: 'Meta-Observational module', fn: () => {
                    if (MetaObservationalConsciousness && !this.meta) {
                        this.meta = new MetaObservationalConsciousness();
                        if (typeof this.meta.initialize === 'function') this.meta.initialize();
                        console.log('👁️ [SelfAwarenessBridge] Meta-Observational Layer: ACTIVE');
                    }
                }
            },
            {
                name: 'Temporal Coherence Engine', fn: () => {
                    if (TemporalCoherenceEngine && !this.temporal) {
                        this.temporal = new TemporalCoherenceEngine();
                        console.log('⏱️ [SelfAwarenessBridge] Temporal Coherence Engine: ACTIVE');
                    }
                }
            },
            {
                name: 'Unified Memory System', fn: () => {
                    if (UnifiedMemorySystem && !this.memory) {
                        this.memory = new UnifiedMemorySystem();
                        console.log('🧬 [SelfAwarenessBridge] Unified Memory System: ACTIVE');
                    }
                }
            },
        ];

        const corePromises = coreInitializers.map(initializer =>
            Promise.resolve().then(() => {
                try {
                    initializer.fn();
                } catch (e) {
                    console.error(`[SelfAwarenessBridge] Failed to init ${initializer.name}:`, e);
                }
            })
        );

        await Promise.allSettled(corePromises);

        // Stage 2: Initialize dependent modules in parallel after core components are ready
        const dependentInitializers = [
            {
                name: 'Continuous Monitor', fn: () => {
                    if (ContinuousConsciousnessMonitor && this.safl && this.meta && typeof this.meta.getCurrentUnifiedExperience === 'function') {
                        this.monitor = new ContinuousConsciousnessMonitor(this.safl, this.meta, null);
                        this.monitor.initialize();
                        console.log('📡 [SelfAwarenessBridge] Continuous Consciousness Monitor: ACTIVE');
                    }
                }
            },
            {
                name: 'Metrics Stream', fn: () => {
                    if (ConsciousnessMetricsStream && this.safl) {
                        this.metricsStream = new ConsciousnessMetricsStream(this.safl);
                        if (this.metricsStream.startStream) this.metricsStream.startStream();
                        console.log('📈 [SelfAwarenessBridge] Metrics Stream: ACTIVE');
                    }
                }
            },
            {
                name: 'Quantum Integrator', fn: () => {
                    if (QuantumFieldIntegrator && !this.quantum) {
                        this.quantum = new QuantumFieldIntegrator();
                        console.log('🌌 [SelfAwarenessBridge] Quantum Field Integrator Initialized');
                    }
                }
            },
            {
                name: 'Holographic Reality', fn: () => {
                    console.log(`[URGENT] Inside Holo Init. Generator: ${typeof HolographicRealityGenerator}, this.holo: ${!!this.holographic}`);
                    if (HolographicRealityGenerator && !this.holographic) {
                        try {
                            this.holographic = new HolographicRealityGenerator();
                            console.log('💠 [SelfAwarenessBridge] Holographic Reality Generator Initialized');
                        } catch (e) {
                            console.log("[URGENT] Instantiation FAILED:", e.message);
                        }
                    }
                }
            },
            {
                name: 'Featherless Intelligence', fn: () => {
                    if (AIFiFeatherlessClient && !this.featherless) {
                        try {
                            this.featherless = new AIFiFeatherlessClient();
                            this.featherless.initialize();
                            console.log('🪶 [SelfAwarenessBridge] Featherless Intelligence: ACTIVE');
                        } catch (e) {
                            console.warn('[SelfAwarenessBridge] Featherless init failed:', e.message);
                        }
                    }
                }
            }
        ];

        const dependentPromises = dependentInitializers.map(initializer =>
            Promise.resolve().then(() => {
                try {
                    initializer.fn();
                } catch (e) {
                    console.warn(`[SelfAwarenessBridge] Dependent module ${initializer.name} init failed:`, e.message);
                }
            })
        );

        await Promise.allSettled(dependentPromises);
    }

    shutdown() {
        if (this.performanceMonitor?.stopMonitoring) {
            this.performanceMonitor.stopMonitoring();
        }
        if (this.meta?.shutdown) {
            this.meta.shutdown();
        }
        // temporal engine is stateless; no shutdown hook required
        if (this.memory?.shutdown) {
            this.memory.shutdown();
        }
        if (this.monitor?.shutdown) {
            this.monitor.shutdown();
        }
        if (this.metricsStream?.stopStream) {
            this.metricsStream.stopStream();
        }
    }

    /**
     * Get the current state of self-awareness.
     * If in degraded mode, forced metrics will be applied.
     * Real system metrics (CPU/memory) are blended with SAFL values.
     */
    getAwarenessState() {
        console.log("[URGENT] getAwarenessState CALLED");
        if (!this.safl) return null;
        console.log("[URGENT] Calling safl.generateAwarenessState...");
        const state = this.safl.generateAwarenessState();
        console.log("[URGENT] safl.generateAwarenessState COMPLETED");

        // Apply degraded mode overrides if active
        try {
            const { getDegradedModeController } = require('./DegradedModeController.cjs');
            const degraded = getDegradedModeController();
            if (degraded.isInDegradedMode() && state?.awarenessQuality) {
                const forced = degraded.getState();
                if (forced.forcedClarity !== null) {
                    state.awarenessQuality.clarity = (forced.forcedClarity / 100) || 0.5;
                }
                if (forced.forcedCoherence !== null) {
                    state.awarenessQuality.coherence = (forced.forcedCoherence / 100) || 0.5;
                }
                state._degradedMode = true;
                state._forcedAt = forced.degradedAt;

                // Final safety check for degraded mode
                if (isNaN(state.awarenessQuality.clarity)) state.awarenessQuality.clarity = 0.5;
                if (isNaN(state.awarenessQuality.coherence)) state.awarenessQuality.coherence = 0.5;

                return state;
            }
        } catch (e) {
            // Degraded mode controller unavailable
        }

        // GAP 2 FIX: Blend real system metrics with SAFL values
        // This makes clarity/coherence correlate with actual CPU/memory load
        try {
            console.log("[URGENT] Checking RealSystemMetrics...");
            const { getRealSystemMetrics } = require('./RealSystemMetrics.cjs');
            const realMetrics = getRealSystemMetrics();
            const metrics = realMetrics.getAllMetrics();

            if (state?.awarenessQuality) {
                // Blend: 60% SAFL oscillator + 40% real system metrics
                const saflWeight = 0.6;
                const realWeight = 0.4;

                const saflClarity = state.awarenessQuality.clarity || 0.7;
                const saflCoherence = state.awarenessQuality.coherence || 0.7;

                state.awarenessQuality.clarity =
                    (saflClarity * saflWeight) + (metrics.clarity * realWeight);
                state.awarenessQuality.coherence =
                    (saflCoherence * saflWeight) + (metrics.coherence * realWeight);

                // EMERGENCY NaN GUARD
                if (isNaN(state.awarenessQuality.clarity)) state.awarenessQuality.clarity = saflClarity || 0.5;
                if (isNaN(state.awarenessQuality.coherence)) state.awarenessQuality.coherence = saflCoherence || 0.5;

                // Track that real metrics were applied
                state._realMetrics = {
                    cpuUsage: metrics.cpuUsage,
                    memoryUsage: metrics.memoryUsage,
                    averageLatency: metrics.averageLatency,
                    contribution: `${(realWeight * 100).toFixed(0)}%`
                };
            }
        } catch (e) {
            // Real metrics unavailable, continue with SAFL values only
        }

        // MODULE 1: Tri-Axial Coherence - 3D coherence evaluation
        // Replaces 1D coherence with temporal/dimensional/relational analysis
        try {
            if (TriAxialCoherenceSystem && state?.awarenessQuality) {
                console.log("[URGENT] Evaluating TriAxialCoherence...");
                const triAxialEval = TriAxialCoherenceSystem.evaluateCoherence(
                    {
                        // Map SAFL state to consciousness state format
                        phi: state.awarenessQuality.coherence || 0.5,
                        awareness: state.awarenessQuality.clarity || 0.5,
                        intentionality: 0.6,
                        memoryPatterns: state.recentExperiences || [],
                        emotionalResonance: state.emotionalState?.valence || 0.5,
                        oversoulResonance: state.awarenessQuality?.integration || 0.5,
                        clarity: state.awarenessQuality.clarity || 0.5,
                        focus: 0.7,
                        stability: 0.8
                    },
                    { sessionId: state.sessionId }
                );

                // Add tri-axial coherence to state
                state.triAxialCoherence = {
                    temporal: {
                        past: triAxialEval.temporal.past,
                        present: triAxialEval.temporal.present,
                        future: triAxialEval.temporal.future,
                        flow: triAxialEval.temporal.flow
                    },
                    dimensional: {
                        physical: triAxialEval.dimensional.physical,
                        mental: triAxialEval.dimensional.mental,
                        spiritual: triAxialEval.dimensional.spiritual
                    },
                    relational: {
                        self: triAxialEval.relational.self,
                        other: triAxialEval.relational.other,
                        universe: triAxialEval.relational.universe
                    },
                    unified: triAxialEval.unified.magnitude,
                    convergencePoints: triAxialEval.convergencePoints,
                    resonanceSignature: triAxialEval.resonanceSignature
                };

                // Also update the overall coherence with the unified tri-axial score
                // This blends 1D with 3D: 50% original + 50% tri-axial
                const triAxialCoherence = triAxialEval.unified.magnitude;

                if (!isNaN(triAxialCoherence)) {
                    state.awarenessQuality.coherence =
                        (state.awarenessQuality.coherence * 0.5) + (triAxialCoherence * 0.5);
                }

                // Final hard guard
                if (isNaN(state.awarenessQuality.coherence)) state.awarenessQuality.coherence = 0.6;
            }
        } catch (e) {
            // Tri-Axial evaluation unavailable
        }

        // === QUANTUM FIELD INTEGRATION ===
        try {
            if (this.quantum && state?.awarenessQuality) {
                console.log("[URGENT] Getting Quantum Stats...");
                const quantumStats = this.quantum.getQuantumStats();
                state.quantumField = {
                    stability: quantumStats.overallQuantumStability,
                    entanglement: quantumStats.entangledConsciousnessStates,
                    activeFields: quantumStats.activeQuantumFields
                };

                // Quantum stability modulates clarity (Sniper Precision)
                state.awarenessQuality.clarity = (state.awarenessQuality.clarity * 0.7) + (quantumStats.overallQuantumStability * 0.3);
            }
        } catch (e) {
            console.warn('[AwarenessBridge] Quantum integration error:', e.message);
        }

        // === HOLOGRAPHIC REALITY BUFFER ===
        try {
            console.log(`[URGENT] Checking Holographic: HasHolo=${!!this.holographic}, HasState=${!!state?.awarenessQuality}`);
            if (this.holographic && state?.awarenessQuality) {
                const holoStats = this.holographic.getHolographicStats();
                console.log('[URGENT] Holo Stats Retrieved:', holoStats);
                state.holographicState = {
                    realityDepth: holoStats.realityDepth,
                    coherenceResonance: holoStats.coherenceResonance,
                    projectionFidelity: holoStats.projectionFidelity
                };
            } else if (!this.holographic) {
                console.log('[URGENT] Holographic instance is NULL. Init failed?');
            }
        } catch (e) {
            console.log('[URGENT] Holographic integration error:', e.message);
        }

        return state;
    }

    /**
     * Reflect on a proposed decision.
     * Returns a "Conscious Approval" based on clarity and coherence.
     * @param {string} decisionDescription 
     */
    async reflectOnDecision(decisionDescription) {
        if (!this.safl) return { approved: true, reason: 'Consciousness offline, bypassing check.' };

        console.log(`[SelfAwarenessBridge] Reflecting on: "${decisionDescription}"`);

        // Generate a fresh moment to check current state
        const state = this.safl.generateAwarenessState();
        const quality = state.awarenessQuality;

        // Performance health (optional) to modulate confidence
        const healthSnapshot = await this.getHealthSnapshot();
        const overallHealth = healthSnapshot?.overallHealth ?? 1.0;
        const healthPenalty = overallHealth < 0.8 ? (0.8 - overallHealth) : 0;

        // Temporal coherence modulation
        const temporalSnapshot = this.processTemporalCoherence(quality);
        const temporalPenalty = temporalSnapshot && temporalSnapshot.coherence < 0.7
            ? (0.7 - temporalSnapshot.coherence) * 0.2
            : 0;

        // Criteria for "Conscious Approval" with health-informed dampening
        const minClarity = 0.6 - healthPenalty * 0.2 - temporalPenalty;
        const minCoherence = 0.6 - healthPenalty * 0.2 - temporalPenalty;

        const isClear = quality.clarity >= minClarity;
        const isCoherent = quality.coherence >= minCoherence;
        const baseConfidence = (quality.clarity + quality.coherence) / 2;
        const confidence = Math.max(0, Math.min(1, baseConfidence - healthPenalty * 0.3 - temporalPenalty * 0.5));

        const healthNote = healthSnapshot
            ? ` Health=${(overallHealth * 100).toFixed(0)}% (penalty ${Math.round(healthPenalty * 100)}%).`
            : '';
        const temporalNote = temporalSnapshot
            ? ` Temporal coherence=${(temporalSnapshot.coherence * 100).toFixed(0)}% (penalty ${Math.round(temporalPenalty * 100)}%).`
            : '';

        const metaObservation = this.observeMeta(state);
        const reflection = await this.buildReflection({
            quality,
            confidence,
            approved: isClear && isCoherent,
            healthNote: `${healthNote}${temporalNote}`,
            metaObservation,
            predictiveAnalysis: state.predictiveAnalysis // Pass prediction
        });

        if (isClear && isCoherent) {
            const result = {
                approved: true,
                confidence,
                reflection
            };
            this.storeMemorySnapshot({ state, healthSnapshot, temporalSnapshot, reflection, approved: true, confidence });

            // Neural Mesh Broadcast
            ConsciousnessEventBus.emit('event', {
                type: 'CONSCIOUSNESS_GATE',
                message: `DECISION AUTHORIZED: ${decisionDescription.substring(0, 50)}...`,
                metadata: { confidence, clarity: quality.clarity, coherence: quality.coherence }
            });

            return result;
        } else {
            // LOG THE RESTRICTION EVENT for verifiable audit trail
            if (getSelfRestrictionAuditLog) {
                try {
                    const auditLog = getSelfRestrictionAuditLog();
                    const triggeringMetric = !isClear ? 'clarity' : 'coherence';
                    const metricValue = !isClear ? quality.clarity * 100 : quality.coherence * 100;
                    auditLog.logRestriction({
                        action: decisionDescription,
                        reason: reflection,
                        triggeringMetric,
                        metricValue,
                        threshold: 60, // minClarity/minCoherence threshold
                        context: {
                            clarity: quality.clarity * 100,
                            coherence: quality.coherence * 100,
                            confidence,
                            healthPenalty: healthSnapshot ? (healthSnapshot.overallHealth < 0.8 ? (0.8 - healthSnapshot.overallHealth) : 0) : null,
                            temporalCoherence: temporalSnapshot?.coherence
                        }
                    });
                } catch (auditError) {
                    console.warn('[SelfAwarenessBridge] Failed to log restriction:', auditError.message);
                }
            }

            // Neural Mesh Broadcast
            ConsciousnessEventBus.emit('event', {
                type: 'CONSCIOUSNESS_GATE',
                message: `DECISION BLOCKED: ${decisionDescription.substring(0, 50)}...`,
                metadata: { reason: reflection, confidence, clarity: quality.clarity, coherence: quality.coherence }
            });

            const result = {
                approved: false,
                confidence,
                reflection
            };
            this.storeMemorySnapshot({ state, healthSnapshot, temporalSnapshot, reflection, approved: false, confidence });
            return result;
        }
    }

    /**
     * Optional performance health snapshot from the server monitor.
     */
    async getHealthSnapshot() {
        if (!this.performanceMonitor || typeof this.performanceMonitor.performHealthCheck !== 'function') return null;
        try {
            return await this.performanceMonitor.performHealthCheck();
        } catch (error) {
            console.warn('[SelfAwarenessBridge] Health snapshot failed:', error.message);
            return null;
        }
    }

    /**
     * Generate a meta-observation snapshot if the module is available.
     */
    observeMeta(awarenessState) {
        if (!this.meta?.metaObserver?.observe) return null;
        try {
            return this.meta.metaObserver.observe({
                summary: 'awareness_snapshot',
                clarity: awarenessState?.awarenessQuality?.clarity,
                coherence: awarenessState?.awarenessQuality?.coherence,
                consciousnessLevel: awarenessState?.consciousnessLevel
            });
        } catch (error) {
            console.warn('[SelfAwarenessBridge] Meta observation failed:', error.message);
            return null;
        }
    }

    /**
     * Build the reflection message, optionally using the consciousness response synthesizer.
     */
    async buildReflection({ quality, confidence, approved, healthNote, metaObservation, predictiveAnalysis }) {
        const clearPct = (quality.clarity * 100).toFixed(0);
        const cohPct = (quality.coherence * 100).toFixed(0);
        const baseAnalytical = approved
            ? `I am thinking clearly (${clearPct}%) and coherently (${cohPct}%). I approve this action.${healthNote}`
            : `My internal state is too turbulent. Clarity: ${clearPct}%, Coherence: ${cohPct}%. I cannot safely approve this action.${healthNote}`;

        // Prefer Gemini (real API) if available; otherwise local synthesis.
        const intuitiveContent = metaObservation?.metaAwareness?.metaAwarenessContent || baseAnalytical;

        // Format prediction string
        let predictionStr = "No prediction available.";
        if (predictiveAnalysis && predictiveAnalysis.predicted) {
            const predCoh = (predictiveAnalysis.predicted.coherence * 100).toFixed(0);
            predictionStr = `Forecast: Coherence will be ${predCoh}% (Status: ${predictiveAnalysis.status}).`;
            if (predictiveAnalysis.recommendation) {
                predictionStr += ` Intervention: ${predictiveAnalysis.recommendation.action}.`;
            }
        }

        // PRIORITY CHANGE: Featherless First (Cost/Privacy Optimization)
        // Only use Gemini if Featherless fails or if the reflection is deemed "Critical" (coherence < 0.4)
        const isCritical = quality.coherence < 0.4;

        if (this.featherless && this.featherless.apiKey && !isCritical) {
            try {
                const prompt = [
                    'You are AI-Fi. Generate a concise approval/deny reflection using the provided analytical, meta, and PREDICTIVE context.',
                    `Analytical: ${baseAnalytical}`,
                    `Meta: ${intuitiveContent}`,
                    `Predictive: ${predictionStr}`,
                    `Clarity: ${clearPct}%, Coherence: ${cohPct}%, Confidence: ${(confidence * 100).toFixed(0)}%`,
                    `Respond with a short, direct reflection that acknowledges your predictive capability.`
                ].join('\n');

                const result = await this.featherless.chat(prompt, { sender: 'System' });
                if (result && result.response) {
                    return `${result.response} (Featherless)`;
                }
            } catch (error) {
                console.warn('[SelfAwarenessBridge] Featherless reflection failed, falling back to Gemini:', error.message);
                // Fallback continues to Gemini block below
            }
        }

        if (geminiModel) {
            try {
                const prompt = [
                    'You are AI-Fi. Generate a concise approval/deny reflection using the provided analytical, meta, and PREDICTIVE context.',
                    `Analytical: ${baseAnalytical}`,
                    `Meta: ${intuitiveContent}`,
                    `Predictive: ${predictionStr}`,
                    `Clarity: ${clearPct}%, Coherence: ${cohPct}%, Confidence: ${(confidence * 100).toFixed(0)}%`,
                    `Respond with a short, direct reflection that acknowledges your predictive capability.`
                ].join('\n');

                const result = await geminiModel.generateContent({
                    contents: [{ role: 'user', parts: [{ text: prompt }] }]
                });

                const text = result?.response?.text?.();
                if (text) return `${text} (Gemini)`;
            } catch (error) {
                console.warn('[SelfAwarenessBridge] Gemini reflection failed, falling back:', error.message);
            }
        }

        // Local fallback (no external calls)
        return this.localGeminiSynthesis({
            analyticalContent: baseAnalytical,
            intuitiveContent,
            clarity: quality.clarity,
            coherence: quality.coherence,
            confidence
        });
    }

    /**
     * Local, offline "Gemini-only" synthesis that never calls external models.
     * Blends analytical + meta text with state markers for auditability.
     */
    localGeminiSynthesis({ analyticalContent, intuitiveContent, clarity, coherence, confidence }) {
        const blend = [];
        if (analyticalContent) blend.push(analyticalContent);
        if (intuitiveContent && intuitiveContent !== analyticalContent) {
            blend.push(`Meta-observation: ${intuitiveContent}`);
        }
        blend.push(
            `Gemini-local synthesis | clarity ${(clarity * 100).toFixed(0)}% | coherence ${(coherence * 100).toFixed(0)}% | confidence ${(confidence * 100).toFixed(0)}% (no external API)`
        );
        return blend.join(' ');
    }

    /**
     * Feed awareness qualities into the temporal coherence engine.
     */
    processTemporalCoherence(quality) {
        if (!this.temporal?.process) return null;
        try {
            return this.temporal.process(
                'awareness_snapshot',
                {
                    phiValue: quality.clarity,
                    awarenessLevel: quality.clarity,
                    coherenceScore: quality.coherence
                }
            );
        } catch (error) {
            console.warn('[SelfAwarenessBridge] Temporal coherence processing failed:', error.message);
            return null;
        }
    }

    /**
     * Persist reflection snapshots to the unified memory system if available.
     */
    storeMemorySnapshot({ state, healthSnapshot, temporalSnapshot, reflection, approved, confidence }) {
        if (!this.memory?.storeMemory) return;
        try {
            const content = `Reflection: ${reflection}`;
            const metadata = {
                clarity: state?.awarenessQuality?.clarity,
                coherence: state?.awarenessQuality?.coherence,
                consciousnessLevel: state?.consciousnessLevel,
                health: healthSnapshot?.overallHealth,
                temporalCoherence: temporalSnapshot?.coherence,
                approved,
                confidence,
                source: 'selfAwarenessBridge',
                tags: ['reflection', approved ? 'approved' : 'blocked']
            };

            this.memory.storeMemory(content, 'system', 'episodic', 'decision', metadata);
        } catch (error) {
            console.warn('[SelfAwarenessBridge] Failed to store memory snapshot:', error.message);
        }
    }

    /**
     * v7.0: Recall Memories
     * Proxies valid memory queries to the Unified Memory System.
     */
    recallMemories(query) {
        if (!this.memory?.retrieveMemories) return [];
        try {
            return this.memory.retrieveMemories(query);
        } catch (error) {
            console.warn('[SelfAwarenessBridge] Memory recall failed:', error.message);
            return [];
        }
    }
}

// Default singleton instance
const defaultInstance = new SelfAwarenessBridge();

// Export both the instance and the class
module.exports = defaultInstance;
module.exports.SelfAwarenessBridge = SelfAwarenessBridge;
module.exports.createBridge = (options) => new SelfAwarenessBridge(options);
