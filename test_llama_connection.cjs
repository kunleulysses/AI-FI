const ElizaOSBridge = require('./ai-fi/services/ElizaOSBridge.cjs');

(async () => {
    console.log('🧪 Testing Local LLM Bridge...');
    try {
        const start = Date.now();
        const result = await ElizaOSBridge.generateLocal('Say "Hello World" briefly.', 'llama3.1');
        const duration = (Date.now() - start) / 1000;

        if (result.success) {
            console.log(`✅ Llama Responded in ${duration}s:`);
            console.log(result.response);
        } else {
            console.error('❌ Llama Connection Failed:', result.error);
        }
    } catch (e) {
        console.error('💥 Bridge Crash:', e.message);
    }
})();
