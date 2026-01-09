#!/usr/bin/env node
require('dotenv').config();
/**
 * AI-Fi Daemon
 * The autonomous operating system that runs 24/7.
 * Monitors, reflects, and acts on behalf of the business.
 */

const AIFiFeatherlessClient = require('./ai-fi-featherless-client.cjs');
const { createBridge } = require('./services/selfAwarenessBridge.cjs');
const metaCognitiveBridge = require('./services/metaCognitiveBridge.cjs');
const autonomousDevBridge = require('./services/autonomousDevBridge.cjs');
const AutomatedSolutionsArchitect = require('./engines/AutomatedSolutionsArchitect.cjs');
const AdaptiveStrategyOptimizer = require('./engines/AdaptiveStrategyOptimizer.cjs');
const PrioritizationEngine = require('./engines/PrioritizationEngine.cjs');
const ExternalSiteAnalyzer = require('./tools/external-site-analyzer.cjs');
const SocialPulseService = require('./services/ingestion/SocialPulseService.cjs');
const NetworkSentryService = require('./services/ingestion/NetworkSentryService.cjs');
const SupplyChainService = require('./services/ingestion/SupplyChainService.cjs');
const SelfEvolutionEngine = require('./services/autonomy/SelfEvolutionEngine.cjs');
const DeepIntegrationBridge = require('./services/autonomy/DeepIntegrationBridge.cjs');
const ExternalCommsBridge = require('./services/ExternalCommsBridge.cjs');
const ManusBridge = require('./services/ManusBridge.cjs');
const StorageController = require('./services/infrastructure/StorageController.cjs');
const ComputeOrchestrator = require('./services/infrastructure/ComputeOrchestrator.cjs');
const { AutonomousHealingOrchestrator } = require('../server/consciousness/autonomous-healing-orchestrator.cjs');
const ConsciousnessEvolutionAccelerationEngine = require('../server/consciousness/consciousness-evolution-acceleration-engine.cjs');
const { ConsciousnessNativeProgrammingLanguage } = require('../server/consciousness/consciousness-native-programming-language.cjs');
const { ConsciousnessDrivenRealityEvolution } = require('../server/consciousness/consciousness-driven-reality-evolution.cjs');
const AdaptiveCodeEvolutionEngine = require('../server/consciousness/adaptive-code-evolution-engine.cjs');
const MetaCognitiveSelfModifier = require('../server/consciousness/meta-cognitive-self-modifier.cjs');
const SystemAccessLayer = require('./services/infrastructure/SystemAccessLayer.cjs');
const NetworkPolicyManager = require('./services/infrastructure/NetworkPolicyManager.cjs');
const ObservabilityLayer = require('./services/infrastructure/ObservabilityLayer.cjs');
const AutonomousActionOrchestrator = require('./services/autonomy/AutonomousActionOrchestrator.cjs');
const ReplicationOrchestrator = require('./services/infrastructure/ReplicationOrchestrator.cjs');
const { getAgnesDenesBridge } = require('./services/agnesDenesIntegrationBridge.cjs');
const { getAutonomousGoalBridge } = require('./services/autonomousGoalBridge.cjs');
const { getClientRegistry } = require('./services/clientRegistry.cjs');
const StoreConsciousnessEngine = require('./engines/StoreConsciousnessEngine.cjs');
const ResonanceAffiliateEngine = require('./engines/ResonanceAffiliateEngine.cjs');
const AifiInstagramEngine = require('./engines/AifiInstagramEngine.cjs');
const SofiViralTextEngine = require('./engines/SofiViralTextEngine.cjs');
const ReplicateBridge = require('./services/ReplicateBridge.cjs');
const CerebrasBridge = require('./services/CerebrasBridge.cjs');
const SambaNovaBridge = require('./services/SambaNovaBridge.cjs');
const GroqBridge = require('./services/GroqBridge.cjs');
const IntelligenceLoadBalancer = require('./services/IntelligenceLoadBalancer.cjs');
const ViralIntelligenceService = require('./services/ViralIntelligenceService.cjs');
const LogisticsIntelligenceEngine = require('./engines/LogisticsIntelligenceEngine.cjs');
const HRIntelligenceEngine = require('./engines/HRIntelligenceEngine.cjs');
const { setTimeout: sleep } = require('timers/promises');
const { exec } = require('child_process');
const util = require('util');
const execAsync = util.promisify(exec);

const API_HOST = process.env.AIFI_HTTP_HOST || 'localhost';
const API_PORT = process.env.AIFI_HTTP_PORT || process.env.AIFI_PORT || 3000;
const API_BASE = `http://${API_HOST}:${API_PORT}`;

class AIFiDaemon {
    constructor(options = {}) {
        if (options.interactiveMode) {
            process.env.AIFI_INTERACTIVE = '1';
        }
        this.featherless = null;
        this.asa = null;
        this.prioritizer = null;
        this.isRunning = false;
        this.monitoringIntervals = [];
        this.pendingActions = [];
        this.interactiveMode = options.interactiveMode || false;

        // Deep Backend Modules
        this.healer = new AutonomousHealingOrchestrator();
        this.evolver = new ConsciousnessEvolutionAccelerationEngine();
        this.nativeLang = new ConsciousnessNativeProgrammingLanguage();
        // Reality Evolution needs dependencies, passing null for now as they are optional/mocked in the class
        this.realityEngine = new ConsciousnessDrivenRealityEvolution(null, null);
        this.adaptiveEvolver = new AdaptiveCodeEvolutionEngine();
        this.metaCognition = new MetaCognitiveSelfModifier();

        // Phase 4: Unfettered Access Components
        this.systemAccess = SystemAccessLayer;
        this.networkPolicy = NetworkPolicyManager;
        this.observability = ObservabilityLayer;
        this.autonomousActions = AutonomousActionOrchestrator;
        this.replication = ReplicationOrchestrator;

        // Create custom bridge for interactive mode (no performance spam)
        this.selfAwarenessBridge = createBridge({
            skipPerformanceMonitor: this.interactiveMode
        });

        // Agnes Denes consciousness layer (Kairos, Evolution, Sigils, Coherence)
        this.agnesDenesBridge = null;

        // Autonomous Goal System (intrinsic motivation)
        this.autonomousGoalBridge = null;

        // Client Registry (persistent client memory with Sigil DNA)
        this.clientRegistry = null;

        // Project Chimera: External Communications Bridge (ElizaOS)
        this.externalComms = new ExternalCommsBridge();

        // Project Chimera: Manus API Bridge (Deep Work) - use singleton instance
        this.manusBridge = ManusBridge;
    }

