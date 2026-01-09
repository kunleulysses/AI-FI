const Facade = require('./server/consciousness/core/SpiralMemoryFacade.cjs');

async function testClient() {
    console.log('🧪 Testing Spiral Memory Client...');

    // 1. Initialize (Should show "CLIENT mode" log)
    await Facade.initialize();

    // 2. Try to store a memory (Should hit API)
    const memId = `test_client_${Date.now()}`;
    console.log(`📝 Storing memory: ${memId}`);
    try {
        const result = await Facade.storeMemory(memId, {
            content: "This is a test of the Spiral Memory Client Bridge.",
            type: "test",
            importance: 0.1
        });
        console.log('✅ Store Result:', result ? 'Success' : 'Failed');
        if (result) {
            const realId = result.id || result.memoryId;
            console.log(`🆔 Server assigned ID: ${realId}`);

            // 3. Try to retrieve using REAL ID
            console.log(`🔎 Retrieving memory by ID: ${realId}`);
            const retrieved = await Facade.retrieveMemory(realId);
            console.log('✅ Retrieve Result:', retrieved ? 'Found' : 'Not Found');

            // 4. Try to Search
            console.log(`🧐 Searching for content: "Spiral Memory Client"`);
            const searchRes = await Facade.searchMemories("Spiral Memory Client", 1);
            console.log('✅ Search Result:', searchRes && searchRes.length > 0 ? 'Found' : 'Not Found');
            if (searchRes && searchRes.length > 0) console.log('Match:', searchRes[0].content);
        }
    } catch (e) {
        console.error('❌ Store Failed:', e.message);
    }
}

testClient();
