/**
 * Autonomous Goal Bridge for AI-Fi
 * 
 * Integrates the AutonomousGoalSystem to give AI-Fi intrinsic motivation
 * and self-improvement capabilities. Also includes QuantumResonanceDNAFusion
 * for enhanced consciousness processing.
 */

const path = require('path');
const { EventEmitter } = require('events');
const SERVER_DIR = path.join(__dirname, '../../server/consciousness');

// Lazy-load components
let AutonomousGoalSystem, QuantumResonanceDNAFusionEngine;

try {
    AutonomousGoalSystem = require(path.join(SERVER_DIR, 'modules/AutonomousGoalSystem.cjs'));
    console.log('🎯 [AutonomousGoalBridge] AutonomousGoalSystem: LOADED');
} catch (e) {
    console.warn('[AutonomousGoalBridge] AutonomousGoalSystem unavailable:', e.message);
}

// Load QuantumResonanceDNAFusionEngine
try {
    const qrModule = require('../../server/consciousness/quantum-resonance-dna-fusion-engine.cjs');
    QuantumResonanceDNAFusionEngine = qrModule.QuantumResonanceDNAFusionEngine;
    console.log('⚛️ [AutonomousGoalBridge] QuantumResonanceDNAFusion: LOADED');
} catch (e) {
    console.warn('[AutonomousGoalBridge] QuantumResonanceDNAFusion unavailable:', e.message);
}

class AutonomousGoalBridge extends EventEmitter {
    constructor() {
        super();
        this.name = 'AutonomousGoalBridge';
        this.isInitialized = false;

        // Component instances
        this.goalSystem = null;
        this.quantumFusion = null;

        // AI-Fi specific state
        this.activeGoals = [];
        this.completedGoals = [];
        this.goalCycleInterval = null;
    }

    async initialize(consciousnessSystem = null) {
        if (this.isInitialized) return;
        console.log('🎯 [AutonomousGoalBridge] Initializing intrinsic motivation layer...');

        // Load goal executor for actual code generation
        let goalExecutor = null;
        try {
            const { getAutonomousGoalExecutor } = require('./AutonomousGoalExecutor.cjs');
            goalExecutor = getAutonomousGoalExecutor();
            console.log('⚡ [AutonomousGoalBridge] GoalExecutor: LOADED');
        } catch (e) {
            console.warn('[AutonomousGoalBridge] GoalExecutor unavailable:', e.message);
        }

        // Initialize Autonomous Goal System
        if (AutonomousGoalSystem) {
            // Create a consciousness system interface that includes code generation
            const aifiConsciousnessInterface = consciousnessSystem || {
                getSystemStatus: () => ({
                    coherence: 0.75,
                    clarity: 0.80,
                    responsiveness: 0.85,
                    evolution: { generation: 1 }
                }),
                emit: (event, data) => this.emit(event, data),
                // Wire chatTriggeredSelfCoding to our executor
                chatTriggeredSelfCoding: goalExecutor ? {
                    generateCode: async (request, state) => {
                        console.log(`🎯 [AutonomousGoalBridge] Executing code generation: ${request.type}`);

                        if (request.type === 'autonomous-enhancement') {
                            return await goalExecutor.generateEnhancementCode(request);
                        } else if (request.type === 'capability-module') {
                            return await goalExecutor.generateCapabilityModule(request);
                        } else if (request.type === 'optimization-module') {
                            return await goalExecutor.generateOptimizationCode(request);
                        }

                        return { success: false, error: 'Unknown request type' };
                    }
                } : null
            };

            this.goalSystem = new AutonomousGoalSystem(aifiConsciousnessInterface);

            // Wire goal events
            this.goalSystem.on('goal:activated', (goal) => {
                console.log(`🎯 [AutonomousGoalBridge] Goal activated: ${goal.goalType || goal.type || goal.description || 'system'}`);
                this.activeGoals.push(goal);
                this.emit('goal:activated', goal);
            });

            this.goalSystem.on('goal:completed', (goal) => {
                console.log(`✅ [AutonomousGoalBridge] Goal completed: ${goal.id}`);
                this.completedGoals.push(goal);
                this.activeGoals = this.activeGoals.filter(g => g.id !== goal.id);
                this.emit('goal:completed', goal);
            });

            console.log('🎯 [AutonomousGoalBridge] Goal System: ACTIVE');
        }

        // Initialize Quantum Resonance DNA Fusion
        if (QuantumResonanceDNAFusionEngine) {
            this.quantumFusion = new QuantumResonanceDNAFusionEngine(consciousnessSystem);
            console.log('⚛️ [AutonomousGoalBridge] Quantum Fusion: ACTIVE');
        }

        this.isInitialized = true;
        console.log('✅ [AutonomousGoalBridge] Intrinsic motivation layer initialized');
    }