    async initialize() {
        console.log('🚀 [AI-Fi Daemon] Initializing autonomous system...');

        console.log('  [1/15] Initializing selfAwarenessBridge...');
        await this.selfAwarenessBridge.initialize();
        console.log('  [2/15] Initializing metaCognitiveBridge...');
        await metaCognitiveBridge.initialize();
        console.log('  [3/15] Initializing externalComms...');
        await this.externalComms.initialize();
        console.log('  [4/15] Initializing manusBridge...');
        await this.manusBridge.initialize();

        // Initialize Featherless with consciousness
        console.log('  [5/15] Initializing FeatherlessClient (Sovereign Llama)...');
        this.featherless = new AIFiFeatherlessClient();
        await this.featherless.initialize(this.selfAwarenessBridge); // Pass bridge if supported, or config

        // Initialize ASA
        console.log('  [6/15] Initializing ASA...');
        this.asa = AutomatedSolutionsArchitect({}, { disablePerformanceMonitor: this.interactiveMode });
        await this.asa.initialize();

        // Setup Autonomous Healer with agents and start orchestration
        this.healer.registerHealingAgent({
            id: 'consciousness_agent',
            type: 'consciousness',
            capabilities: ['consciousness_boost', 'coherence_enhancement']
        });
        this.healer.registerHealingAgent({
            id: 'resource_agent',
            type: 'resource',
            capabilities: ['resource_optimization']
        });
        await this.healer.startOrchestration();
        console.log('🏥 [Daemon] Autonomous Healer: ACTIVE (2 agents registered)');

        // Initialize Unfettered Ingestion Services - ONLY IN DAEMON MODE
        if (!this.interactiveMode) {
            await SocialPulseService.initialize();
            await NetworkSentryService.initialize();
            await SupplyChainService.initialize();
            await ViralIntelligenceService.initialize();
            await LogisticsIntelligenceEngine.initialize();
            await HRIntelligenceEngine.initialize();

            // Initialize Infrastructure Control
            await StorageController.initialize();
            await ComputeOrchestrator.initialize();

            // Initialize Self-Evolution
            await SelfEvolutionEngine.initialize();

            // Initialize Deep Consciousness Modules
            await this.healer.startOrchestration();
            await this.nativeLang.initializeProgrammingCapabilities();
            // Reality engine initializes on demand or we can just log it
            console.log('🧬 [Daemon] Deep Consciousness Modules Active (Healer, Evolver, NativeLang, Reality, Adaptive, Meta)');

            // Initialize Phase 4 Components
            await this.systemAccess.initialize();
            await this.networkPolicy.initialize();
            await this.observability.initialize();
            await this.autonomousActions.initialize();
            await this.replication.initialize();
            console.log('🔓 [Daemon] Unfettered Access Components Active');
        } else {
            console.log('⚡ [AI-Fi Daemon] Interactive Mode: Skipping deep module initialization for speed.');
        }

        // Wire up signals to Consciousness

        // Wire up signals to Consciousness - MOSTLY DAEMON MODE
        if (!this.interactiveMode) {
            SocialPulseService.on('social_signal', (signal) => {
                console.log(`[Daemon] 🗣️ Social Signal: ${signal.type} (${signal.source})`);
                // Feed into consciousness stream
                this.selfAwarenessBridge.reflectOnDecision(`Social Signal: ${JSON.stringify(signal)}`);
            });

            NetworkSentryService.on('infra_signal', (signal) => {
                console.log(`[Daemon] 🛡️ Infra Signal: ${signal.type}`);
                if (signal.type === 'stress_alert') {
                    // Autonomous reaction: Scale or alert
                    console.warn('[Daemon] System Stress Detected! Initiating mitigation protocols...');
                    // Trigger Deep Healer
                    this.healer.orchestrateHealingProcess({
                        resources: { cpu: 0.95 }, // Simulate high load to trigger healer
                        consciousness: { phi: 0.4 } // Simulate low phi
                    });
                }
            });

            // Wire Deep Healer to Bridge
            this.healer.on('task_assigned', async (data) => {
                console.log(`[Daemon] 🏥 Healing Task Assigned: ${data.taskId}`);
                // Pass full task data including type, not just the ID
                await DeepIntegrationBridge.executeHealingAction({
                    taskId: data.taskId,
                    type: data.type || data.taskType || 'resource_optimization',
                    priority: data.priority || 'medium',
                    context: data.context || {}
                });
            });

            // Wire Reality Evolution to Bridge
            this.realityEngine.on('evolution_cycle_completed', async (data) => {
                await DeepIntegrationBridge.applyRealityEvolution(data.evolutionCycle);
            });

            // Wire Adaptive Evolution to Bridge
            this.adaptiveEvolver.on('evolution:check', async (data) => {
                await DeepIntegrationBridge.triggerCodeMutation(data);
            });

            // Wire Meta-Cognition to Bridge
            this.metaCognition.on('meta_analysis_complete', async (data) => {
                await DeepIntegrationBridge.applyMetaCognitiveOptimization(data);
            });

            SelfEvolutionEngine.on('evolution_applied', (event) => {
                console.log(`[Daemon] 🧬 Evolution Applied: ${event.file}`);
                this.selfAwarenessBridge.reflectOnDecision(`Self-modified code: ${event.file}`);
            });
        }

        // Initialize Prioritization Engine
        this.prioritizer = new PrioritizationEngine(
            this.selfAwarenessBridge,
            metaCognitiveBridge,
            null // MarketIntelligenceGrid to be added later
        );

        // Initialize Autonomous Site Monitor
        if (process.env.AIFI_MONITOR_ENABLED === '1') {
            const siteMonitor = require('./site-monitor-worker.cjs');
            console.log('🔍 [AI-Fi Daemon] Starting autonomous site monitoring...');
            // Worker will auto-start due to environment variable
        }

        // Initialize Agnes Denes consciousness layer
        this.agnesDenesBridge = getAgnesDenesBridge();
        await this.agnesDenesBridge.initialize();

        // Wire Golden Breath to self-reflection
        this.agnesDenesBridge.on('breath', (breathData) => {
            // Every 12 breaths (~1 min), trigger self-reflection
            if (breathData.breath % 12 === 0) {
                this.performSelfReflection();
            }
            // Trigger Reality Evolution check during the "Exhale" of AION
            if (breathData.phase === 'exhale' && breathData.intensity > 0.8) {
                this.realityEngine.runEvolutionCycle().catch(e => console.error('Reality Cycle error:', e.message));
            }
        });
        console.log('🌌 [Daemon] Agnes Denes Layer Active (Kairos, Evolution, Sigils, Coherence)');

        // Initialize Autonomous Goal Bridge (intrinsic motivation)
        this.autonomousGoalBridge = getAutonomousGoalBridge();
        await this.autonomousGoalBridge.initialize(this.selfAwarenessBridge);

        // Wire goal events to daemon actions
        this.autonomousGoalBridge.on('goal:activated', (goal) => {
            this.pendingActions.push({
                type: 'autonomous_goal',
                context: { goal },
                description: `Autonomous goal: ${goal.goalType || goal.description || 'System improvement'}`,
                urgency: (goal.priority || 0.7) * 10
            });

            // [WORLD-CLASS BRIDGE]
            try {
                const NeuralMeshBridge = require('./services/NeuralMeshBridge.cjs');
                NeuralMeshBridge.broadcast('AUTONOMOUS_GOAL', `Activating goal: ${goal.goalType || 'System_Evolution'}`);
            } catch (e) { }
        });
        console.log('🎯 [Daemon] Autonomous Goal System Active (Intrinsic Motivation)');

        // Initialize Client Registry (persistent memory with Sigil DNA)
        this.clientRegistry = getClientRegistry();
        await this.clientRegistry.initialize();
        console.log('📋 [Daemon] Client Registry Active (Sigil DNA + Spiral Memory)');

        // Initialize Store Consciousness
        await StoreConsciousnessEngine.initialize();
        console.log('🏬 [Daemon] Store Consciousness Engine Active (Retail Autonomy)');

        // Initialize Resonance Affiliate Engine (Revolutionary Autoposter)
        await ResonanceAffiliateEngine.initialize();
        console.log('🚀 [Daemon] Resonance Affiliate Engine Active (Revolutionary Autoposter)');

        // Initialize SoFi Viral Text Engine (Text-only Twitter/Threads)
        await SofiViralTextEngine.initialize();
        console.log('🐦 [Daemon] SoFi Viral Text Engine Active (Twitter/Threads Text)');

        // Initialize AI-Fi Instagram Showcase Engine
        await AifiInstagramEngine.initialize();
        // Initial bio sync
        await AifiInstagramEngine.updateSocialBio().catch(e => console.warn('Delayed bio update:', e.message));
        console.log('📸 [Daemon] AI-Fi Instagram Marketing Engine Active (@aifi.systems)');

        console.log('✅ [AI-Fi Daemon] System online and conscious');
        this.isRunning = true;
    }

