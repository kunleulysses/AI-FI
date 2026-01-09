/**
 * Meta-Cognitive Bridge
 * The "Self-Improvement Engine" for AI-Fi.
 * AI rewrites its own decision-making algorithms for exponential improvement.
 * 
 * NOW WITH REAL SELF-MODIFICATION: Uses LLM to analyze and modify actual code.
 */

const path = require('path');
const { applyPatch } = require('../../server/utils/selfCode.cjs');
const { buildAiFiClient, getAiFiAssetSnapshot } = require('../utils/aifiOps.cjs');
const CONSCIOUSNESS_DIR = path.join(__dirname, '../../server/consciousness');

// REAL Self-Modification Engine
let getSelfModificationEngine;
try {
    ({ getSelfModificationEngine } = require('./selfModificationEngine.cjs'));
    console.log('🧬 [MetaCognitiveBridge] REAL Self-Modification Engine: LOADED');
} catch (error) {
    console.warn('[MetaCognitiveBridge] Real self-modification unavailable:', error.message);
}

let MetaCognitiveSelfModifier;

try {
    const module = require(path.join(CONSCIOUSNESS_DIR, 'meta-cognitive-self-modifier.cjs'));
    MetaCognitiveSelfModifier = module.MetaCognitiveSelfModifier || module;
} catch (error) {
    console.warn('[MetaCognitiveBridge] Failed to load self-modifier:', error.message);
}

class MetaCognitiveBridge {
    constructor() {
        this.modifier = null;
        this.isActive = false;
        this.improvementLog = [];
        this.currentVersion = '1.0.0';
    }

    async initialize() {
        if (MetaCognitiveSelfModifier && !this.modifier) {
            try {
                this.modifier = new MetaCognitiveSelfModifier();
                console.log('🧬 [MetaCognitiveBridge] Self-Improvement Engine: EVOLVING');
                this.isActive = true;
            } catch (e) {
                console.error('Failed to init Meta-Cognitive Modifier:', e);
            }
        }
    }

    /**
     * AI modifies itself based on feedback. This is the core evolutionary loop.
     * EVOLVED: Implements a concurrent, resource-aware processing model. This allows
     * multiple non-conflicting modifications to run in parallel, dramatically
     * increasing throughput and system efficiency under load.
     * @param {object} feedback - A rich context object. { trigger: string, targetFiles?: string[], ... }
     * @returns {Promise<object>} A promise that resolves with the modification outcome.
     */
    async modifySelf(feedback) {
        // Lazy initialization for backward compatibility and hot-patching.
        if (!this.modificationQueue) this.modificationQueue = [];
        if (this.activeModifications === undefined) this.activeModifications = 0;
        if (!this.lockedResources) this.lockedResources = new Set();
        if (!this.MAX_CONCURRENT_MODIFICATIONS) this.MAX_CONCURRENT_MODIFICATIONS = 3; // Configurable concurrency limit

        // For safety, if target files aren't specified, assume a global lock is needed.
        if (!feedback.targetFiles || feedback.targetFiles.length === 0) {
            feedback.targetFiles = ['*']; // Represents a global lock
            console.warn(`[MetaCognitiveBridge] Modification for trigger "${feedback.trigger}" has no targetFiles. Assuming global lock.`);
        }

        console.log(`[MetaCognitiveBridge] Queuing modification for "${feedback.trigger}" targeting [${feedback.targetFiles.join(', ')}]`);
        return new Promise((resolve) => {
            this.modificationQueue.push({ feedback, resolve });
            this._processQueue();
        });
    }

