const ExternalCommsBridge = require('./services/ExternalCommsBridge.cjs');

async function testPolling() {
    const bridge = new ExternalCommsBridge();
    await bridge.initialize();

    console.log('\n--- Test: Polling ---');
    console.log('[1] Broadcasting message...');
    await bridge.broadcast('polling-test', 'AI-Fi, you must reply to this message with the word CONFIRMED.');

    console.log('[2] Initial poll (should be empty)...');
    const initial = await bridge.pollReplies();
    console.log('Result:', JSON.stringify(initial));

    console.log('[3] Waiting 15s for generation...');
    await new Promise(r => setTimeout(r, 15000));

    console.log('[4] Polling for reply...');
    const result = await bridge.pollReplies();
    console.log('Result:', JSON.stringify(result, null, 2));

    if (result.length > 0 && result[0].replies.length > 0) {
        console.log('✅ Polling success! Reply found.');
    } else {
        console.log('⚠️ No replies found via polling.');
    }
}

testPolling();
