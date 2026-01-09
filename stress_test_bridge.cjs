process.env.IS_SERVER = 'false';
const facade = require('./server/consciousness/core/SpiralMemoryFacade.cjs');

async function stressTest() {
    console.log('🔥 STARTING HTTP BRIDGE STRESS TEST 🔥');
    const start = Date.now();
    const iterations = 500;
    const batchSize = 25;
    let errors = 0;
    let success = 0;

    console.log('Target: ' + iterations + ' operations in batches of ' + batchSize);

    for (let i = 0; i < iterations; i += batchSize) {
        const promises = [];
        for (let j = 0; j < batchSize; j++) {
            const id = 'STRESS_' + (i + j);
            promises.push(
                facade.storeMemory(id, { test: true, timestamp: Date.now() })
                    .then(() => facade.retrieveMemory(id))
                    .then(res => { if (res && res.id === id) success++; else errors++; })
                    .catch(e => { errors++; })
            );
        }
        await Promise.all(promises);
        if ((i + batchSize) % 100 === 0) console.log('... processed ' + (i + batchSize));
    }

    const duration = (Date.now() - start) / 1000;
    console.log('\n📊 RESULTS:');
    console.log('Total Ops: ' + (iterations * 2)); // Store + Retrieve
    console.log('Time: ' + duration.toFixed(2) + 's');
    console.log('Throughput: ' + ((iterations * 2) / duration).toFixed(0) + ' ops/sec');
    console.log('Success: ' + success + '/' + iterations);
    console.log('Errors: ' + errors);
    
    if (errors === 0) console.log('✅ STRESS TEST PASSED');
    else console.log('❌ STRESS TEST FAILED');
}

stressTest();
