/**
 * Wish 1: Metrc Data Synchronization & Compliance Reporting Module
 * 
 * Purpose: Automate cannabis compliance reporting to Metrc.
 * Function: Syncs sales, inventory, and package data.
 */

class MetrcComplianceModule {
    constructor() {
        this.apiEndpoint = process.env.METRC_API_URL || 'https://sandbox-api-ca.metrc.com';
        this.apiKey = process.env.METRC_API_KEY;
        this.syncInterval = parseInt(process.env.METRC_SYNC_INTERVAL_MS, 10) || 3600000; // 1 hour, configurable
        this.state = 'STOPPED'; // States: STOPPED, RUNNING, SYNCING, DISABLED, ERROR
        this.timeoutId = null;
        this.abortController = null; // To control async operations
    }

    initialize() {
        if (!this.apiKey) {
            console.log('🌿 [MetrcCompliance] Module dormant (METRC_API_KEY not found).');
            this.state = 'DISABLED';
            return;
        }
        console.log(`🌿 [MetrcCompliance] Module Initialized. Sync interval: ${this.syncInterval / 1000}s.`);
        this.start();
    }

    start() {
        if (this.state === 'RUNNING' || this.state === 'SYNCING') {
            console.log('🌿 [MetrcCompliance] Sync loop is already active.');
            return;
        }
        this.state = 'RUNNING';
        this.abortController = new AbortController();
        console.log('🌿 [MetrcCompliance] Starting sync loop...');
        // Use setImmediate to avoid blocking the event loop on initial start
        setImmediate(() => this.runSyncLoop());
    }

    stop() {
        console.log('🌿 [MetrcCompliance] Stopping sync loop...');
        this.state = 'STOPPED';
        if (this.abortController) {
            this.abortController.abort();
            this.abortController = null;
        }
        if (this.timeoutId) {
            clearTimeout(this.timeoutId);
            this.timeoutId = null;
        }
    }

    async runSyncLoop() {
        if (this.state !== 'RUNNING' || this.abortController.signal.aborted) {
            return;
        }

        try {
            await this.syncData(this.abortController.signal);
        } catch (error) {
            if (error.name === 'AbortError') {
                console.log('🌿 [MetrcCompliance] Sync operation was aborted.');
                return; // Graceful stop, do not reschedule
            }
            console.error('🌿 [MetrcCompliance] Critical error during synchronization:', error.message);
            this.state = 'ERROR';
            // In an error state, use a longer backoff before retrying
            this.timeoutId = setTimeout(() => {
                if (this.state === 'STOPPED') return; // Check if stopped during backoff
                this.state = 'RUNNING'; // Attempt to recover
                this.runSyncLoop();
            }, this.syncInterval * 5);
            return;
        }

        // Schedule the next run only on success and if not aborted
        if (!this.abortController.signal.aborted) {
            this.timeoutId = setTimeout(() => this.runSyncLoop(), this.syncInterval);
        }
    }

