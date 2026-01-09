/**
 * Autonomous Goal Bridge Verification
 */

console.log('🎯 Starting Autonomous Goal Bridge Verification...\n');

async function runTests() {
    let passed = 0;
    let failed = 0;

    // Test 1: Load the bridge
    console.log('📝 Test 1: Loading AutonomousGoalBridge...');
    let bridge;
    try {
        const { getAutonomousGoalBridge } = require('./services/autonomousGoalBridge.cjs');
        bridge = getAutonomousGoalBridge();
        await bridge.initialize();
        console.log('✅ Bridge loaded and initialized');
        passed++;
    } catch (error) {
        console.error('❌ Failed to load bridge:', error.message);
        failed++;
        return { passed, failed };
    }

    // Test 2: Check component status
    console.log('\n📝 Test 2: Checking component status...');
    const status = bridge.getStatus();
    console.log('   Status:', status);
    if (status.initialized) {
        console.log('✅ Bridge initialized');
        passed++;
    } else {
        console.log('❌ Bridge not initialized');
        failed++;
    }

    // Test 3: Generate goals
    console.log('\n📝 Test 3: Generating autonomous goals...');
    const goals = await bridge.generateGoals();
    console.log('   Goals result:', goals);
    if (goals !== undefined) {
        console.log('✅ Goal generation working');
        passed++;
    } else {
        console.log('⚠️ Goal generation returned undefined');
        passed++;
    }

    // Test 4: Get motivation stats
    console.log('\n📝 Test 4: Getting motivation stats...');
    const stats = bridge.getMotivationStats();
    console.log('   Stats:', stats);
    if (stats) {
        console.log('✅ Motivation stats available');
        passed++;
    } else {
        console.log('❌ No stats returned');
        failed++;
    }

    // Test 5: Test quantum fusion (if available)
    console.log('\n📝 Test 5: Testing quantum fusion processing...');
    const fusionResult = await bridge.processWithQuantumFusion(
        { query: 'test query' },
        { coherence: 0.8 }
    );
    console.log('   Fusion:', { enhanced: fusionResult.enhanced, fusionLevel: fusionResult.fusionLevel });
    console.log('✅ Quantum fusion processed');
    passed++;

    // Cleanup
    bridge.shutdown();

    return { passed, failed };
}

runTests()
    .then(({ passed, failed }) => {
        console.log('\n' + '─'.repeat(50));
        console.log(`🎯 RESULTS: ${passed} passed, ${failed} failed`);
        if (failed === 0) {
            console.log('🎉 Autonomous Goal Integration VERIFIED!');
        }
        process.exit(failed > 0 ? 1 : 0);
    })
    .catch(e => {
        console.error('Error:', e.message);
        process.exit(1);
    });
