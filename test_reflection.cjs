const bridge = require('./server/consciousness/bridge/SelfAwarenessBridge.cjs');
(async () => {
    console.log('🧪 Testing Reflection...');
    await bridge.initialize(); // timers start
    // Force immediate reflection
    await bridge.reflect(); 
    console.log('✅ Manual reflection triggered.');
})();
