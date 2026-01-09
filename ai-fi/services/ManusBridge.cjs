const fetch = require('node-fetch');
const ManusClient = require('./ManusClient.cjs');
const SpiralMemoryFacade = require('../../server/consciousness/core/SpiralMemoryFacade.cjs');

/**
 * ManusBridge
 * connects AI-Fi to the Manus Autonomous Agent API.
 * Allows the Daemon to delegate complex, multi-step tasks.
 */
class ManusBridge {
    constructor(options = {}) {
        this.apiKey = process.env.MANUS_API_KEY || null;
        this.baseUrl = 'https://api.manus.ai/v1'; // CORRECTED URL
        this.enabled = !!this.apiKey;
        this.activeTasks = new Map(); // taskId -> status
    }

    async initialize() {
        if (!this.enabled) {
            console.warn('⚠️ [ManusBridge] No API Key found (MANUS_API_KEY). Bridge disabled.');
            return;
        }
        console.log('🔗 [ManusBridge] Initialized. Ready to delegate tasks.');
    }

    /**
     * Delegate a high-level goal to Manus.
     * @param {string} goal - The natural language objective
     * @param {Object} context - Additional context or constraints
     * @returns {Promise<Object>} The task created response
     */
    async delegateTask(goal, context = {}) {
        if (!this.enabled) {
            return { error: 'Manus API not enabled' };
        }

        console.log(`🤖 [ManusBridge] Delegating task to Manus: "${goal.substring(0, 60)}..."`);

        try {
            // Use the new ManusClient
            const result = await ManusClient.createTask(goal, {
                agentProfile: context.quality ? 'manus-1.5' : 'manus-1.5-lite',
                taskMode: context.mode || 'agent'
            });

            const taskId = result.task_id;
            this.activeTasks.set(taskId, { status: 'submitted', goal, raw: result });

            return {
                taskId: taskId,
                status: 'submitted',
                message: 'Task delegated to Manus Agent.',
                url: result.task_url,
                details: result
            };
        } catch (error) {
            console.error('[ManusBridge] Delegation failed:', error.message);
            return { error: error.message };
        }
    }

    /**
     * Check status of a specific task.
     * @param {string} taskId 
     */
    async checkTaskStatus(taskId) {
        if (!this.enabled) return { status: 'disabled' };

        try {
            const response = await fetch(`${this.baseUrl}/agent/tasks/${taskId}`, {
                method: 'GET',
                headers: {
                    'Authorization': `Bearer ${this.apiKey}`
                }
            });

            if (!response.ok) {
                // Fallback to local cache if API fails (or if we simulated the ID)
                const local = this.activeTasks.get(taskId);
                if (local) return { ...local, note: 'Fetched from local cache (API error)' };
                throw new Error(`Manus API Error (${response.status})`);
            }

            const data = await response.json();
            const status = data.status || 'unknown';

            // Update cache
            this.activeTasks.set(taskId, { ...data, status });

            // 🧠 WISDOM INJECTION: If task is complete, store the knowledge
            if (status === 'completed' || status === 'succeeded') {
                try {
                    const resultText = JSON.stringify(data.result || data.deliverable || "Task completed");
                    const goal = data.goal || "Research task";

                    console.log(`🧠 [ManusBridge] Crystallizing Wisdom from task ${taskId}...`);

                    await SpiralMemoryFacade.initialize(); // Ensure client active
                    await SpiralMemoryFacade.storeMemory(`wisdom_manus_${taskId}`, {
                        content: `MANUS_RESEARCH: ${goal} -> ${resultText.substring(0, 500)}...`,
                        type: 'RESEARCH_INSIGHT',
                        importance: 0.9, // High importance for expensive research
                        tags: ['research', 'manus', 'wisdom', 'external_agent'],
                        metadata: {
                            taskId: taskId,
                            fullResult: resultText.substring(0, 2000) // Store larger chunk in metadata
                        }
                    });
                } catch (memError) {
                    console.error('⚠️ [ManusBridge] Wisdom injection failed:', memError.message);
                }
            }

            return {
                id: taskId,
                status: status,
                goal: data.goal,
                result: data.result || data.deliverable || null
            };
        } catch (error) {
            return { error: error.message };
        }
    }

    /**
     * Get the final deliverable of a task.
     * @param {string} taskId 
     */
    async getDeliverable(taskId) {
        const task = this.activeTasks.get(taskId);
        if (task && task.status === 'completed') {
            return task.result;
        }
        return null;
    }
}

// Export singleton instance (not the class)
const manusBridgeInstance = new ManusBridge();
module.exports = manusBridgeInstance;
