const ManusBridge = require('./services/ManusBridge.cjs');
const ElizaOSBridge = require('./services/ElizaOSBridge.cjs');

async function stressTest() {
    console.log('⚡ Starting AI-Fi Capability Stress Test...\n');

    // 1. MANUS STRESS TEST
    console.log('--- 🤖 Phase 1: Manus Autonomous Agent ---');
    const manus = new ManusBridge();
    await manus.initialize();

    if (manus.enabled) {
        console.log('📡 Delegating Deep Research Task: "The Future of AI Agents"');
        const task = await manus.delegateTask('Research the current state and future predictions for AI Agents in 2025.');

        console.log('DEBUG: Full Manus Response:', JSON.stringify(task, null, 2));

        if (task.taskId) {
            console.log(`✅ Manus Task Created! ID: ${task.taskId}`);
            console.log(`🔗 URL: ${task.details?.task_url || 'N/A'}`);
        } else {
            console.error('❌ Manus Task Creation Failed:', task.error);
        }
    } else {
        console.log('⚠️ Manus Bridge Disabled (No API Key). Skipping.');
    }

    console.log('\n------------------------------------------\n');

    // 2. ELIZAOS STRESS TEST
    console.log('--- 🔌 Phase 2: ElizaOS Plugin Bridge ---');

    // Initialize Bridge
    const initStats = await ElizaOSBridge.initialize();
    console.log(`Initialization Result: Loaded ${initStats.loaded} / ${initStats.total} plugins.`);

    // Check Capabilities
    const caps = ElizaOSBridge.getAvailableCapabilities();
    console.log(`Available Capabilities: ${caps.available.join(', ')}`);

    if (caps.unavailable.length > 0) {
        console.log('Unavailable Plugins (Expected if deps missing):');
        caps.unavailable.forEach(p => console.log(` - ${p.capability}: ${p.error}`));
    }

    // Interactive Test (if Web Search is available)
    if (caps.available.includes('web-search')) {
        console.log('\n🧪 Testing Capability: Web Search');
        const searchResult = await ElizaOSBridge.searchWeb('Latest news on SpaceX Starship');
        console.log('Result:', JSON.stringify(searchResult, null, 2));
    } else {
        console.log('\n⚠️ Web Search capability not loaded. Skipping interactive test.');
    }

    console.log('\n⚡ Stress Test Complete.');
}

stressTest().catch(console.error);