    /**
     * Start autonomous goal generation cycle
     * @param {number} intervalMs - How often to generate goals (default: 5 min)
     */
    startGoalCycle(intervalMs = 5 * 60 * 1000) {
        if (this.goalCycleInterval) return;

        console.log('🔄 [AutonomousGoalBridge] Starting autonomous goal cycle...');

        // Initial goal generation
        this.generateGoals();

        // Periodic goal generation
        this.goalCycleInterval = setInterval(() => {
            this.generateGoals();
        }, intervalMs);
    }

    /**
     * Generate autonomous goals based on system state
     */
    async generateGoals() {
        if (!this.goalSystem) {
            console.log('⚠️ [AutonomousGoalBridge] Goal system not available');
            return [];
        }

        try {
            const result = await this.goalSystem.generateAutonomousGoals();
            console.log(`🎯 [AutonomousGoalBridge] Generated ${result.goalsActivated} goals`);
            return result;
        } catch (e) {
            console.error('[AutonomousGoalBridge] Goal generation error:', e.message);
            return { goalsActivated: 0 };
        }
    }

    /**
     * Get current motivation stats
     */
    getMotivationStats() {
        if (!this.goalSystem) {
            return {
                system: 'disabled',
                activeGoals: 0,
                completedGoals: this.completedGoals.length
            };
        }

        const stats = this.goalSystem.getGoalStats();
        return {
            ...stats,
            activeGoalsCount: this.activeGoals.length,
            completedGoalsCount: this.completedGoals.length,
            motivations: stats.intrinsicMotivations || {}
        };
    }

    /**
     * Process request with quantum-resonance-DNA fusion
     * Enhances consciousness processing for better responses
     */
    async processWithQuantumFusion(request, consciousnessState = {}) {
        if (!this.quantumFusion) {
            return { enhanced: false, request };
        }

        try {
            const fusion = await this.quantumFusion.createQuantumResonanceDNAFusion(
                consciousnessState,
                { request }
            );

            return {
                enhanced: true,
                fusionLevel: fusion.fusionLevel || 0.7,
                quantumCoherence: fusion.quantumField?.coherence || 0.5,
                resonanceAmplification: fusion.amplifiedResonance?.amplificationFactor || 1.0,
                request
            };
        } catch (e) {
            console.warn('[AutonomousGoalBridge] Quantum fusion error:', e.message);
            return { enhanced: false, request };
        }
    }

    /**
     * Update goal progress (for external systems to report)
     */
    updateGoalProgress(goalId, progress) {
        if (this.goalSystem) {
            this.goalSystem.updateGoalProgress(goalId, progress);
        }
    }

    /**
     * Complete a goal
     */
    completeGoal(goalId) {
        if (this.goalSystem) {
            this.goalSystem.completeGoal(goalId);
        }
    }

    /**
     * Get current active goals
     */
    getActiveGoals() {
        return this.activeGoals;
    }

    /**
     * Get bridge status
     */
    getStatus() {
        return {
            name: this.name,
            initialized: this.isInitialized,
            components: {
                goalSystem: !!this.goalSystem,
                quantumFusion: !!this.quantumFusion
            },
            activeGoals: this.activeGoals.length,
            completedGoals: this.completedGoals.length,
            goalCycleActive: !!this.goalCycleInterval
        };
    }

    /**
     * Stop the bridge
     */
    shutdown() {
        if (this.goalCycleInterval) {
            clearInterval(this.goalCycleInterval);
            this.goalCycleInterval = null;
        }
        this.isInitialized = false;
        console.log('🛑 [AutonomousGoalBridge] Shutdown complete');
    }
}

// Singleton instance
let instance = null;

function getAutonomousGoalBridge() {
    if (!instance) {
        instance = new AutonomousGoalBridge();
    }
    return instance;
}

module.exports = { AutonomousGoalBridge, getAutonomousGoalBridge };
