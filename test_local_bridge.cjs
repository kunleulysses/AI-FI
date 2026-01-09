const bridge = require('./ai-fi/services/ElizaOSBridge.cjs');
(async () => {
    try {
        console.log('Testing Local LLM Bridge...');
        const result = await bridge.generateLocal('Say hello to AI-Fi', 'llama3.1');
        console.log('Result:', JSON.stringify(result, null, 2));
    } catch(e) { console.error('Error:', e); }
})();
