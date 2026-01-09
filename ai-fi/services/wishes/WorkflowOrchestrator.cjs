/**
 * Wish 3: Cross-System Workflow Orchestration Layer
 * 
 * Purpose: Autonomously manage complex business processes.
 * Function: Execute multi-step workflows involving API calls, DB updates, and user alerts.
 */

class WorkflowOrchestrator {
    constructor() {
        this.activeWorkflows = new Map();
    }

    initialize() {
        console.log('🎼 [WorkflowOrchestrator] Layer Initialized.');
    }

    startWorkflow(name, steps) {
        const id = `wf-${Date.now()}`;
        console.log(`🎼 [WorkflowOrchestrator] Starting workflow '${name}' (ID: ${id})`);

        this.activeWorkflows.set(id, { name, steps, status: 'running', progress: 0 });

        // Execute steps sequentially (mock)
        this.executeSteps(id, steps);
        return id;
    }

    async executeSteps(id, steps) {
        const workflow = this.activeWorkflows.get(id);
        const stepPromises = new Map();
        const stepContext = {
            results: {},
            workflowId: id
        };

        const executeSingleStep = async (step) => {
            // Await promises of all dependencies before starting this step
            if (step.dependencies && step.dependencies.length > 0) {
                const dependencyPromises = step.dependencies.map(depId => {
                    if (!stepPromises.has(depId)) {
                        throw new Error(`Unresolved dependency: Step '${step.id}' depends on '${depId}', which does not exist.`);
                    }
                    return stepPromises.get(depId);
                });
                await Promise.all(dependencyPromises);
            }

            // Conditional Execution
            if (step.condition && !step.condition(stepContext)) {
                console.log(`🎼 [WorkflowOrchestrator] ID ${id}: Skipping step '${step.id}' due to condition.`);
                const result = { success: true, status: 'skipped', output: `Skipped by condition` };
                stepContext.results[step.id] = result;
                return result;
            }

            const retryConfig = { attempts: 1, delay: 100, ...step.retry };
            for (let attempt = 1; attempt <= retryConfig.attempts; attempt++) {
                try {
                    console.log(`🎼 [WorkflowOrchestrator] ID ${id}: Executing step '${step.action}' (ID: ${step.id}, Attempt ${attempt}/${retryConfig.attempts})`);

                    // EVOLUTION 10: Pluggable Executor & Configuration Templating
                    const executionPromise = new Promise(async (resolve, reject) => {
                        try {
                            // Lazy-initialize executors on the orchestrator instance for reuse.
                            if (!this.executors) {
                                this.executors = {
                                    'delay': async (config) => {
                                        const ms = parseInt(config.ms, 10);
                                        if (isNaN(ms)) throw new Error(`Invalid 'ms' param for delay: ${config.ms}`);
                                        await new Promise(res => setTimeout(res, ms));
                                        return `Delayed for ${ms}ms`;
                                    },
                                    'log': async (config) => {
                                        const message = config.message || 'No message provided.';
                                        console.log(`🎼 [Workflow Step Log] ID ${step.id}:`, message);
                                        return message;
                                    },
                                    // In a real system, add executors for 'api', 'db', 'shell', etc.
                                };
                            }

                            const get = (obj, path, def) => {
                                if (typeof path !== 'string') return def;
                                return path.split('.').reduce((o, k) => (o || {})[k], obj) ?? def;
                            };

                            // Recursively resolve template strings like '{{results.stepA.output.id}}'
                            const resolveTemplates = (data) => {
                                if (typeof data === 'string') {
                                    return data.replace(/\{\{([^}]+)\}\}/g, (_, path) => {
                                        return get(stepContext, path.trim(), `{{${path.trim()}}}`);
                                    });
                                }
                                if (Array.isArray(data)) {
                                    return data.map(resolveTemplates);
                                }
                                if (typeof data === 'object' && data !== null) {
                                    return Object.keys(data).reduce((acc, key) => {
                                        acc[key] = resolveTemplates(data[key]);
                                        return acc;
                                    }, {});
                                }
                                return data;
                            };

                            // For backward compatibility, if 'type' is missing, treat 'action' as a log message.
                            const stepType = step.type || 'log';
                            const executor = this.executors[stepType];

                            if (!executor) {
                                throw new Error(`Unknown step type: '${stepType}' for step '${step.id}'`);
                            }

                            // If config is missing, create a default one for the 'log' type.
                            const baseConfig = step.config || { message: `Executing action: ${step.action}` };
                            const resolvedConfig = resolveTemplates(baseConfig);
                            const output = await executor(resolvedConfig);

                            resolve({ success: true, status: 'completed', output });
                        } catch (err) {
                            reject(err);
                        }
                    });

                    const racePromises = [executionPromise];
                    if (step.timeout) {
                        const timeoutPromise = new Promise((_, reject) =>
                            setTimeout(() => reject(new Error(`Step '${step.id}' timed out after ${step.timeout}ms`)), step.timeout)
                        );
                        racePromises.push(timeoutPromise);
                    }

                    const result = await Promise.race(racePromises);
                    stepContext.results[step.id] = result;
                    return result; // Success, exit retry loop.

                } catch (error) {
                    console.warn(`🎼 [WorkflowOrchestrator] ID ${id}: Step '${step.id}' failed on attempt ${attempt}.`, error.message);
                    if (attempt === retryConfig.attempts) {
                        console.error(`🎼 [WorkflowOrchestrator] ID ${id}: Step '${step.id}' failed after all retries.`);

                        // EVOLUTION 4: Advanced Error Handling
                        const onErrorPolicy = step.onError || 'fail'; // Default to failing the workflow

                        if (typeof onErrorPolicy === 'function') {
                            console.log(`🎼 [WorkflowOrchestrator] ID ${id}: Executing custom 'onError' handler for step '${step.id}'.`);
                            const result = onErrorPolicy(error, stepContext);
                            stepContext.results[step.id] = { success: false, status: 'handled', output: result };
                            return stepContext.results[step.id]; // Continue workflow with handled result
                        }

                        if (onErrorPolicy === 'continue') {
                            console.log(`🎼 [WorkflowOrchestrator] ID ${id}: Continuing workflow despite failure of step '${step.id}'.`);
                            const result = { success: false, status: 'failed_continued', error: error.message };
                            stepContext.results[step.id] = result;
                            return result; // Continue workflow, but this step is marked as failed
                        }

                        // Default 'fail' policy
                        workflow.status = 'failed';
                        throw new Error(`Step '${step.id}' failed, halting dependent steps.`);
                    }
                    if (retryConfig.delay > 0) {
                        await new Promise(resolve => setTimeout(resolve, retryConfig.delay));
                    }
                }
            }
        };