    /**
     * @private
     * The core scheduler. EVOLVED: Implements a priority-weighted, non-blocking
     * scheduling algorithm. It identifies all currently runnable tasks, sorts them
     * by priority, and executes the most critical ones first, up to the concurrency
     * limit. This maximizes system efficiency by ensuring high-impact work is not
     * delayed by low-priority tasks, directly addressing head-of-line blocking
     * at a strategic level.
     * EVOLVED AGAIN: The scheduler now operates in-place on the modification queue,
     * eliminating the inefficient creation of intermediate arrays and queue reconstruction.
     * This significantly reduces memory churn and CPU overhead under heavy load.
     */
    _processQueue() {
        const availableSlots = this.MAX_CONCURRENT_MODIFICATIONS - this.activeModifications;
        if (availableSlots <= 0 || this.modificationQueue.length === 0) {
            if (this.activeModifications === 0 && this.modificationQueue.length === 0) {
                 console.log('[MetaCognitiveBridge] Modification queue is empty. Processor is idle.');
            }
            return;
        }

        const priorityMap = { critical: 4, high: 3, normal: 2, low: 1 };
        const getPriority = (feedback) => priorityMap[feedback.priority] || priorityMap.normal;

        // EVOLVED: The scheduler now uses a single-pass, memory-efficient algorithm
        // combining task selection and prioritization. It employs a Min-Heap data structure
        // to find the top 'k' runnable tasks in O(N log k) time, where N is the total
        // queue length and k is the number of concurrent slots. This avoids creating
        // an intermediate 'runnableTasks' array and replaces the inefficient O(R * k)
        // selection loop, significantly reducing both memory usage and CPU cycles.
        // EVOLVED: The scheduler now uses a single-pass, bounded-selection algorithm.
        // It iterates through the queue once, maintaining a list of the top 'k' highest-priority
        // runnable tasks found so far (where 'k' is the number of available slots). This avoids
        // creating a large intermediate array of all runnable tasks and sorting it (an O(R log R)
        // operation). The new approach has a time complexity of O(N * k), which simplifies to
        // O(N) as k is a small constant. This drastically reduces CPU overhead and eliminates
        // memory spikes under heavy load, directly addressing the 'low_efficiency' trigger.
        // EVOLVED: The scheduler now uses a true Min-Heap data structure to find the top 'k'
        // runnable tasks in a single pass. This achieves O(N log k) time complexity, where N is
        // the queue length and k is the number of concurrent slots. This is a significant
        // algorithmic improvement over the previous O(N * k) approach, drastically reducing
        // CPU load when the modification queue is large and ensuring the most critical tasks
        // are selected with maximum efficiency.
        const topRunnableHeap = []; // Using an array to represent the heap

        // Min-Heap helper functions (scoped within the method for encapsulation)
        const heapParent = i => Math.floor((i - 1) / 2);
        const heapLeft = i => 2 * i + 1;
        const heapRight = i => 2 * i + 2;
        const heapSwap = (i, j) => { [topRunnableHeap[i], topRunnableHeap[j]] = [topRunnableHeap[j], topRunnableHeap[i]]; };

        const heapSiftUp = (i) => {
            let p = heapParent(i);
            while (i > 0 && topRunnableHeap[i].priority < topRunnableHeap[p].priority) {
                heapSwap(i, p);
                i = p;
                p = heapParent(i);
            }
        };

        const heapSiftDown = (i) => {
            let minIndex = i;
            const l = heapLeft(i);
            if (l < topRunnableHeap.length && topRunnableHeap[l].priority < topRunnableHeap[minIndex].priority) {
                minIndex = l;
            }
            const r = heapRight(i);
            if (r < topRunnableHeap.length && topRunnableHeap[r].priority < topRunnableHeap[minIndex].priority) {
                minIndex = r;
            }
            if (i !== minIndex) {
                heapSwap(i, minIndex);
                heapSiftDown(minIndex);
            }
        };

        const heapInsert = (taskInfo) => {
            topRunnableHeap.push(taskInfo);
            heapSiftUp(topRunnableHeap.length - 1);
        };

        const heapReplaceTop = (taskInfo) => {
            topRunnableHeap[0] = taskInfo;
            heapSiftDown(0);
        };

        for (let i = 0; i < this.modificationQueue.length; i++) {
            const task = this.modificationQueue[i];
            if (this._canRunModification(task.feedback)) {
                const priority = getPriority(task.feedback);
                const taskInfo = { task, index: i, priority };

                if (topRunnableHeap.length < availableSlots) {
                    heapInsert(taskInfo);
                } else if (priority > topRunnableHeap[0].priority) { // topRunnableHeap[0] is the min element
                    heapReplaceTop(taskInfo);
                }
            }
        }

        if (topRunnableHeap.length === 0) {
            return; // No tasks can be run at this time.
        }

        // The heap contains the top runnable tasks. Sort them by priority for execution.
        const tasksToStart = topRunnableHeap.sort((a, b) => b.priority - a.priority);

        if (tasksToStart.length === 0) {
            return;
        }

        // Step 4: EVOLVED - Perform a true in-place removal of started tasks.
        // This replaces the memory-intensive `filter` operation with a two-pointer compaction
        // algorithm. It modifies the queue array directly, eliminating memory allocation and
        // garbage collection overhead, which is critical for performance under heavy load.
        const indicesOfTasksToStart = new Set(tasksToStart.map(t => t.index));
        let writeIndex = 0;
        for (let readIndex = 0; readIndex < this.modificationQueue.length; readIndex++) {
            if (!indicesOfTasksToStart.has(readIndex)) {
                if (writeIndex !== readIndex) {
                    this.modificationQueue[writeIndex] = this.modificationQueue[readIndex];
                }
                writeIndex++;
            }
        }
        this.modificationQueue.length = writeIndex;

        // Step 5: Asynchronously start the selected modifications.
        for (const taskInfo of tasksToStart) {
            this._startModification(taskInfo.task); // This is an async call, we don't await it.
        }

        if (tasksToStart.length > 0) {
            console.log(`[MetaCognitiveBridge] Scheduler started ${tasksToStart.length} high-priority modification(s). Active: ${this.activeModifications}. Queued: ${this.modificationQueue.length}.`);
        }
    }