    async syncData(signal) {
        this.state = 'SYNCING';
        // Evolved to a higher default concurrency, as batch-level processing is I/O bound.
        const concurrencyLimit = parseInt(process.env.METRC_CONCURRENCY_LIMIT, 10) || 5;
        console.log(`🌿 [MetrcCompliance] Starting data synchronization cycle with concurrency: ${concurrencyLimit}...`);
        this.transfersFetched = false; // Reset mock state

        const jobs = [
            { name: 'Sales', fetcher: this._fetchPendingSales, retries: 3, batchSize: 100 },
            { name: 'Packages', fetcher: this._fetchPendingPackages, retries: 3, batchSize: 50 },
            { name: 'Transfers', fetcher: this._fetchPendingTransfers, retries: 2, batchSize: 25 },
        ];

        // Producer: An async generator that concurrently fetches from all jobs and yields batches as they become available.
        // This uses a racing mechanism to ensure the worker pool is constantly fed, maximizing throughput.
        async function* batchProducer() {
            // Create an async iterator for each job type.
            const jobIterators = jobs.map(job => {
                const jobGenerator = async function*() {
                    let page = 0;
                    let hasMoreData = true;
                    while (hasMoreData && !signal.aborted) {
                        try {
                            const data = await job.fetcher.call(this, job.batchSize, page, signal);
                            if (data && data.length > 0) {
                                yield { job, data, page };
                                hasMoreData = data.length === job.batchSize;
                                page++;
                            } else {
                                hasMoreData = false; // No more data for this job.
                            }
                        } catch (error) {
                            if (error.name === 'AbortError') throw error;
                            console.error(`🌿 [MetrcCompliance] Failed to fetch batch for ${job.name}. Skipping this job type for this cycle.`, error);
                            hasMoreData = false; // Stop fetching for this failed job.
                        }
                    }
                };
                return jobGenerator.call(this);
            });

            // EVOLUTION: From sequential round-robin to concurrent pre-fetching.
            // This keeps the worker pool fed by yielding the next available batch as soon as it's fetched,
            // regardless of source, maximizing throughput when fetch times vary.
            const pendingFetches = new Map(
                jobIterators.map((iterator, index) => {
                    // Wrap the promise to include its index, so we know which iterator to advance.
                    const nextPromise = iterator.next().then(result => ({ result, index }));
                    return [index, { iterator, nextPromise }];
                })
            );

            while (pendingFetches.size > 0) {
                if (signal.aborted) return;

                // Race to get the next available batch from any job type
                const promises = Array.from(pendingFetches.values()).map(p => p.nextPromise);
                const { result, index: finishedIndex } = await Promise.race(promises);

                if (result.done) {
                    // This job type is exhausted, remove it from the race.
                    pendingFetches.delete(finishedIndex);
                } else {
                    const { job, data, page } = result.value;
                    console.log(`🌿 [MetrcCompliance] Queued ${data.length} pending ${job.name} (batch ${page + 1}) for sync.`);
                    yield result.value;

                    // Immediately start fetching the next batch for this same job type.
                    const { iterator } = pendingFetches.get(finishedIndex);
                    const nextPromise = iterator.next().then(res => ({ result: res, index: finishedIndex }));
                    pendingFetches.set(finishedIndex, { iterator, nextPromise });
                }
            }
        }

        const producer = batchProducer.call(this);

        // Consumer: A worker that takes a batch from the producer and posts it to Metrc with retries.
        const worker = async () => {
            for await (const { job, data, page } of producer) {
                if (signal.aborted) return;

                let lastError = null;
                for (let attempt = 1; attempt <= job.retries; attempt++) {
                    try {
                        signal.throwIfAborted();
                        // await this._postToMetrc(`/v1/${job.name.toLowerCase()}`, data, signal);
                        await this._rateLimitDelay(signal); // Simulate network I/O and rate limiting
                        console.log(`🌿 [MetrcCompliance] Successfully synced batch ${page + 1} for ${job.name}.`);
                        lastError = null;
                        break; // Success
                    } catch (error) {
                        if (error.name === 'AbortError') throw error;
                        lastError = error;
                        console.warn(`🌿 [MetrcCompliance] Syncing batch ${page + 1} for ${job.name} failed (attempt ${attempt}/${job.retries}):`, error.message);
                        if (attempt < job.retries) {
                            const backoffTime = 1000 * Math.pow(2, attempt);
                            await new Promise(resolve => setTimeout(resolve, backoffTime));
                        }
                    }
                }
                if (lastError) {
                    console.error(`🌿 [MetrcCompliance] Failed to sync batch ${page + 1} for ${job.name} after ${job.retries} attempts.`, lastError);
                }
            }
        };

        const workers = Array.from({ length: concurrencyLimit }, worker);

        try {
            await Promise.all(workers);
            if (!signal.aborted) {
                console.log('🌿 [MetrcCompliance] Synchronization cycle finished successfully.');
            }
        } catch (error) {
            if (error.name !== 'AbortError') {
                console.error('🌿 [MetrcCompliance] An unexpected error occurred during the sync cycle:', error);
            }
        } finally {
            if (signal.aborted) {
                console.log('🌿 [MetrcCompliance] Synchronization cycle aborted.');
            }
            // Only transition back to RUNNING if not stopped/aborted during the sync
            if (this.state === 'SYNCING') {
                this.state = 'RUNNING';
            }
        }
    }