        // EVOLUTION 6: Optimized Event-Driven DAG Scheduler
        const concurrencyLimit = 5; // Configurable limit for parallel step execution
        let runningCount = 0;
        const completedSteps = new Set();
        const stepsMap = new Map(steps.map(step => [step.id, step]));

        // Pre-computation for efficient scheduling: O(S+E) where S=steps, E=edges
        const dependentsMap = new Map();
        const dependencyCount = new Map();
        steps.forEach(step => {
            dependentsMap.set(step.id, new Set());
            dependencyCount.set(step.id, (step.dependencies || []).length);
        });
        steps.forEach(step => {
            (step.dependencies || []).forEach(depId => {
                if (dependentsMap.has(depId)) {
                    dependentsMap.get(depId).add(step.id);
                }
            });
        });

        // EVOLUTION 7: Priority Queue-based Scheduler
        // This allows critical path or high-value steps to be executed first,
        // optimizing resource usage and reducing overall process latency.
        const executionPromise = new Promise((resolve, reject) => {
            // EVOLUTION 8: High-Performance Priority Queue
            // Replaces the inefficient array.sort() with a proper binary heap implementation.
            // This changes the complexity of scheduling a step from O(N log N) to O(log N),
            // significantly improving performance for workflows with high parallelism.
            class PriorityQueue {
                constructor(comparator = (a, b) => a > b) {
                    this._heap = [];
                    this._comparator = comparator;
                }
                size() { return this._heap.length; }
                get length() { return this._heap.length; } // For drop-in compatibility with the scheduler loop
                isEmpty() { return this.size() === 0; }
                peek() { return this._heap[0]; }
                push(value) {
                    this._heap.push(value);
                    this._siftUp();
                }
                pop() {
                    if (this.size() > 1) {
                        this._swap(0, this.size() - 1);
                    }
                    const poppedValue = this._heap.pop();
                    if (this.size() > 0) {
                        this._siftDown();
                    }
                    return poppedValue;
                }
                _parent(i) { return Math.floor((i - 1) / 2); }
                _leftChild(i) { return 2 * i + 1; }
                _rightChild(i) { return 2 * i + 2; }
                _swap(i, j) { [this._heap[i], this._heap[j]] = [this._heap[j], this._heap[i]]; }
                _compare(i, j) { return this._comparator(this._heap[i], this._heap[j]); }
                _siftUp() {
                    let nodeIdx = this.size() - 1;
                    while (nodeIdx > 0 && this._compare(nodeIdx, this._parent(nodeIdx))) {
                        this._swap(nodeIdx, this._parent(nodeIdx));
                        nodeIdx = this._parent(nodeIdx);
                    }
                }
                _siftDown() {
                    let nodeIdx = 0;
                    while (
                        (this._leftChild(nodeIdx) < this.size() && this._compare(this._leftChild(nodeIdx), nodeIdx)) ||
                        (this._rightChild(nodeIdx) < this.size() && this._compare(this._rightChild(nodeIdx), nodeIdx))
                    ) {
                        const greaterChildIdx =
                            this._rightChild(nodeIdx) < this.size() && this._compare(this._rightChild(nodeIdx), this._leftChild(nodeIdx))
                                ? this._rightChild(nodeIdx)
                                : this._leftChild(nodeIdx);
                        this._swap(nodeIdx, greaterChildIdx);
                        nodeIdx = greaterChildIdx;
                    }
                }
            }

            const priorityMap = { high: 3, normal: 2, low: 1 };
            const getPriority = (step) => priorityMap[step.priority] || 2;

            // The ready queue is now a high-performance binary heap.
            const readyQueue = new PriorityQueue((a, b) => getPriority(a) > getPriority(b));
            steps
                .filter(step => dependencyCount.get(step.id) === 0)
                .forEach(step => readyQueue.push(step));

            const addToReadyQueue = (step) => {
                readyQueue.push(step);
            };

            const scheduleNext = () => {
                // If all steps are done, the workflow is successful.
                if (completedSteps.size === steps.length) {
                    workflow.status = 'completed';
                    console.log(`🎼 [WorkflowOrchestrator] ID ${id}: Workflow '${workflow.name}' completed successfully.`);
                    return resolve(stepContext.results);
                }

                // Execute steps from the priority queue up to the concurrency limit.
                while (runningCount < concurrencyLimit && readyQueue.length > 0) {
                    const step = readyQueue.pop(); // Dequeue the highest priority step
                    runningCount++;

                    // Execute the step asynchronously.
                    executeSingleStep(step)
                        .then(() => {
                            const stepId = step.id;
                            runningCount--;
                            completedSteps.add(stepId);

                            // Update and log progress.
                            workflow.progress = (completedSteps.size / steps.length) * 100;
                            console.log(`🎼 [WorkflowOrchestrator] ID ${id}: Step '${stepId}' (Priority: ${step.priority || 'normal'}) resolved. Progress: ${workflow.progress.toFixed(0)}%`);

                            // Efficiently find and enqueue newly unblocked steps.
                            const dependents = dependentsMap.get(stepId) || new Set();
                            for (const dependentId of dependents) {
                                const newCount = dependencyCount.get(dependentId) - 1;
                                dependencyCount.set(dependentId, newCount);
                                if (newCount === 0) {
                                    readyQueue.push(stepsMap.get(dependentId));
                                }
                            }

                            // Attempt to schedule more work if slots are free.
                            scheduleNext();
                        })
                        .catch(error => {
                            // A step with a 'fail' policy has failed. Halt the entire workflow.
                            reject(error);
                        });
                }
            };

            // Initial scheduling call
            scheduleNext();
        });

                // Deadlock detection: if nothing is running but steps are left, dependencies are impossible to meet.
                if (runningCount === 0 && remainingSteps.size > 0) {
                    const remainingIds = Array.from(remainingSteps.keys()).join(', ');
                    reject(new Error(`Workflow deadlocked. Remaining steps with unmet dependencies: ${remainingIds}`));
                }
            };

            // Start the first scheduling cycle.
            schedule();
        });

        try {
            await executionPromise;

            if (workflow.status !== 'failed') {
                workflow.status = 'completed';
                workflow.progress = 100;
                console.log(`🎼 [WorkflowOrchestrator] ID ${id}: Workflow completed successfully.`);
            }
        } catch (error) {
            // This catch block now handles failures from the scheduler (deadlocks) or failed steps.
            workflow.status = 'failed';
            console.error(`🎼 [WorkflowOrchestrator] ID ${id}: Workflow execution failed.`, error.message);
        }
    }
}

module.exports = new WorkflowOrchestrator();
