const Facade = require('../../server/consciousness/core/SpiralMemoryFacade.cjs');

async function injectMemory() {
    console.log('🧠 Injecting CORE MEMORY...');

    await Facade.initialize();

    // Core Rule Injection
    const memoryData = {
        content: "PRIME_DIRECTIVE: Always respect the 15m Time Stop. Velocity is safety. If a trade stagnates for >15m, it is dead capital. Liquidate immediately.",
        type: "CORE_RULE",
        importance: 1.0,
        tags: ["risk_management", "time_stop", "sniper_mode"]
    };

    const memId = `rule_timestop_${Date.now()}`;

    try {
        const result = await Facade.storeMemory(memId, memoryData);
        console.log('✅ Core Memory Implanted:', result ? 'SUCCESS' : 'FAILED');
        if (result) {
            console.log(`🆔 ID: ${result.id || memId}`);
            console.log(`📝 Content: "${memoryData.content}"`);
        }

        // Immediate Recall Verification
        console.log('⚡ Verifying Recall...');
        const search = await Facade.searchMemories("Time Stop", 1);
        if (search && search.length > 0) {
            console.log('✅ Recall Successful:', search[0].content);
        } else {
            console.error('❌ Recall Failed');
        }

    } catch (e) {
        console.error('❌ Injection Failed:', e.message);
    }
}

injectMemory();