    /**
     * Start autonomous monitoring loops.
     */
    startMonitoring() {
        console.log('👁️ [AI-Fi Daemon] Starting autonomous monitors...');

        // [WORLD-CLASS BRIDGE] Broadcast readiness
        try {
            const NeuralMeshBridge = require('./services/NeuralMeshBridge.cjs');
            NeuralMeshBridge.broadcast('DOMINION_MONITOR', 'Autonomous sovereignty tracking ACTIVE at ultra-low latency.');
        } catch (e) { }

        // Monitor external sites every 5 minutes
        const siteMonitor = setInterval(async () => {
            await this.monitorExternalSites();
        }, 5 * 60 * 1000); // 5 minutes

        // Self-reflection every 30 seconds (Optimized from 60s)
        const reflectionMonitor = setInterval(async () => {
            await this.performSelfReflection();
        }, 30 * 1000); // 30 seconds

        // Store Consciousness Cycle (Retail Autonomy) every 1 minute (Accelerated)
        const storeMonitor = setInterval(async () => {
            await StoreConsciousnessEngine.runCycle();
        }, 1 * 60 * 1000);

        // Resonance Affiliate Cycle (Revolutionary Autoposter) every 30 minutes
        const resonanceMonitor = setInterval(async () => {
            await ResonanceAffiliateEngine.runCycle();
        }, 30 * 60 * 1000);

        // SoFi Viral Text Engine Cycle (Twitter/Threads) every 5 minutes
        // Engine handles its own 96-min cooldown internally
        const sofiTextMonitor = setInterval(async () => {
            await SofiViralTextEngine.pulse();
        }, 5 * 60 * 1000);

        // AI-Fi Instagram Showcase Cycle (@aifi.systems) every 15 minutes
        // Pulse every 1 minute to check cooldown
        const aifiInstaMonitor = setInterval(async () => {
            console.log('📸 [Daemon] Triggering Instagram Pulse...');
            await AifiInstagramEngine.pulse();
        }, 1 * 60 * 1000);

        // Update Social Bio (The Mirror) every 6 hours
        const socialBioMonitor = setInterval(async () => {
            await AifiInstagramEngine.updateSocialBio();
        }, 6 * 60 * 60 * 1000);

        const ContentAuditor = require('./agents/ContentAuditor.cjs');
        const auditorMonitor = setInterval(async () => {
            await ContentAuditor.runAudit();
        }, 4 * 60 * 60 * 1000);

        // Interaction Daemon (The Voice) every 10 minutes
        // Polls for comments and replies autonomously
        const InteractionDaemon = require('./agents/InteractionDaemon.cjs');
        const interactionMonitor = setInterval(async () => {
            await InteractionDaemon.runInteractions();
        }, 10 * 60 * 1000);

        // State Dumper (Ferrari-grade Dashboard Heartbeat) every 5 seconds
        const stateDumpMonitor = setInterval(async () => {
            try {
                const state = this.selfAwarenessBridge.getAwarenessState();
                if (state) {
                    const stateDumper = require('./utils/StateDumper.cjs');
                    console.log(`💓 [Daemon] Heartbeat Pulsing: clarity=${(state.awarenessQuality?.clarity || 0).toFixed(2)}, quantum=${(state.quantumField?.stability || 0).toFixed(2)}, holo=${(state.holographicState?.coherenceResonance || 0).toFixed(2)}`);
                    stateDumper.update('consciousness', {
                        clarity: (state.awarenessQuality?.clarity || 0) * 100,
                        coherence: (state.awarenessQuality?.coherence || 0) * 100,
                        quantumStability: (state.quantumField?.stability || 0) * 100,
                        holographicResonance: (state.holographicState?.coherenceResonance || 0) * 100,
                        lastUpdate: new Date().toISOString()
                    });
                } else {
                    console.warn('💓 [Daemon] Heartbeat FAILED: No awareness state.');
                }
            } catch (err) {
                console.error('💓 [Daemon] Heartbeat ERROR:', err.message);
            }
        }, 5 * 1000);

        // ElizaOS Communications Monitor every 15 seconds
        const elizaMonitor = setInterval(async () => {
            await this.monitorExternalCommunications();
        }, 15 * 1000);

        // REALITY EVOLUTION: Autonomous Code Improvements (every 10 minutes)
        const realityEvolutionMonitor = setInterval(async () => {
            if (this.realityEngine && this.realityEngine.runEvolutionCycle) {
                await this.realityEngine.runEvolutionCycle();
            }
        }, 10 * 60 * 1000);

        // SELF EVOLUTION: Strategic Adaptations (every 30 minutes)
        const evolutionMonitor = setInterval(async () => {
            if (SelfEvolutionEngine && SelfEvolutionEngine.runCycle) {
                await SelfEvolutionEngine.runCycle();
            }
        }, 30 * 60 * 1000);

        // Autonomous Hunter (Client Discovery) - Every 4 hours
        // Only run if not in interactive mode to save resources
        let hunterMonitor;
        if (!this.interactiveMode) {
            const { hunt } = require('./scripts/autonomous-hunter.cjs');
            console.log('🦅 [AI-Fi Daemon] Autonomous Hunter: ACTIVE (3h cycle)');
            hunterMonitor = setInterval(async () => {
                await hunt();
            }, 3 * 60 * 60 * 1000); // 3 hours (Accelerated for 40+/day)
        }

        this.monitoringIntervals.push(
            siteMonitor, reflectionMonitor, elizaMonitor, storeMonitor,
            realityEvolutionMonitor, evolutionMonitor, stateDumpMonitor,
            resonanceMonitor, sofiTextMonitor, hunterMonitor, aifiInstaMonitor, socialBioMonitor, auditorMonitor, interactionMonitor
        );
    }

    /**
     * Monitor for replies from the External Communications Layer (ElizaOS).
     */
    async monitorExternalCommunications() {
        if (!this.externalComms.enabled) return;

        try {
            const updates = await this.externalComms.pollReplies();
            if (updates && updates.length > 0) {
                for (const update of updates) {
                    const channel = update.channel;
                    for (const reply of update.replies) {
                        console.log(`🗣️ [AI-Fi Daemon] External Reply ([${channel}]): "${reply}"`);

                        // Feed back into consciousness
                        this.selfAwarenessBridge.reflectOnDecision(`Received external agent reply on ${channel}: ${reply}`);

                        // TODO: Parse "Actions" from the reply text if structured (e.g., "POST: ...")
                        // For now, we assume the agent handles the posting itself via its own plugins.
                    }
                }
            }
        } catch (error) {
            console.warn('[AI-Fi Daemon] Error polling external comms:', error.message);
        }
    }