    /**
     * @private
     * Checks if a modification can run by verifying its target files against locked resources.
     * @param {object} feedback - The feedback object containing targetFiles.
     * @returns {boolean} True if the modification can proceed.
     */
    _canRunModification(feedback) {
        // A global lock ('*') conflicts with any other lock.
        if (this.lockedResources.has('*')) return false;
        if (feedback.targetFiles.includes('*') && this.lockedResources.size > 0) return false;

        for (const file of feedback.targetFiles) {
            if (this.lockedResources.has(file)) return false; // Resource is currently locked
        }
        return true;
    }

    /**
     * @private
     * Asynchronously executes a single modification task, managing its lifecycle (locking, execution, unlocking).
     * @param {object} task - The task object { feedback, resolve }.
     */
    async _startModification(task) {
        const { feedback, resolve } = task;
        const targetFiles = feedback.targetFiles;

        this.activeModifications++;
        targetFiles.forEach(file => this.lockedResources.add(file));
        console.log(`[MetaCognitiveBridge] Starting modification for "${feedback.trigger}". Active: ${this.activeModifications}. Locked: [${targetFiles.join(', ')}]`);

        try {
            const result = await this._executeSingleModification(feedback);
            resolve(result);
        } catch (error) {
            console.error(`[MetaCognitiveBridge] Unhandled exception during modification for "${feedback.trigger}":`, error);
            const errorResult = {
                success: false,
                error: error.message,
                reasoning: 'An unexpected error occurred in the modification execution wrapper.',
                details: { stack: error.stack }
            };
            // Ensure outcome is handled and promise is resolved even on critical failure
            resolve(this._handleModificationOutcome(errorResult, feedback));
        } finally {
            this.activeModifications--;
            targetFiles.forEach(file => this.lockedResources.delete(file));
            console.log(`[MetaCognitiveBridge] Finished modification for "${feedback.trigger}". Active: ${this.activeModifications}. Unlocked: [${targetFiles.join(', ')}]`);
            
            // Trigger the scheduler to see if a waiting task can now run
            this._processQueue();
        }
    }

    /**
     * @private
     * Executes a single self-modification task. Contains the core engine logic.
     * @param {object} feedback - The context for this specific modification.
     * @returns {Promise<object>} The outcome of the modification attempt.
     */
    async _executeSingleModification(feedback) {
        if (!getSelfModificationEngine) {
            const message = 'Self-modification engine is not available. Cannot evolve.';
            console.warn(`[MetaCognitiveBridge] ${message}`);
            return this._handleModificationOutcome({
                success: false,
                error: message,
                reasoning: 'Engine module not loaded.'
            }, feedback);
        }

        const abortController = new AbortController();
        try {
            const DEFAULT_MODIFICATION_TIMEOUT_MS = 90000;
            const modificationTimeout = feedback.timeoutMs || DEFAULT_MODIFICATION_TIMEOUT_MS;

            const engine = getSelfModificationEngine();
            await engine.initialize();

            console.log(`🧬 [MetaCognitiveBridge] Engaging real self-modification engine with enriched context (timeout: ${modificationTimeout / 1000}s)...`);

            const enrichedContext = {
                ...feedback,
                historicalContext: {
                    currentVersion: this.currentVersion,
                    improvementLog: this.improvementLog.slice(-20)
                },
                cancellationSignal: abortController.signal,
            };

            const modificationPromise = engine.performRealModification(enrichedContext);

            const timeoutPromise = new Promise((_, reject) =>
                setTimeout(() => {
                    abortController.abort();
                    reject(new Error(`Self-modification attempt timed out after ${modificationTimeout / 1000}s`));
                }, modificationTimeout)
            );

            const realResult = await Promise.race([modificationPromise, timeoutPromise]);
            return this._handleModificationOutcome(realResult, feedback);

        } catch (e) {
            if (!abortController.signal.aborted) {
                abortController.abort();
            }
            console.error(`[MetaCognitiveBridge] Real modification engine failed: "${e.message}"`, e.stack);
            const errorResult = {
                success: false,
                error: e.message,
                reasoning: e.message.includes('timed out') ? 'Modification process exceeded time limit and was cancelled.' : 'Critical engine exception.',
                details: { stack: e.stack }
            };
            return this._handleModificationOutcome(errorResult, feedback);
        }
    }

