/**
 * Healing Orchestrator Bridge - AI-Fi Integration
 * 
 * Prioritized self-healing with resource allocation and strategy registry.
 * Refactored from server/consciousness for AI-Fi's autonomous operations.
 * 
 * USE CASES:
 * - Prioritize multiple issues for simultaneous repair
 * - Allocate resources intelligently (don't overload)
 * - Track strategy performance over time
 * - Queue healing tasks with priority levels
 */

const { EventEmitter } = require('events');

class HealingPriorityQueue {
    constructor() {
        this.queue = [];
        this.maxSize = 50;
    }

    enqueue(task) {
        const healingTask = {
            id: task.id || `heal_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
            priority: task.priority || 5,
            type: task.type || 'general',
            target: task.target,
            description: task.description,
            strategy: task.strategy,
            createdAt: new Date().toISOString(),
            status: 'queued',
            attempts: 0,
            maxAttempts: task.maxAttempts || 3
        };

        this.queue.push(healingTask);
        this.queue.sort((a, b) => b.priority - a.priority);

        if (this.queue.length > this.maxSize) {
            this.queue.pop();
        }

        return healingTask;
    }

    dequeue() {
        return this.queue.shift();
    }

    peek() {
        return this.queue[0];
    }

    size() {
        return this.queue.length;
    }

    getByStatus(status) {
        return this.queue.filter(t => t.status === status);
    }

    updateStatus(taskId, status, meta = {}) {
        const task = this.queue.find(t => t.id === taskId);
        if (task) {
            task.status = status;
            task.lastUpdated = new Date().toISOString();
            Object.assign(task, meta);
        }
        return task;
    }

    remove(taskId) {
        const idx = this.queue.findIndex(t => t.id === taskId);
        if (idx >= 0) {
            return this.queue.splice(idx, 1)[0];
        }
        return null;
    }
}

class HealingStrategyRegistry {
    constructor() {
        this.strategies = new Map();
        this.performance = new Map();
        this.initializeStrategies();
    }

    initializeStrategies() {
        // Code healing strategies
        this.register('code_patch', {
            name: 'Code Patching',
            description: 'Apply targeted fixes to code issues',
            applicableTypes: ['syntax_error', 'runtime_error', 'type_mismatch'],
            resourceCost: 2,
            estimatedDurationMs: 5000,
            execute: async (task, context) => this.executeCodePatch(task, context)
        });

        this.register('config_repair', {
            name: 'Configuration Repair',
            description: 'Fix configuration and environment issues',
            applicableTypes: ['config_error', 'env_missing', 'dependency_issue'],
            resourceCost: 1,
            estimatedDurationMs: 2000,
            execute: async (task, context) => this.executeConfigRepair(task, context)
        });

        this.register('ux_optimization', {
            name: 'UX Optimization',
            description: 'Improve user experience issues',
            applicableTypes: ['layout_shift', 'accessibility', 'performance'],
            resourceCost: 3,
            estimatedDurationMs: 10000,
            execute: async (task, context) => this.executeUXOptimization(task, context)
        });

        this.register('api_recovery', {
            name: 'API Recovery',
            description: 'Recover from API failures and rate limits',
            applicableTypes: ['api_error', 'timeout', 'rate_limit'],
            resourceCost: 2,
            estimatedDurationMs: 3000,
            execute: async (task, context) => this.executeAPIRecovery(task, context)
        });

        this.register('rollback', {
            name: 'Safe Rollback',
            description: 'Roll back to previous known-good state',
            applicableTypes: ['critical_failure', 'data_corruption'],
            resourceCost: 4,
            estimatedDurationMs: 15000,
            execute: async (task, context) => this.executeRollback(task, context)
        });
    }

    register(name, strategy) {
        this.strategies.set(name, strategy);
        this.performance.set(name, { attempts: 0, successes: 0, failures: 0, avgDuration: 0 });
    }

    findBestStrategy(taskType, availableResources) {
        let bestStrategy = null;
        let bestScore = -1;

        for (const [name, strategy] of this.strategies) {
            if (!strategy.applicableTypes.includes(taskType)) continue;
            if (strategy.resourceCost > availableResources) continue;

            const perf = this.performance.get(name);
            const successRate = perf.attempts > 0 ? perf.successes / perf.attempts : 0.5;
            const score = successRate * (1 / strategy.resourceCost);

            if (score > bestScore) {
                bestScore = score;
                bestStrategy = { name, ...strategy };
            }
        }

        return bestStrategy;
    }

    recordResult(strategyName, success, durationMs) {
        const perf = this.performance.get(strategyName);
        if (perf) {
            perf.attempts++;
            if (success) perf.successes++;
            else perf.failures++;
            perf.avgDuration = (perf.avgDuration * (perf.attempts - 1) + durationMs) / perf.attempts;
        }
    }

    getPerformanceReport() {
        const report = {};
        for (const [name, perf] of this.performance) {
            report[name] = {
                ...perf,
                successRate: perf.attempts > 0 ? Math.round(perf.successes / perf.attempts * 100) : 0
            };
        }
        return report;
    }

    // Strategy execution methods
    async executeCodePatch(task, context) {
        // Integrate with autonomousDevBridge
        try {
            const autonomousDevBridge = require('./autonomousDevBridge.cjs');
            const result = await autonomousDevBridge.generatePatch?.({
                description: task.description,
                target: task.target,
                type: task.type
            });
            return { success: true, result };
        } catch (e) {
            return { success: false, error: e.message };
        }
    }

    async executeConfigRepair(task, context) {
        return { success: true, action: 'config_repaired', simulated: true };
    }

    async executeUXOptimization(task, context) {
        return { success: true, action: 'ux_optimized', simulated: true };
    }

    async executeAPIRecovery(task, context) {
        return { success: true, action: 'api_recovered', simulated: true };
    }

    async executeRollback(task, context) {
        try {
            const patchExecutor = require('../tools/patch-executor.cjs');
            const result = await patchExecutor.rollbackPatch?.(task.target);
            return { success: result?.success || false, result };
        } catch (e) {
            return { success: false, error: e.message };
        }
    }
}

class HealingOrchestratorBridge extends EventEmitter {
    constructor() {
        super();
        this.name = 'HealingOrchestratorBridge';
        this.initialized = false;

        this.queue = new HealingPriorityQueue();
        this.strategyRegistry = new HealingStrategyRegistry();

        // Resource management
        this.totalResources = 10;
        this.allocatedResources = 0;

        // Healing history
        this.healingHistory = [];
        this.maxHistorySize = 50;

        // Active tasks
        this.activeTasks = new Map();

        // Processing state
        this.isProcessing = false;
        this.processingInterval = null;
    }

    async initialize() {
        if (this.initialized) return this;

        console.log(`[${this.name}] Initializing healing orchestrator...`);

        // Start background processing
        this.startProcessing();

        this.initialized = true;
        this.emit('initialized');

        return this;
    }

    /**
     * Queue a healing task
     */
    queueHealingTask(task) {
        const queuedTask = this.queue.enqueue({
            ...task,
            strategy: task.strategy || this.strategyRegistry.findBestStrategy(task.type, this.getAvailableResources())?.name
        });

        this.emit('task:queued', queuedTask);

        // Trigger processing if not already running
        this.processNextTask();

        return queuedTask;
    }

    /**
     * Alias for queueHealingTask for API compatibility
     */
    queueTask(task) {
        return this.queueHealingTask(task);
    }

    /**
     * Get available resources
     */
    getAvailableResources() {
        return this.totalResources - this.allocatedResources;
    }

    /**
     * Process next task in queue
     */
    async processNextTask() {
        if (this.isProcessing) return;

        const nextTask = this.queue.peek();
        if (!nextTask) return;
        if (nextTask.status !== 'queued') return;

        const strategy = this.strategyRegistry.strategies.get(nextTask.strategy);
        if (!strategy || strategy.resourceCost > this.getAvailableResources()) {
            return; // Wait for resources
        }

        this.isProcessing = true;

        try {
            // Allocate resources
            this.allocatedResources += strategy.resourceCost;

            // Update task status
            this.queue.updateStatus(nextTask.id, 'processing', { startedAt: new Date().toISOString() });
            this.activeTasks.set(nextTask.id, nextTask);

            this.emit('task:started', nextTask);

            const startTime = Date.now();

            // Execute strategy
            const result = await strategy.execute(nextTask, { resources: this.getAvailableResources() });

            const duration = Date.now() - startTime;

            // Record performance
            this.strategyRegistry.recordResult(nextTask.strategy, result.success, duration);

            // Update task status
            const status = result.success ? 'completed' : 'failed';
            this.queue.updateStatus(nextTask.id, status, {
                completedAt: new Date().toISOString(),
                result,
                duration
            });

            // Move to history
            const completedTask = this.queue.remove(nextTask.id);
            if (completedTask) {
                this.healingHistory.unshift(completedTask);
                if (this.healingHistory.length > this.maxHistorySize) {
                    this.healingHistory.pop();
                }
            }

            this.activeTasks.delete(nextTask.id);
            this.emit('task:completed', { ...completedTask, result });

        } catch (error) {
            nextTask.attempts++;
            if (nextTask.attempts >= nextTask.maxAttempts) {
                this.queue.updateStatus(nextTask.id, 'failed', { error: error.message });
                this.queue.remove(nextTask.id);
            } else {
                this.queue.updateStatus(nextTask.id, 'queued');
            }
            this.emit('task:error', { task: nextTask, error });

        } finally {
            // Release resources
            if (strategy) {
                this.allocatedResources = Math.max(0, this.allocatedResources - strategy.resourceCost);
            }
            this.isProcessing = false;
        }

        // Process next task if available
        setImmediate(() => this.processNextTask());
    }

    /**
     * Start background processing
     */
    startProcessing() {
        if (this.processingInterval) return;

        this.processingInterval = setInterval(() => {
            this.processNextTask();
        }, 1000); // Check every second
    }

    /**
     * Stop background processing
     */
    stopProcessing() {
        if (this.processingInterval) {
            clearInterval(this.processingInterval);
            this.processingInterval = null;
        }
    }

    /**
     * Get orchestrator status
     */
    getStatus() {
        return {
            name: this.name,
            initialized: this.initialized,
            queue: {
                size: this.queue.size(),
                queued: this.queue.getByStatus('queued').length,
                processing: this.queue.getByStatus('processing').length
            },
            resources: {
                total: this.totalResources,
                allocated: this.allocatedResources,
                available: this.getAvailableResources()
            },
            activeTasks: this.activeTasks.size,
            historySize: this.healingHistory.length,
            strategyPerformance: this.strategyRegistry.getPerformanceReport()
        };
    }

    /**
     * Get healing history
     */
    getHistory(limit = 10) {
        return this.healingHistory.slice(0, limit);
    }

    /**
     * Get queue contents
     */
    getQueue() {
        return [...this.queue.queue];
    }
}

// Singleton instance
const healingOrchestratorBridge = new HealingOrchestratorBridge();

module.exports = healingOrchestratorBridge;