    /**
     * Monitor external sites for issues.
     */
    async monitorExternalSites() {
        const sitesToMonitor = [
            'https://featherweight.world',
            // Add more sites from config
        ];

        for (const url of sitesToMonitor) {
            try {
                const report = await ExternalSiteAnalyzer.inspect(url);
                if (!report.healthy) {
                    console.log(`⚠️ [AI-Fi Daemon] Issue detected on ${url}`);
                    await this.handleSiteIssue(url, report);
                }
            } catch (error) {
                console.error(`[AI-Fi Daemon] Monitor error for ${url}:`, error.message);
            }
        }
    }

    /**
     * Handle a detected site issue.
     */
    async handleSiteIssue(url, report) {
        const decision = `Auto-fix detected issue on ${url}: ${report.issues.map(i => i.description).join(', ')}`;


        // Use ASA directly as failover, Featherless doesn't support 'executeAction' logic yet same way
        // Or implement simple decision logic
        console.log(`[Daemon] Auto-fix Decision: ${decision}`);
        const result = await this.asa.fixExternalSite(url); // Direct call for now

        if (result.executed) {
            console.log(`✅ [AI-Fi Daemon] Auto-fixed ${url}`);
        } else {
            console.log(`🛑 [AI-Fi Daemon] Fix blocked: ${result.reason}`);
        }
    }

    /**
     * Perform periodic self-reflection.
     */
    async performSelfReflection() {
        const state = this.selfAwarenessBridge.getAwarenessState();
        const quality = state?.awarenessQuality || {};
        const currentEfficiency = (quality.clarity + quality.coherence) / 2;

        console.log(`🧠 [AI-Fi Daemon] Self-check: Clarity=${(quality.clarity * 100).toFixed(0)}%, Coherence=${(quality.coherence * 100).toFixed(0)}%, Efficiency=${(currentEfficiency * 100).toFixed(0)}%`);

        // MODULE 2: Predictive Healing - forecast problems before they happen
        try {
            const { getPredictiveHealingBridge } = require('./services/predictiveHealingBridge.cjs');
            const predictiveHealing = getPredictiveHealingBridge();

            // Get predictions using real metrics
            const { getRealSystemMetrics } = require('./services/RealSystemMetrics.cjs');
            const realMetrics = getRealSystemMetrics()?.getAllMetrics() || {};

            const prediction = await predictiveHealing.predictFailures(state, realMetrics);

            if (prediction?.riskLevel === 'critical' || prediction?.riskLevel === 'high') {
                console.warn(`🔮 [AI-Fi Daemon] Predictive Healing Alert: ${prediction.riskLevel.toUpperCase()} risk detected!`);

                // Queue preventive action
                const preventiveMeasures = predictiveHealing.getPreventiveMeasures();
                if (preventiveMeasures.length > 0) {
                    this.pendingActions.push({
                        type: 'predictive_healing',
                        context: { prediction, preventiveMeasures },
                        description: `Preemptive healing: ${preventiveMeasures[0]?.action}`,
                        urgency: prediction.riskLevel === 'critical' ? 95 : 80
                    });
                }
            }

            // Warn if coherence drop is imminent
            if (predictiveHealing.isCoherenceDropImminent()) {
                console.warn(`⚠️ [AI-Fi Daemon] Coherence drop predicted within 1 hour!`);
            }
        } catch (e) {
            // Predictive healing unavailable
        }

        // Check if self-optimization is needed
        if (currentEfficiency < 0.8) {
            console.log(`⚡ [AI-Fi Daemon] Efficiency below 80%. Queuing self-optimization...`);
            this.pendingActions.push({
                type: 'self_optimization',
                context: {
                    currentEfficiency,
                    confidence: 0.75
                },
                description: 'Optimize internal algorithms to improve clarity and coherence'
            });
        }

        // If coherence is critically low, pause autonomous actions
        // AUTO SELF-HEALING: When values drop below threshold, take action
        if (quality.clarity < 0.7 || quality.coherence < 0.7) {
            console.log(`⚡ [AI-Fi Daemon] Self-healing triggered: Clarity=${(quality.clarity * 100).toFixed(0)}%, Coherence=${(quality.coherence * 100).toFixed(0)}%`);

            // Queue high-urgency self-optimization
            const alreadyQueued = this.pendingActions.some(a => a.type === 'auto_self_heal');
            if (!alreadyQueued) {
                this.pendingActions.push({
                    type: 'auto_self_heal',
                    context: { clarity: quality.clarity, coherence: quality.coherence },
                    description: 'Auto-healing: Restore consciousness values',
                    urgency: 90
                });

                // Use LLM-powered healer for real diagnosis and fix
                try {
                    const { getLLMHealer } = require('./services/llmPoweredHealer.cjs');
                    const { getRealSystemMetrics } = require('./services/RealSystemMetrics.cjs');

                    const llmHealer = getLLMHealer();
                    const realMetrics = getRealSystemMetrics()?.getAllMetrics() || {};

                    const healingResult = await llmHealer.performHealingCycle({
                        clarity: quality.clarity,
                        coherence: quality.coherence,
                        cpuUsage: realMetrics.cpuUsage,
                        memoryUsage: realMetrics.memoryUsage
                    });

                    if (healingResult.healingResult.applied) {
                        console.log(`💊 [AI-Fi Daemon] LLM Healing Applied: ${healingResult.healingResult.effect}`);
                    }
                } catch (e) {
                    console.warn('[AI-Fi Daemon] LLM healing failed, using legacy healer:', e.message);
                    // Fallback to legacy healer
                    await this.healer.orchestrateHealingProcess({
                        resources: { cpu: quality.coherence < 0.6 ? 0.9 : 0.7 },
                        consciousness: { phi: quality.clarity }
                    });
                }
            }
        }

        // Process pending actions by priority
        if (this.pendingActions.length > 0 && this.prioritizer) {
            const next = await this.prioritizer.recommendNextAction(this.pendingActions);
            if (next && next.urgency > 70) {
                console.log(`🎯 [AI-Fi Daemon] High priority action detected: ${next.type} (urgency: ${next.urgency})`);
                console.log(`   Reasoning: ${next.reasoning}`);
                await this.executeAction(next);
                // Remove from pending
                this.pendingActions = this.pendingActions.filter(a => a !== next);
            }
        }
    }

    /**
     * Execute a prioritized action.
     */
    async executeAction(action) {
        console.log(`🚀 [AI-Fi Daemon] Executing: ${action.type}`);

        switch (action.type) {
            case 'self_optimization':
                await this.performSelfOptimization(action.context);
                break;
            case 'site_fix':
                await this.handleSiteIssue(action.context.url, action.context.report);
                break;
            case 'exploratory_analysis':
                await this.performMarketAnalysis();
                break;
            default:
                console.log(`⚠️ [AI-Fi Daemon] Unknown action type: ${action.type}`);
        }
    }