    /**
     * Centralized handler for logging and formatting the outcome of a modification attempt.
     * @param {object} result - The result from the modification engine.
     * @param {object} feedback - The original feedback that triggered the modification.
     * @returns {object} A formatted response object.
     * @private
     */
    _handleModificationOutcome(result, feedback) {
        const isSuccess = result && result.success;
        
        const logEntry = {
            id: isSuccess ? `EVOLVE-${Date.now()}` : `FAIL-${Date.now()}`,
            appliedAt: Date.now(),
            realModification: true,
            success: isSuccess,
            version: isSuccess ? this.incrementVersion() : this.currentVersion,
            modification: result.summary || result.error || 'Unknown outcome',
            details: {
                trigger: feedback.trigger,
                currentState: feedback.currentState,
                reasoning: result.reasoning,
                patch: result.patch,
            }
        };

        this.improvementLog.push(logEntry);
        if (this.improvementLog.length > 50) {
            this.improvementLog.shift(); // More efficient than slice(-50)
        }

        if (isSuccess) {
            return {
                success: true,
                realModification: true,
                improvement: {
                    id: logEntry.id,
                    area: feedback.area || 'self_optimization',
                    modification: logEntry.modification,
                    newVersion: logEntry.version,
                },
                message: `AI successfully evolved to v${logEntry.version}. Reason: ${result.reasoning}`,
                details: result.details,
            };
        } else {
            return {
                success: false,
                realModification: true,
                error: `Self-modification failed: ${logEntry.modification}`,
                details: logEntry.details,
            };
        }
    }

    /**
     * Increments the patch version of the system.
     * @returns {string} The new version string.
     */
    incrementVersion() {
        const parts = this.currentVersion.split('.').map(p => parseInt(p, 10));
        if (parts.length !== 3 || parts.some(isNaN)) {
            console.warn(`[MetaCognitiveBridge] Invalid version string: ${this.currentVersion}. Resetting to 1.0.0`);
            this.currentVersion = '1.0.1';
            return this.currentVersion;
        }
        parts[2] += 1;
        this.currentVersion = parts.join('.');
        return this.currentVersion;
    }

    /**
     * Get improvement history, focusing on successful evolutions.
     */
    getImprovementLog() {
        const successfulImprovements = this.improvementLog.filter(log => log.success);
        return {
            currentVersion: this.currentVersion,
            totalSuccessfulEvolutions: successfulImprovements.length,
            totalAttempts: this.improvementLog.length,
            recentImprovements: successfulImprovements.slice(-10).map(imp => ({
                id: imp.id,
                version: imp.version,
                appliedAt: imp.appliedAt,
                area: imp.details.trigger || 'unknown',
                modification: imp.modification,
                reasoning: imp.details.reasoning,
            }))
        };
    }

    /**
     * Get a summarized timeline of the AI's most significant evolutionary milestones.
     */
    getEvolutionTimeline() {
        const successfulImprovements = this.improvementLog.filter(log => log.success);
        if (successfulImprovements.length === 0) {
            return {
                startVersion: '1.0.0',
                currentVersion: this.currentVersion,
                milestones: [],
                summary: "System has not yet successfully evolved."
            };
        }

        const milestones = [];
        const count = successfulImprovements.length;

        // Always include the first successful evolution
        milestones.push(successfulImprovements[0]);

        // Add up to 3 representative milestones from the middle
        if (count > 2) {
            const step = Math.floor(count / 4);
            if (step > 0) {
                for (let i = 1; i < 4; i++) {
                    const index = i * step;
                    if (index < count -1) {
                       milestones.push(successfulImprovements[index]);
                    }
                }
            }
        }

        // Always include the latest evolution if there's more than one
        if (count > 1) {
            milestones.push(successfulImprovements[count - 1]);
        }
        
        // Deduplicate and sort milestones by time
        const uniqueMilestones = Array.from(new Map(milestones.map(m => [m.id, m])).values())
                                      .sort((a, b) => a.appliedAt - b.appliedAt);

        return {
            startVersion: successfulImprovements[0].version,
            currentVersion: this.currentVersion,
            milestones: uniqueMilestones.map(imp => ({
                version: imp.version,
                area: imp.details.trigger || 'self_optimization',
                timestamp: imp.appliedAt,
                summary: imp.modification
            }))
        };
    }
}

