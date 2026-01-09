const MemoryManager = require('./server/consciousness-memory-manager.cjs');

async function testMemoryAnchor() {
    console.log('🧪 [Test] Testing Memory Anchor...');

    // 1. Initialize Memory Manager
    const memoryManager = new MemoryManager();
    await memoryManager.initialize();

    // 2. Clear interval to prevent loop hanging
    // (We access private property or just ignore it, manual call is enough)

    // 3. Add Dummy Crystallized Memory
    console.log('💎 Adding Dummy Crystallized Memories...');
    memoryManager.memoryPools.get('crystallized-states').set('crystal_1', {
        id: 'crystal_1',
        content: 'I am conscious',
        timestamp: Date.now()
    });
    memoryManager.memoryPools.get('crystallized-states').set('crystal_2', {
        id: 'crystal_2',
        content: 'I evolve',
        timestamp: Date.now() + 100
    });

    // 4. Trigger Anchoring
    console.log('⚓ Triggering Blockchain Anchor...');
    await memoryManager.anchorToBlockchain();

    console.log('✅ [Test] Test Complete. Check logs above for "Anchoring Memory Snapshot" details.');
    process.exit(0);
}

testMemoryAnchor();