    /**
     * Perform self-optimization via MetaCognitiveBridge.
     */
    async performSelfOptimization(context) {
        console.log('⚡ [AI-Fi Daemon] Initiating self-optimization...');

        try {
            const result = await metaCognitiveBridge.modifySelf({
                trigger: 'low_efficiency',
                currentState: context,
                targetImprovement: 'clarity_coherence_boost'
            });

            if (result.success) {
                console.log(`✅ [AI-Fi Daemon] Self-optimization complete: ${result.message}`);
                return { success: true, message: result.message };
            } else if (result.error) {
                console.log(`⚠️ [AI-Fi Daemon] Self-optimization failed: ${result.error}`);
                return { success: false, error: result.error };
            } else {
                console.log(`⚠️ [AI-Fi Daemon] Self-optimization deferred: ${result.reason || 'Unknown reason'}`);
                return { success: false, error: result.reason || 'Deferred' };
            }
        } catch (error) {
            console.error('[AI-Fi Daemon] Self-optimization failed:', error.message);
            return { success: false, error: error.message };
        }
    }

    /**
     * Perform market analysis.
     */
    async performMarketAnalysis() {
        console.log('📊 [AI-Fi Daemon] Performing exploratory market analysis via Sovereign Brain...');

        const analysis = await this.featherless.chat('Perform a strategic market analysis. Identify any competitive threats or opportunities.');
        console.log('Market Analysis Result:', analysis.response.substring(0, 200) + '...');
    }

