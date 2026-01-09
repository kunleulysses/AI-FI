/**
 * AI-Fi Job Queue
 * Simple in-memory queue with retry logic for diagnostic jobs.
 * In production, this should be replaced by Redis/Bull.
 */

const Telemetry = require('./telemetry.cjs');

class JobQueue {
    constructor(concurrency = 2) {
        this.queue = [];
        this.active = 0;
        this.concurrency = concurrency;
        this.processing = false;
    }

    /**
     * Add a job to the queue
     * @param {Function} task - Async function to execute
     * @param {Object} metadata - Job metadata for logging
     * @returns {Promise} - Resolves when job completes
     */
    add(task, metadata = {}) {
        return new Promise((resolve, reject) => {
            this.queue.push({
                task,
                metadata,
                resolve,
                reject,
                retries: 0,
                addedAt: Date.now()
            });
            this.process();
        });
    }

    async process() {
        if (this.active >= this.concurrency || this.queue.length === 0) {
            return;
        }

        this.active++;
        const job = this.queue.shift();
        const start = Date.now();

        try {
            console.log(`[Queue] Starting job: ${job.metadata.type || 'unknown'} (${this.queue.length} remaining)`);
            const result = await job.task();

            const duration = Date.now() - start;
            Telemetry.recordScan(duration, true);

            job.resolve(result);
        } catch (error) {
            const duration = Date.now() - start;
            console.error(`[Queue] Job failed: ${error.message}`);

            if (job.retries < 2) {
                job.retries++;
                console.log(`[Queue] Retrying job (attempt ${job.retries + 1})...`);
                // Exponential backoff: 1s, 2s
                setTimeout(() => {
                    this.queue.push(job); // Re-queue
                    this.active--;
                    this.process();
                }, Math.pow(2, job.retries) * 1000);
                return; // Don't decrement active yet, wait for timeout callback logic (actually we should decrement now to allow others, but for simplicity let's keep slot "reserved" or just re-add. Re-adding is better.)
                // Correction: Re-adding to queue means we should decrement active now so another slot opens up? 
                // Actually, let's just re-push and decrement active.
            } else {
                Telemetry.recordScan(duration, false, error.name);
                job.reject(error);
            }
        }

        this.active--;
        this.process();
    }

    getStatus() {
        return {
            queued: this.queue.length,
            active: this.active,
            concurrency: this.concurrency
        };
    }
}

// Singleton instance
const diagnosticQueue = new JobQueue(2); // Allow 2 concurrent scans

module.exports = diagnosticQueue;
