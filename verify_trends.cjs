const bridge = require('./ai-fi/services/ElizaOSBridge.cjs');

(async () => {
    try {
        console.log('Initializing Bridge...');
        await bridge.initialize();
        console.log('Bridge Initialized.');
        
        console.log('Fetching Trends for Bitcoin...');
        const result = await bridge.getGoogleTrends('Bitcoin');
        
        console.log('--- Result ---');
        console.log(JSON.stringify(result, null, 2).substring(0, 500) + '...');
        
        if (result.success) {
            console.log('✅ Google Trends Fetch SUCCESS');
        } else {
            console.log('❌ Google Trends Fetch FAILED: ' + result.error);
        }
    } catch (e) {
        console.error('❌ Script Error:', e);
    }
})();