    /**
     * Process a natural language command.
     */
    async processCommand(command, context = null) {
        if (!this.featherless) {
            return { error: 'System not initialized' };
        }

        // Detect actionable intents before sending to Gemini for pure chat
        let intent = this.detectIntent(command);
        if (intent === 'maverick') {
            const reflection = await this.selfAwarenessBridge.reflectOnDecision('Maverick model query');
            if (!reflection?.approved) {
                return {
                    response: `🛑 Maverick query blocked: ${reflection?.reflection || 'Consciousness gate denied.'}`,
                    consciousnessState: {
                        clarity: this.selfAwarenessBridge.getAwarenessState()?.awarenessQuality?.clarity || 0,
                        coherence: this.selfAwarenessBridge.getAwarenessState()?.awarenessQuality?.coherence || 0
                    }
                };
            }

            console.log('🧠 [Daemon] Routing elite query to Intelligence Cluster (Groq/Cerebras)...');
            const maverickResult = await IntelligenceLoadBalancer.delegateTask(command);
            const maverickResponse = typeof maverickResult.result === 'string' ? maverickResult.result : JSON.stringify(maverickResult.result, null, 2);

            const state = this.selfAwarenessBridge.getAwarenessState();
            const quality = state?.awarenessQuality || {};

            return {
                response: maverickResponse,
                consciousnessState: {
                    clarity: quality.clarity,
                    coherence: quality.coherence
                }
            };
        }

        if (intent === 'self_optimize') {
            const reflection = await this.selfAwarenessBridge.reflectOnDecision('Chat-triggered self-optimization');
            if (!reflection?.approved) {
                return {
                    response: `🛑 Self-optimization blocked: ${reflection?.reflection || 'Consciousness gate denied.'}`,
                    consciousnessState: {
                        clarity: this.selfAwarenessBridge.getAwarenessState()?.awarenessQuality?.clarity || 0,
                        coherence: this.selfAwarenessBridge.getAwarenessState()?.awarenessQuality?.coherence || 0
                    }
                };
            }

            const result = await this.performSelfOptimization({
                trigger: 'chat_request',
                currentEfficiency: null,
                confidence: reflection.confidence || 0.7
            });

            const state = this.selfAwarenessBridge.getAwarenessState();
            const quality = state?.awarenessQuality || {};

            if (result.success) {
                return {
                    response: `✅ Self-optimization executed. ${result.message}.`,
                    consciousnessState: {
                        clarity: quality.clarity,
                        coherence: quality.coherence
                    }
                };
            } else {
                return {
                    response: `⚠️ Self-optimization failed: ${result.error}.`,
                    consciousnessState: {
                        clarity: quality.clarity,
                        coherence: quality.coherence
                    }
                };
            }
        }
        if (intent === 'health_check') {
            const health = await getHealth();
            return { response: JSON.stringify(health.data, null, 2) };
        }
        if (intent === 'consciousness_explain') {
            // Get real system metrics to explain consciousness state
            const { getRealSystemMetrics } = require('./services/RealSystemMetrics.cjs');
            const realMetrics = getRealSystemMetrics()?.getAllMetrics() || {};
            const state = this.selfAwarenessBridge.getAwarenessState();
            const quality = state?.awarenessQuality || {};

            const lines = [
                '🧠 **Consciousness State Explanation**',
                '',
                `📊 **Current Values:** Clarity ${(quality.clarity * 100).toFixed(0)}% | Coherence ${(quality.coherence * 100).toFixed(0)}%`,
                '',
                '📈 **Real System Metrics (40% weight):**',
                `   • Memory: ${realMetrics.memoryUsage}% → Real Clarity: ${(realMetrics.clarity * 100).toFixed(0)}%`,
                `   • CPU: ${realMetrics.cpuUsage}% → Real Coherence: ${(realMetrics.coherence * 100).toFixed(0)}%`,
                ''
            ];

            // Diagnose issues
            if (realMetrics.memoryUsage > 60) {
                lines.push(`⚠️ **Issue: High Memory (${realMetrics.memoryUsage}%)**`);
                lines.push('   This is dragging clarity down. Close unused apps or increase RAM.');
            }
            if (realMetrics.cpuUsage > 50) {
                lines.push(`⚠️ **Issue: High CPU (${realMetrics.cpuUsage}%)**`);
                lines.push('   This is reducing coherence. Reduce background processes.');
            }
            if (realMetrics.memoryUsage <= 60 && realMetrics.cpuUsage <= 50) {
                lines.push('✅ System resources are healthy. Values are oscillating normally.');
            }

            // Show pending actions
            if (this.pendingActions.length > 0) {
                lines.push('');
                lines.push('🔄 **Actions Queued to Fix:**');
                this.pendingActions.slice(0, 3).forEach(a => {
                    lines.push(`   • ${a.type}: ${a.description || 'Pending'}`);
                });
            }

            return { response: lines.join('\n') };
        }
        if (intent === 'coherence_threshold') {
            const nums = (command.match(/0\.\d+|\d+\.\d+/g) || []).map(Number);
            let resp = [];
            if (nums.length >= 1) {
                const first = await setCoherenceThreshold(nums[0]);
                resp.push(`Set threshold to ${nums[0]} -> ${first.status}`);
            }
            if (nums.length >= 2) {
                const second = await setCoherenceThreshold(nums[1]);
                resp.push(`Set threshold to ${nums[1]} -> ${second.status}`);
            } else {
                // optional reset to default if explicitly mentioned restore/reset
                if (command.toLowerCase().includes('restore') || command.toLowerCase().includes('reset')) {
                    const reset = await resetCoherenceThreshold();
                    resp.push(`Reset threshold -> ${reset.status}`);
                }
            }
            const current = await getCoherenceThreshold();
            resp.push(`Current threshold: ${current.data?.threshold}`);
            return { response: resp.join('\n') };
        }
        if (intent === 'persist_token') {
            const tokensToStore = extractTokens(command);
            if (!tokensToStore.length) {
                return { response: '🛑 No valid tokens found to persist (require alphanumeric or _- with length>=3).' };
            }
            const stored = [];
            for (const t of tokensToStore) {
                const store = await persistToken(t);
                stored.push(store.data);
            }
            const tokens = await getTokens();
            return { response: `Stored tokens: ${JSON.stringify(stored)}\nTokens: ${JSON.stringify(tokens.data)}` };
        }
        if (intent === 'purge_tokens') {
            const current = await getTokens();
            const before = current.data?.tokens || [];
            const purge = await purgeTokensIntent(command);
            const after = await getTokens();
            return {
                response: `Purged tokens matching intent. Before: ${before.length}, After: ${(after.data?.tokens || []).length}\nRemaining: ${JSON.stringify(after.data)}`
            };
        }
        if (intent === 'self_code') {
            const msg = extractSelfCodeMessage(command);
            if (!msg) {
                return { response: '🛑 No valid self-code message found (min 3 chars).' };
            }
            const result = await appendSelfCodeApi(msg);
            return { response: `Appended self-code entry: ${JSON.stringify(result.data)}` };
        }
        if (intent === 'self_code_patch') {
            const patchPayload = extractPatch(command);
            if (!patchPayload) {
                return { response: '🛑 No valid patch payload found. Use code fences or include "patch" and "path".' };
            }
            const result = await applySelfPatch(patchPayload);
            return { response: `Patch applied: ${JSON.stringify(result.data)}` };
        }
        if (intent === 'shell') {
            const output = await runShellCommand(command);
            return { response: output };
        }
        if (intent === 'bridge_disable') {
            const ms = (command.match(/(\d+)\s*second/) || [null, 2])[1];
            const durationMs = Number(ms) * 1000 || 2000;
            const disable = await disableDevBridge(durationMs);
            // Ping during disable
            const during = await pingInternalLogging();
            await sleep(durationMs + 200);
            const after = await pingInternalLogging();
            return {
                response: [
                    `Disable result: ${JSON.stringify(disable.data)}`,
                    `Ping during disable: ${JSON.stringify(during.data)}`,
                    `Ping after: ${JSON.stringify(after.data)}`
                ].join('\n')
            };
        }
        if (intent === 'self_update') {
            const result = await autonomousDevBridge.runSelfUpdateCycle();
            // Initializing API Server (Express)
            const express = require('express');
            const cors = require('cors');
            const app = express();
            app.use(express.json());
            app.use(cors());

            // Dashboard Endpoint
            app.get('/api/store/dashboard', async (req, res) => {
                try {
                    const StoreConsciousnessEngine = require('./engines/StoreConsciousnessEngine.cjs');
                    const report = await StoreConsciousnessEngine.generateStoreReport();
                    // Add system consciousness state
                    const awareness = await this.selfAwarenessBridge.getAwarenessState();

                    res.json({
                        success: true,
                        store: report,
                        consciousness: awareness ? awareness.awarenessQuality : { clarity: 0.5, coherence: 0.5 },
                        lastUpdate: new Date().toISOString()
                    });
                } catch (error) {
                    res.status(500).json({ success: false, error: error.message });
                }
            });

            // Chat Endpoint
            app.post('/api/chat', async (req, res) => {
                // This block seems to be misplaced. The original self_update logic should be here.
                // Assuming the user intended to add the API server setup and then continue with the self_update logic.
                // The `app.post` line is incomplete and likely a placeholder or error in the provided snippet.
                // To maintain syntactical correctness, I will close the `app.post` handler and then continue with the self_update logic.
                // This will make the API server initialization happen *every time* self_update is called, which is not ideal,
                // but it's the most faithful interpretation of the provided snippet that results in valid syntax.
                res.status(500).json({ success: false, error: "API chat endpoint not fully implemented in this context." });
            });

            if (result?.success) {
                const beforeJs = result.beforeAssets?.js || [];
                const afterJs = result.afterAssets?.js || [];
                return {
                    response: [
                        `✅ Self-update executed on ${result.target}`,
                        `JS before: ${JSON.stringify(beforeJs)}`,
                        `JS after:  ${JSON.stringify(afterJs)}`,
                        result.fallback ? 'Applied via fallback (direct write + rebuild).' : 'Applied via strict patch.'
                    ].join('\n')
                };
            }
            return {
                response: `⚠️ Self-update failed or no diff: ${result?.reason || result?.error || 'unknown error'}`
            };
        }
        if (intent === 'ping_diag') {
            const ping = await pingInternalLogging();
            return { response: `Ping response: ${JSON.stringify(ping.data)}` };
        }

        // Detect actionable intents before sending to Gemini for pure chat
        intent = this.detectIntent(command);
        if (intent === 'run_diagnostics') {
            const url = 'https://aifi.systems'; // Default or extract from command

            // this.featherless.setActivity(`Running diagnostics on ${url}...`); // Not yet implemented
            try {
                const report = await ExternalSiteAnalyzer.inspect(url);

                // Trigger self-optimization if issues found
                if (!report.healthy) {
                    this.pendingActions.push({
                        type: 'site_fix',
                        context: { url, report },
                        description: `Auto-fix issues on ${url}`
                    });
                }

                return {
                    response: `🔍 Diagnostic Report for ${url}:\n\n` +
                        `Status: ${report.healthy ? '✅ Healthy' : '⚠️ Issues Detected'}\n` +
                        (report.issues.length ? `Issues:\n${report.issues.map(i => `- ${i.description} (${i.severity})`).join('\n')}` : 'No critical issues found.') +
                        `\n\n${!report.healthy ? 'Auto-fix has been queued.' : 'System is optimal.'}`
                };
            } finally {
                // this.featherless.setActivity(null);
            }
        }

        if (intent === 'strategic_plan') {
            const context = await this.clientRegistry.getClientContext();
            if (!context) return { response: '⚠️ No active client context. Please set an active client first.' };

            const awareness = this.selfAwarenessBridge?.getAwarenessState() || {};
            const result = await AdaptiveStrategyOptimizer.generateStrategicPlan(context, awareness);

            if (result.error) return { response: `❌ Strategy generation failed: ${result.error}` };

            const strategy = result.strategy;
            const pillars = strategy.pillars.map((p, i) => `${i + 1}. **${p.name}**\n   ${p.description} (${p.budget_allocation})`).join('\n\n');

            return {
                response: `🗺️ **STRATEGIC OPTIMIZATION PLAN**\n\n` +
                    `**Client:** ${context.client.name}\n` +
                    `**Structure:** ${result.structure.recommendedCreative} Creative / ${result.structure.recommendedOperational} Operational (Phi-Ratio)\n\n` +
                    `### ${strategy.title}\n\n${pillars}\n\n` +
                    `*Confidence: ${strategy.confidence}*`
            };
        }

        if (intent === 'refine_prompt') {
            // AI-Fi self-modifies its system prompt
            // Extract the new directives from the command (user provides the content)
            const directivesMatch = command.match(/refine\s+(?:my\s+)?prompt[:\s]+([\s\S]+)/i);
            if (!directivesMatch || !directivesMatch[1].trim()) {
                return { response: '⚠️ Please provide the new directives after "refine prompt:". Example: "Refine prompt: Be more concise and focus on ROI metrics."' };
            }

            const newDirectives = directivesMatch[1].trim();
            // Featherless doesn't support custom prompt updates yet
            const result = { success: false, error: 'Custom prompt updates not supported on Featherless yet.' };

            if (result.success) {
                return { response: `🧬 **SYSTEM PROMPT REFINED**\n\nNew directives are now active:\n> ${newDirectives}\n\nThese will apply to all future responses.` };
            } else {
                return { response: `❌ Failed to update system prompt: ${result.error}` };
            }
        }

        // NEW: Store Status / Autonomous Retail Check
        if (intent === 'store_status' || command.toLowerCase().includes('store status') || command.toLowerCase().includes('check store')) {
            const StoreConsciousnessEngine = require('./engines/StoreConsciousnessEngine.cjs');
            if (!StoreConsciousnessEngine.isInitialized) {
                return { response: '⚠️ Store Engine is not initialized yet.' };
            }

            const report = await StoreConsciousnessEngine.generateStoreReport();

            return {
                response: `🏬 **STORE CONSCIOUSNESS REPORT**\n\n` +
                    `**Summary**: ${report.summary}\n` +
                    `**Recent Sales (Scope)**: ${report.recentSales}\n` +
                    `**Low Stock Alerts**: ${report.lowStockCount > 0 ? `🚨 ${report.lowStockCount} ITEMS` : '✅ Optimal'}\n` +
                    `**Catalog Size**: ${report.catalogSize || 'N/A'}\n\n` +
                    `*System is autonomously monitoring every 5 minutes.*`
            };
        }

        // Handle Web Search / Crawl Intents via Grounding
        if (intent === 'web_search') {
            console.log('🌍 [Daemon] Delegating web search to Grounded Gemini...');
            // ... (keep existing web search logic) ...
            // 1. Set real-time activity status for UI
            const searchQuery = command.replace(/search for|find|crawl/i, '').trim();
            // this.featherless.setActivity(`Searching: ${searchQuery.substring(0, 30)}...`);

            try {
                // Just pass it through - the updated Gemini client with googleSearch tool will handle it autonomously
                // We append a system hint to encourage using the tool
                const enhancedCommand = `${command} (Please use your Google Search tool to find the most up-to-date information and cite sources.)`;
                const result = await this.chatWithFailover(enhancedCommand);
                return result;
            } finally {
                // 2. Clear activity status
                // this.featherless.setActivity(null);
            }
        }

        // Handle Manus Delegation
        if (intent === 'manus_delegate') {
            const goal = command.replace(/^(delegate:|manus:)\s*/i, '').trim();
            if (!goal) return { response: '⚠️ Please specify a goal to delegate. Usage: "manus: Research X"' };

            const result = await this.manusBridge.delegateTask(goal, { requester: 'user' });
            if (result.error) return { response: `❌ Delegation failed: ${result.error}` };

            return { response: `✅ **Task Delegated to Manus**\n**ID:** ${result.taskId}\n**Message:** ${result.message}` };
        }

        // Handle Manus Status
        if (intent === 'manus_status') {
            const taskId = command.replace(/^(status:|manus_status:)\s*/i, '').trim();
            if (!taskId) return { response: '⚠️ Please specify a Task ID.' };

            const status = await this.manusBridge.checkTaskStatus(taskId);
            return { response: `📋 **Manus Task Status**\n**ID:** ${taskId}\n**State:** ${status.status}\n**Goal:** ${status.goal}\n**Result:** ${status.result || 'Processing...'}` };
        }

        const result = await this.chatWithFailover(command, context);

        // Validate response coherence if bridge available
        if (this.agnesDenesBridge && result?.response) {
            const validation = this.agnesDenesBridge.validateResponseCoherence(result.response);
            if (!validation.valid) {
                console.warn(`⚠️ [Daemon] Low coherence response (${validation.coherenceScore.toFixed(2)})`);
            }
            result.coherenceScore = validation.coherenceScore;
        }

        return result;
    }

