
const { Worker } = require('worker_threads');
const path = require('path');

const workerPath = path.resolve(__dirname, 'server/consciousness/core/workers/MemoryShardWorker.cjs');
console.log('Testing worker spawn at:', workerPath);

const worker = new Worker(workerPath, {
    workerData: {
        shardId: 99,
        storageConfig: { type: 'InMemorySpiralAdapter' },
        cachingConfig: { l1Enabled: false },
        securityConfig: { encryptionEnabled: false, auditingEnabled: false }
    }
});

worker.on('message', (msg) => console.log('Worker Message:', msg));
worker.on('error', (err) => console.error('Worker Error:', err));
worker.on('exit', (code) => console.log('Worker Exit:', code));

// Give it a moment to initialize or fail
setTimeout(() => {
    console.log('Terminating test worker');
    worker.terminate();
}, 2000);
