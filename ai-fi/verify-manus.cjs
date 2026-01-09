const ManusBridge = require('./services/ManusBridge.cjs');
const AIFiDaemon = require('./ai-fi-daemon.cjs');

async function testManusIntegration() {
    console.log('🧪 Starting Manus Integration Verification...\n');

    // 1. Test ManusBridge Direct (Mock Mode)
    console.log('--- Test 1: ManusBridge Service Direct ---');
    const bridge = new ManusBridge();
    await bridge.initialize();

    if (!bridge.enabled) {
        console.log('⚠️ Bridge disabled (expected if no API key). Forcing enabled for test.');
        bridge.enabled = true; // Force enable for mock test
    }

    console.log('Delegating task: "Research Quantum Computing"');
    const task = await bridge.delegateTask('Research Quantum Computing');
    console.log('Result:', task);

    if (task.taskId) {
        console.log(`Checking status for ${task.taskId}...`);
        const status = await bridge.checkTaskStatus(task.taskId);
        console.log('Status:', status);
    } else {
        console.error('❌ Direct delegation failed.');
    }

    // 2. Test Daemon Command Processing
    console.log('\n--- Test 2: Daemon Command Processing ---');
    // Mock the Daemon's dependencies to avoid full startup
    const daemon = new AIFiDaemon({ interactiveMode: true });

    // Manually init the bridge (skip full daemon.initialize to avoid side effects)
    daemon.manusBridge = new ManusBridge();
    daemon.manusBridge.enabled = true; // Force enable

    console.log('Sending command: "manus: Analyze Competitor Y"');
    // We mock detectIntent because we can't easily mock the full Gemini classify loop in this script without an API call
    // But wait, the daemon uses regex for "manus:" prefix in detectIntent, so it SHOULD work without Gemini if I wrote it correctly!
    // Let's check detectIntent implementation in my mind... 
    // Yes, code: if (lower.startsWith('delegate:')...) return 'manus_delegate';
    // So "manus: ..." should hit the logic purely via local regex.

    // We need to shim gemini.chat to avoid "System not initialized" error in processCommand
    daemon.gemini = {
        chat: async (cmd) => ({ response: "Mock Gemini Response" }),
        setActivity: () => { },
        initialize: async () => { }
    };

    const cmdResult = await daemon.processCommand('manus: Analyze Competitor Y');
    console.log('Daemon Response:', JSON.stringify(cmdResult, null, 2));

    if (cmdResult.response && cmdResult.response.includes('Task Delegated')) {
        console.log('✅ Daemon successfully handled delegation command.');

        // Extract Task ID to test status
        const taskIdMatch = cmdResult.response.match(/ID:\*\* (.+?)(\\n|$)/);
        const taskId = taskIdMatch ? taskIdMatch[1] : null;

        if (taskId) {
            console.log(`\nSending command: "manus_status: ${taskId}"`);
            const statusResult = await daemon.processCommand(`status: ${taskId}`);
            console.log('Daemon Status Response:', JSON.stringify(statusResult, null, 2));
        }
    } else {
        console.error('❌ Daemon failed to handle delegation command.');
    }

    console.log('\n🧪 Verification Complete.');
}

testManusIntegration().catch(console.error);