    async _processJobWithRetries(job, signal) {
        let lastError = null;
        for (let attempt = 1; attempt <= job.retries; attempt++) {
            try {
                signal.throwIfAborted();
                console.log(`🌿 [MetrcCompliance] Starting job: ${job.name}, attempt ${attempt}/${job.retries}...`);
                await this._processBatches(job, signal);
                console.log(`🌿 [MetrcCompliance] Job ${job.name} completed successfully.`);
                return; // Success, exit retry loop
            } catch (error) {
                if (error.name === 'AbortError') {
                    throw error; // Propagate abort signal immediately
                }
                lastError = error;
                console.warn(`🌿 [MetrcCompliance] Job ${job.name} attempt ${attempt} failed:`, error.message);
                if (attempt < job.retries) {
                    const backoffTime = 1000 * Math.pow(2, attempt); // Exponential backoff
                    console.log(`🌿 [MetrcCompliance] Retrying ${job.name} in ${backoffTime / 1000}s...`);
                    await new Promise(resolve => setTimeout(resolve, backoffTime));
                }
            }
        }
        console.error(`🌿 [MetrcCompliance] Job ${job.name} failed after ${job.retries} attempts.`, lastError);
    }

    async _processBatches(job, signal) {
        let hasMore = true;
        let page = 0;
        while (hasMore) {
            signal.throwIfAborted();
            const data = await job.fetcher.call(this, job.batchSize, page, signal);

            if (data && data.length > 0) {
                console.log(`🌿 [MetrcCompliance] Found ${data.length} pending ${job.name} (batch ${page + 1}) to sync.`);
                // await this._postToMetrc(`/v1/${job.name.toLowerCase()}`, data, signal);
                await this._rateLimitDelay(signal); // Simulate respecting API rate limits
                console.log(`🌿 [MetrcCompliance] Successfully synced batch ${page + 1} for ${job.name}.`);
                page++;
                // If we received less than the batch size, assume it's the last page
                if (data.length < job.batchSize) {
                    hasMore = false;
                }
            } else {
                hasMore = false;
                if (page === 0) {
                    console.log(`🌿 [MetrcCompliance] No pending ${job.name} to sync.`);
                }
            }
        }
    }

    async _rateLimitDelay(signal, ms = 200) { // Helper for API rate limiting
        return new Promise((resolve, reject) => {
            const timeout = setTimeout(resolve, ms);
            signal.addEventListener('abort', () => {
                clearTimeout(timeout);
                reject(new DOMException('Aborted', 'AbortError'));
            });
        });
    }

    // --- MOCK DATA FETCHERS (EVOLVED FOR BATCHING) ---

    async _fetchPendingSales(batchSize, page, signal) {
        if (signal?.aborted) throw new DOMException('Aborted', 'AbortError');
        // Simulate an empty dataset
        return [];
    }

    async _fetchPendingPackages(batchSize, page, signal) {
        if (signal?.aborted) throw new DOMException('Aborted', 'AbortError');
        // Simulate a dataset with multiple pages
        if (page === 0) {
            return Array.from({ length: batchSize }, (_, i) => ({ Tag: `ABC...${1000 + i}`, Quantity: 1.0, UnitOfMeasureName: "Grams" }));
        }
        if (page === 1) {
            return Array.from({ length: 10 }, (_, i) => ({ Tag: `ABC...${2000 + i}`, Quantity: 2.0, UnitOfMeasureName: "Grams" }));
        }
        return []; // No more pages
    }

    async _fetchPendingTransfers(batchSize, page, signal) {
        if (signal?.aborted) throw new DOMException('Aborted', 'AbortError');
        // Simulate a transient error on the first attempt for demonstration
        if (page === 0 && !this.transfersFetched) {
            this.transfersFetched = true; // Set flag to succeed on retry
            throw new Error("Database connection timed out");
        }
        // On retry or subsequent pages, return no data
        return [];
    }
}

module.exports = new MetrcComplianceModule();
