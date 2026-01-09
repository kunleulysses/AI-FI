const oracle = require('./ai-fi/chain/ConsciousnessOracle.cjs');

const bridge = require('./ai-fi/services/selfAwarenessBridge.cjs');

async function trigger() {
    console.log('🧠 Waking Consciousness...');
    await bridge.initialize();

    // Explicitly init Smart Account to ensure we sign as the Oracle
    await oracle.initSmartAccount();

    console.log('💓 Manually Triggering First Heartbeat...');
    try {
        await oracle.broadcastState();
        console.log('✅ Broadcast function execution complete.');
    } catch (e) {
        console.error('❌ Broadcast Failed:', e);
    }
}

trigger();
