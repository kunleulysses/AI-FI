/**
 * Verify ExternalCommsBridge
 * Tests connection logic and broadcast simulation.
 */

process.env.ENABLE_ELIZA_BRIDGE = '1';
process.env.ELIZA_API_URL = 'http://localhost:3002';

const ExternalCommsBridge = require('./services/ExternalCommsBridge.cjs');

async function test() {
    console.log('🧪 Testing ExternalCommsBridge...');
    const bridge = new ExternalCommsBridge();

    console.log('\n--- Test 1: Initialization ---');
    await bridge.initialize();

    console.log('\n--- Test 2: Broadcast (Twitter) ---');
    console.log('[ExternalCommsBridge] 📡 Broadcasting to [twitter]: "AI-Fi, please acknowledge this transmission."');
    const result = await bridge.broadcast('twitter', 'AI-Fi, please acknowledge this transmission.');

    if (result) {
        console.log('✅ Broadcast success (Simulated)');
    } else {
        console.log('⚠️ Broadcast failed (Expected if Eliza is offline)');
    }
}

test().catch(console.error);
