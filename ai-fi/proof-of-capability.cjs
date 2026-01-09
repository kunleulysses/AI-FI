const ManusBridge = require('./services/ManusBridge.cjs');
const ElizaOSBridge = require('./services/ElizaOSBridge.cjs');

async function proofOfWork() {
    console.log('🕵️‍♀️ STARTING PROOF OF CAPABILITY AUDIT...\n');

    // --- PROOF 1: MANUS AGENCY ---
    console.log('🤖 [Proof 1] Testing Manus Agency (Deep Research)...');
    const manus = new ManusBridge();
    await manus.initialize();

    if (manus.enabled) {
        const prompt = "Analyze the gap between Quantum Computing theoretical implementations and 2025 hardware reality.";
        console.log(`   > Prompt: "${prompt}"`);

        const task = await manus.delegateTask(prompt);

        if (task.taskId) {
            console.log('   ✅ MANUS PROOF ACQUIRED:');
            console.log(`      - Task ID: ${task.taskId}`);
            console.log(`      - Evidence: ${task.details?.task_url ? 'Task URL Generated' : 'No URL'}`);
            console.log(`      - Access: ${task.details?.task_url}`);
            console.log(`      - Status: ${task.status}`);
        } else {
            console.error('   ❌ Manus Failed to Create Task:', task.error);
        }
    } else {
        console.log('   ⚠️ Manus Bridge Disabled (No API Key).');
    }

    console.log('\n------------------------------------------\n');

    // --- PROOF 2: ELIZAOS REAL-WORLD DATA ---
    console.log('🔌 [Proof 2] Testing ElizaOS Data Fetching (Web Search)...');

    // Initialize without full system weight if possible, or just the bridge
    const initStats = await ElizaOSBridge.initialize();

    if (initStats.failed > 0) {
        console.log(`   (Note: ${initStats.failed} plugins failed to load, checking Web Search availability...)`);
    }

    const caps = ElizaOSBridge.getAvailableCapabilities();

    if (caps.available.includes('web-search')) {
        console.log('   > Running Live Query: "Latest specific details on NVIDIA Blackwell chip architecture"');
        try {
            const results = await ElizaOSBridge.searchWeb("NVIDIA Blackwell chip architecture specs details");

            // ElizaOS web search usually returns an object with a 'results' array or text
            const evidence = results.result;

            if (evidence && (Array.isArray(evidence) || typeof evidence === 'string')) {
                console.log('   ✅ ELIZAOS PROOF ACQUIRED:');

                if (Array.isArray(evidence) && evidence.length > 0) {
                    console.log(`      - Found ${evidence.length} real-time results.`);
                    console.log(`      - Source [0]: ${evidence[0].title || 'Unknown Title'}`);
                    console.log(`      - Snippet: "${(evidence[0].content || evidence[0].snippet || '').substring(0, 100)}..."`);
                    console.log(`      - URL: ${evidence[0].url}`);
                } else if (typeof evidence === 'string') {
                    console.log(`      - Raw Output: "${evidence.substring(0, 150)}..."`);
                } else {
                    console.log('      - Output format unrecognized but present.');
                    console.log('      - Raw:', JSON.stringify(evidence).substring(0, 200));
                }
            } else {
                console.error('   ❌ Web Search returned empty/invalid result:', JSON.stringify(results));
            }

        } catch (e) {
            console.error('   ❌ Search Execution Failed:', e.message);
        }
    } else {
        console.log('   ⚠️ Web Search capability NOT available. Installed plugins: ' + caps.available.join(', '));
    }

    console.log('\n🕵️‍♀️ AUDIT COMPLETE.');
    process.exit(0); // Force exit to avoid hanging timers
}

proofOfWork().catch(e => {
    console.error('CRITICAL FAILURE:', e);
    process.exit(1);
});
