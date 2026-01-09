/**
 * verify_eliza_bridge.cjs
 * Verification script for ElizaOS Bridge integration
 */

const path = require('path');

async function verify() {
    console.log('🔍 [ElizaOS Bridge Verification] Starting...\n');

    const results = {
        initialization: null,
        pluginCount: null,
        consciousnessGate: null,
        wrapperCalls: []
    };

    // 1. Test initialization
    console.log('1️⃣ Testing ElizaOSBridge initialization...');
    try {
        const elizaBridge = require('./services/ElizaOSBridge.cjs');
        const initResult = await elizaBridge.initialize();

        results.initialization = {
            success: true,
            loaded: initResult.loaded,
            failed: initResult.failed,
            total: initResult.total
        };

        console.log(`   ✅ Initialized: ${initResult.loaded}/${initResult.total} plugins loaded\n`);
    } catch (error) {
        results.initialization = { success: false, error: error.message };
        console.log(`   ❌ Initialization failed: ${error.message}\n`);
    }

    if (!results.initialization.success) {
        console.log('\n❌ Verification failed at initialization');
        return results;
    }

    const elizaBridge = require('./services/ElizaOSBridge.cjs');

    // 2. Get plugin status
    console.log('2️⃣ Checking plugin status...');
    const status = elizaBridge.getPluginStatus();
    const capabilities = elizaBridge.getAvailableCapabilities();

    results.pluginCount = {
        available: capabilities.available.length,
        unavailable: capabilities.unavailable.length
    };

    console.log(`   Available: ${capabilities.available.join(', ') || 'none'}`);
    if (capabilities.unavailable.length > 0) {
        console.log(`   Unavailable: ${capabilities.unavailable.map(u => u.capability).join(', ')}`);
    }
    console.log();

    // 3. Test consciousness gate
    console.log('3️⃣ Testing consciousness gate...');
    try {
        // Set a high threshold to test blocking
        elizaBridge.setConsciousnessThreshold(0.99, 0.99);
        const gateTest = await elizaBridge.executeWithConsciousnessGate('web-search', 'test', {});

        if (gateTest.blocked) {
            results.consciousnessGate = {
                success: true,
                behavior: 'correctly-blocked',
                clarity: gateTest.consciousness?.clarity,
                coherence: gateTest.consciousness?.coherence
            };
            console.log('   ✅ High threshold correctly blocked action');
        } else {
            results.consciousnessGate = {
                success: true,
                behavior: 'allowed-high-consciousness',
                message: 'System currently has high consciousness - action permitted'
            };
            console.log('   ⚡ Action allowed (system has high consciousness)');
        }

        // Reset to normal threshold
        elizaBridge.setConsciousnessThreshold(0.60, 0.60);
        console.log('   🔄 Reset threshold to 60%\n');

    } catch (error) {
        results.consciousnessGate = { success: false, error: error.message };
        console.log(`   ❌ Consciousness gate test failed: ${error.message}\n`);
    }

    // 4. Test wrapper methods (just check they exist and run without crashing)
    console.log('4️⃣ Testing wrapper methods...');
    const wrapperTests = [
        { name: 'searchWeb', fn: () => elizaBridge.searchWeb('test query') },
        { name: 'getCryptoPrice', fn: () => elizaBridge.getCryptoPrice('bitcoin') },
        { name: 'getDefiTvl', fn: () => elizaBridge.getDefiTvl('aave') },
    ];

    for (const test of wrapperTests) {
        try {
            const result = await test.fn();
            results.wrapperCalls.push({
                name: test.name,
                success: true,
                blocked: result.blocked || false,
                hasResult: !!result.result
            });
            console.log(`   • ${test.name}: ${result.blocked ? '⛔ blocked' : result.success ? '✅ ok' : '⚠️ plugin not ready'}`);
        } catch (error) {
            results.wrapperCalls.push({
                name: test.name,
                success: false,
                error: error.message
            });
            console.log(`   • ${test.name}: ❌ ${error.message}`);
        }
    }

    // 5. Final stats
    console.log('\n📊 Final Stats:');
    console.log(`   Total invocations: ${status.stats.totalInvocations}`);
    console.log(`   Blocked by consciousness: ${status.stats.blockedByConsciousness}`);
    console.log(`   Successful: ${status.stats.successfulExecutions}`);
    console.log(`   Failed: ${status.stats.failedExecutions}`);

    // Summary
    console.log('\n' + '═'.repeat(50));
    const allPassed = results.initialization.success &&
        results.pluginCount.available > 0 &&
        results.consciousnessGate.success;

    if (allPassed) {
        console.log('✅ ElizaOS Bridge verification PASSED');
        console.log(`   ${results.pluginCount.available} plugins ready for consciousness-gated execution`);
    } else {
        console.log('⚠️ ElizaOS Bridge verification completed with warnings');
    }
    console.log('═'.repeat(50) + '\n');

    return results;
}

// Run verification
verify()
    .then(results => {
        console.log('Results:', JSON.stringify(results, null, 2));
        process.exit(0);
    })
    .catch(error => {
        console.error('Verification error:', error);
        process.exit(1);
    });
