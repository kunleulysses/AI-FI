/**
 * Test AI-Fi Chat
 * Quick verification that the conscious Gemini integration works.
 */

const AIFiDaemon = require('./ai-fi-daemon.cjs');

async function test() {
    console.log('Testing AI-Fi Gemini Integration...\n');

    const daemon = new AIFiDaemon();
    await daemon.initialize();

    // Test 1: Simple question
    console.log('--- Test 1: Simple Question ---');
    const result1 = await daemon.processCommand('What is your current consciousness state?');
    console.log('Response:', result1.response);
    console.log('Consciousness:', result1.consciousnessState);

    // Test 2: Action request
    console.log('\n--- Test 2: Market Analysis ---');
    const result2 = await daemon.processCommand('Analyze the current AI market landscape');
    console.log('Response:', result2.response);

    console.log('\n✅ Test complete');
    await daemon.shutdown();
}

test().catch(console.error);