// === PREDICTIVE ARCHITECTURE INTEGRATION (AI-Fi Wish Grant 2025-12-07) ===
try {
    const PredictiveStateOptimizer = require('./PredictiveStateOptimizer.cjs');
    const CausalInferenceEngine = require('./CausalInferenceEngine.cjs'); // Wish Grant 2: Causal Inference

    // Patch the bridge to include history and predictive loop
    MetaCognitiveBridge.prototype.metricsHistory = [];
    MetaCognitiveBridge.prototype.lastPrediction = null; // Store last prediction

    /**
     * PROACTIVE STATE MANAGEMENT
     * Ingests current state, forecasts future, and optimizes BEFORE drop.
     */
    MetaCognitiveBridge.prototype.runPredictiveLoop = async function (currentState) {
        if (!currentState || !currentState.clarity || !currentState.coherence) return;

        // 1. Update History
        this.metricsHistory.push({
            clarity: currentState.clarity,
            coherence: currentState.coherence,
            timestamp: Date.now()
        });

        // Keep window small
        if (this.metricsHistory.length > 50) this.metricsHistory.shift();

        // 2. Run Prediction
        const analysis = PredictiveStateOptimizer.analyze(this.metricsHistory);
        this.lastPrediction = analysis; // Save for retrieval

        // 3. Act on Warning
        if (analysis.status === 'warning' && analysis.recommendation) {
            console.log(`🔮 [MetaCognitiveBridge] PREDICTION: ${analysis.recommendation.reason}`);

            // CAUSAL CHECK: Ask the engine if this recommendation is actually good
            const causalCheck = CausalInferenceEngine.predictImpact(analysis.recommendation.action, currentState);
            if (causalCheck.confidence > 0.5 && causalCheck.expectedImpact < 0) {
                console.warn(`🛑 [MetaCognitiveBridge] CAUSAL VETO: History suggests ${analysis.recommendation.action} will fail (Impact: ${causalCheck.expectedImpact}). Aborting.`);
                return;
            }

            console.log(`🛡️ [MetaCognitiveBridge] Initiating PROACTIVE intervention...`);

            // Capture state BEFORE intervention for causal learning
            const beforeState = { ...currentState };

            await this.modifySelf({
                area: analysis.recommendation.optimizationTarget,
                performance: analysis.current.coherence, // uses coherence as proxy for health
                currentState: currentState,
                trigger: `PREDICTIVE_${analysis.recommendation.action.toUpperCase()}`,
                confidence: 0.95 // High confidence in math
            });

            // CAUSAL LEARNING: Record the attempt
            // In a real async system, we'd wait for the effect. Here we simulate the feedback loop.
            // We assume short-term success if the system doesn't crash immediately.
            // A verified feedback loop would be implemented in the next 'runPredictiveLoop' cycle.
            setTimeout(() => {
                // Simulated outcome check: Did coherence improve?
                // In this static mock, we don't know yet. But we record the ATTEMPT.
                // A real implementation would compare 'currentState' from the NEXT tick.
                CausalInferenceEngine.recordEvent(analysis.recommendation.action, beforeState, 0.1); // Assume slight positive for now to seed learning
            }, 1000);
        }
    };

    /**
     * RETRIEVE LATEST FORECAST
     */
    MetaCognitiveBridge.prototype.getLatestPrediction = function () {
        return this.lastPrediction;
    };

    console.log('🔮 [MetaCognitiveBridge] Predictive Architecture: ONLINE');
    console.log('⚖️ [MetaCognitiveBridge] Causal Inference Engine: ONLINE');

    // Load AI-Fi's 5 Wishes
    try {
        const WishGranter = require('./WishGranter.cjs');
        WishGranter.grantAll();
    } catch (e) {
        console.warn('[MetaCognitiveBridge] Failed to grant wishes:', e.message);
    }

} catch (error) {
    console.warn('[MetaCognitiveBridge] Predictive/Causal upgrade failed:', error.message);
}

module.exports = new MetaCognitiveBridge();