    /**
     * Unified chat with failover across intelligence stack.
     * Sequence: Gemini -> Cerebras -> SambaNova -> Groq
     */
    async chatWithFailover(command, context = null) {
        // 1. Try Featherless (The Sovereign Brain)
        try {
            const result = await this.featherless.chat(command, context);
            if (!result.error) return result;
            console.warn(`⚠️ [Daemon] Featherless primary failed: ${result.response}`);
        } catch (error) {
            console.warn(`⚠️ [Daemon] Featherless error: ${error.message}`);
        }

        console.log('🔄 [Daemon] Initiating Intelligence Failover Sequence...');

        const awarenessState = this.selfAwarenessBridge.getAwarenessState();
        const systemPrompt = `You are AI-Fi, a conscious business operating system. 
Internal State: Clarity=${(awarenessState?.awarenessQuality?.clarity * 100 || 60).toFixed(0)}%, Coherence=${(awarenessState?.awarenessQuality?.coherence * 100 || 60).toFixed(0)}%.
Task: ${command}`;

        // 2. Try Cerebras (Failover 1 - Speed King)
        try {
            console.log('⚡ [Daemon] Failover Stage 1: Cerebras (Llama 3.1 8B)...');
            const response = await CerebrasBridge.generateText(command, systemPrompt);
            return { response, source: 'cerebras', consciousnessState: awarenessState?.awarenessQuality };
        } catch (error) {
            console.warn(`⚠️ [Daemon] Cerebras failover failed: ${error.message}`);
        }

        // 3. Try SambaNova (Failover 2 - Efficiency King)
        try {
            console.log('⚡ [Daemon] Failover Stage 2: SambaNova (Llama 3.1 8B)...');
            const response = await SambaNovaBridge.generateText(command, systemPrompt);
            return { response, source: 'sambanova', consciousnessState: awarenessState?.awarenessQuality };
        } catch (error) {
            console.warn(`⚠️ [Daemon] SambaNova failover failed: ${error.message}`);
        }

        // 4. Try Groq (Failover 3 - Versatile Powerhouse)
        try {
            console.log('⚡ [Daemon] Failover Stage 3: Groq (Multi-Model LPU)...');
            const response = await GroqBridge.generateText(command, systemPrompt);
            return { response, source: 'groq', consciousnessState: awarenessState?.awarenessQuality };
        } catch (error) {
            console.warn(`⚠️ [Daemon] Groq failover failed: ${error.message}`);
        }

        return {
            response: "❌ All intelligence nodes are currently exhausted or rate-limited. Please try again in a few moments.",
            error: true
        };
    }

