#!/usr/bin/env node
/**
 * Test script for autonomous site optimization system
 */

const siteOptimizer = require('./tools/site-optimizer.cjs');
const patchExecutor = require('./tools/patch-executor.cjs');

async function runTests() {
    console.log('🧪 Testing Autonomous Site Optimization System\n');

    // Test 1: Dry run diagnostic
    console.log('Test 1: Running diagnostic (dry run)...');
    try {
        const result1 = await siteOptimizer.runFullDiagnostic({
            url: 'https://aifi.systems',
            autoFix: false,
            tenantId: 'test'
        });

        console.log('✅ Test 1 passed');
        console.log(`   Task ID: ${result1.taskId}`);
        console.log(`   Issues found: ${result1.issuesFound}`);
        console.log(`   Status: ${result1.status}\n`);
    } catch (error) {
        console.error('❌ Test 1 failed:', error.message);
    }

    // Test 2: Get task status
    console.log('Test 2: Checking task history...');
    try {
        const tasks = siteOptimizer.getAllTasks();
        console.log('✅ Test 2 passed');
        console.log(`   Recent tasks: ${tasks.recent.length}\n`);
    } catch (error) {
        console.error('❌ Test 2 failed:', error.message);
    }

    // Test 3: Test patch validation
    console.log('Test 3: Testing patch path validation...');
    try {
        const allowed = patchExecutor.isPathAllowed('client/ai-fi/src/App.jsx');
        const denied = patchExecutor.isPathAllowed('server/index.cjs');

        if (allowed && !denied) {
            console.log('✅ Test 3 passed');
            console.log('   Path validation working correctly\n');
        } else {
            console.error('❌ Test 3 failed: Path validation incorrect');
        }
    } catch (error) {
        console.error('❌ Test 3 failed:', error.message);
    }

    // Test 4: Get draft patches
    console.log('Test 4: Listing draft patches...');
    try {
        const drafts = await patchExecutor.getDraftPatches();
        console.log('✅ Test 4 passed');
        console.log(`   Draft patches: ${drafts.length}\n`);
    } catch (error) {
        console.error('❌ Test 4 failed:', error.message);
    }

    // Test 5: Environment check
    console.log('Test 5: Checking environment configuration...');
    console.log(`   AIFI_AUTO_APPLY: ${process.env.AIFI_AUTO_APPLY || 'not set'}`);
    console.log(`   AIFI_MONITOR_ENABLED: ${process.env.AIFI_MONITOR_ENABLED || 'not set'}`);
    console.log(`   AIFI_AUTO_FIX: ${process.env.AIFI_AUTO_FIX || 'not set'}`);
    console.log(`   AIFI_SITE_URL: ${process.env.AIFI_SITE_URL || 'not set'}\n`);

    console.log('🎉 All tests completed!');
}

runTests().catch(console.error);