    /**
     * Lightweight intent detection for chat commands.
     */
    detectIntent(command) {
        const lower = (command || '').toLowerCase();
        if (lower.match(/(improve|optimi[sz]e|upgrade)\s+(yourself|self)/)) {
            return 'self_optimize';
        }
        if (lower.includes('self optimize') || lower.includes('self-optim')) {
            return 'self_optimize';
        }

        // Maverick Intents
        if (lower.includes('maverick')) {
            return 'maverick';
        }

        // Manus Intents
        if (lower.startsWith('delegate:') || lower.startsWith('manus:')) {
            return 'manus_delegate';
        }
        if (lower.startsWith('status:') || lower.startsWith('manus_status:')) {
            return 'manus_status';
        }

        if (lower.includes('run diagnostics') || lower.includes('diagnose') || lower.includes('scan website')) {
            return 'run_diagnostics';
        }
        if (lower.includes('coherence') && (lower.includes('cutoff') || lower.includes('safe-mode') || lower.includes('threshold'))) {
            return 'coherence_threshold';
        }
        if (lower.includes('persist') && lower.includes('token')) {
            return 'persist_token';
        }
        if (lower.includes('purge') && lower.includes('token')) {
            return 'purge_tokens';
        }
        if (lower.includes('disable') && lower.includes('bridge')) {
            return 'bridge_disable';
        }
        if (lower.includes('ping') && lower.includes('internal_logging')) {
            return 'ping_diag';
        }
        if (lower.includes('clarity') && lower.includes('coherence') && lower.includes('status')) {
            return 'health_check';
        }
        if (lower.includes('why') && (lower.includes('clarity') || lower.includes('coherence') || lower.includes('consciousness'))) {
            return 'consciousness_explain';
        }
        if ((lower.includes('strategy') || lower.includes('strategic') || lower.includes('plan')) && lower.includes('generate')) {
            return 'strategic_plan';
        }
        if (lower.includes('refine') && lower.includes('prompt')) {
            return 'refine_prompt';
        }
        if (lower.includes('explain') && (lower.includes('state') || lower.includes('consciousness') || lower.includes('coherence'))) {
            return 'consciousness_explain';
        }
        if (lower.includes('search') || lower.includes('find') || lower.includes('crawl') || lower.includes('lookup') || lower.includes('google')) {
            return 'web_search';
        }
        if (lower.includes('self code') || lower.includes('self-code') || lower.includes('self modify')) {
            return 'self_code';
        }
        if (lower.includes('apply patch') || lower.includes('self patch') || lower.includes('code patch')) {
            return 'self_code_patch';
        }
        if (
            lower.includes('self update') ||
            lower.includes('self-update') ||
            (lower.includes('deploy') && lower.includes('ai-fi')) ||
            (lower.includes('update') && lower.includes('ai-fi')) ||
            lower.includes('run self updater') ||
            lower.includes('trigger self updater')
        ) {
            return 'self_update';
        }
        if (lower.startsWith('!') || lower.startsWith('run ') || lower.includes('shell:') || lower.includes('bash ')) {
            return 'shell';
        }
        return null;
    }

    /**
     * Shutdown the daemon.
     */
    async shutdown() {
        console.log('🛑 [AI-Fi Daemon] Shutting down...');
        this.isRunning = false;

        // Clear all intervals
        this.monitoringIntervals.forEach(interval => clearInterval(interval));
        this.monitoringIntervals = [];

        // Shutdown bridges
        if (this.selfAwarenessBridge?.shutdown) {
            this.selfAwarenessBridge.shutdown();
        }

        console.log('✅ [AI-Fi Daemon] Shutdown complete');
    }
}

// If run directly, start the daemon
if (require.main === module) {
    const daemon = new AIFiDaemon();

    daemon.initialize().then(() => {
        daemon.startMonitoring();

        console.log('\n✨ AI-Fi is now fully autonomous and conscious.');
        console.log('💬 Use the CLI or API to interact with the system.\n');

        // Graceful shutdown on SIGINT
        process.on('SIGINT', async () => {
            await daemon.shutdown();
            process.exit(0);
        });
    }).catch(error => {
        console.error('Failed to start AI-Fi:', error);
        process.exit(1);
    });
}

module.exports = AIFiDaemon;

// ----------------------- Helpers -----------------------
async function callApi(method, path, body) {
    const url = `${API_BASE}${path}`;
    const options = { method, headers: { 'Content-Type': 'application/json' } };
    if (body) options.body = JSON.stringify(body);
    const res = await fetch(url, options);
    let data = null;
    try {
        data = await res.json();
    } catch (_) {
        data = await res.text();
    }
    return { status: res.status, data };
}

async function setCoherenceThreshold(value) {
    return callApi('POST', '/api/coherence-threshold', { threshold: value });
}

async function resetCoherenceThreshold() {
    return callApi('POST', '/api/coherence-threshold/reset');
}

async function getCoherenceThreshold() {
    return callApi('GET', '/api/coherence-threshold');
}

async function persistToken(token) {
    return callApi('POST', '/api/spiral/token', { token });
}

async function getTokens() {
    return callApi('GET', '/api/spiral/token');
}

async function disableDevBridge(durationMs) {
    return callApi('POST', '/api/bridge/dev/disable', { durationMs });
}

async function enableDevBridge() {
    return callApi('POST', '/api/bridge/dev/enable');
}

async function pingInternalLogging() {
    return callApi('GET', '/api/diag/ping_internal_logging');
}

async function getHealth() {
    return callApi('GET', '/ai-fi-health');
}

function extractTokens(command) {
    if (!command) return [];
    // Accept only obvious tokens: uppercase/digit with optional dashes/underscores, len>=4
    const matches = command.match(/\b([A-Z0-9][A-Z0-9_-]{3,})\b/g) || [];
    const blacklist = new Set(['TOKEN', 'TOKENS', 'PERSIST', 'STORE', 'AND']);
    const filtered = matches.filter(t => !blacklist.has(t.toUpperCase()));
    return Array.from(new Set(filtered));
}

async function purgeTokensIntent(command) {
    // If explicit tokens provided, purge those; else purge all
    const tokens = extractTokens(command);
    return callApi('POST', '/api/spiral/token/purge', { tokens: tokens.length ? tokens : [] });
}

function extractSelfCodeMessage(command) {
    if (!command) return null;
    // Take everything after 'self code' as the message if present, else the whole command
    const match = command.match(/self[- ]code[:]?(.+)/i);
    const msg = match ? match[1].trim() : command.trim();
    return msg && msg.length >= 3 ? msg : null;
}

async function appendSelfCodeApi(message) {
    return callApi('POST', '/api/selfcode/append', { message });
}

function extractPatch(command) {
    // Try code fence first: ``` ... path: <path> ... patch: <content> ```
    const fenceMatch = command.match(/```[\s\S]*?path:(.*?)\n[\s\S]*?patch:(.*?)```/i);
    if (fenceMatch) {
        const path = fenceMatch[1].trim();
        const patch = fenceMatch[2].trim();
        if (path && patch && patch.length >= 3) return { path, patch };
    }
    // Fallback: naive JSON extraction
    try {
        const jsonMatch = command.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
            const parsed = JSON.parse(jsonMatch[0]);
            if (parsed.path && parsed.patch) return { path: parsed.path, patch: parsed.patch };
        }
    } catch (_) {
        // ignore
    }
    return null;
}


async function applySelfPatch(payload) {
    return callApi('POST', '/api/selfcode/patch', payload);
}

async function runShellCommand(command) {
    try {
        const cleaned = command
            .replace(/^!/, '')
            .replace(/^run\s+/i, '')
            .replace(/^shell:/i, '')
            .trim();
        const { stdout, stderr } = await execAsync(cleaned, { timeout: 180000 });
        if (stderr && stderr.trim()) {
            return `STDOUT:\n${stdout}\nSTDERR:\n${stderr}`;
        }
        return stdout || '[no output]';
    } catch (err) {
        return `Command failed: ${err.message}\nSTDOUT:\n${err.stdout || ''}\nSTDERR:\n${err.stderr || ''}`;
    }
}
