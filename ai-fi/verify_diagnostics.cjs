const AIFiDaemon = require('/opt/featherweight/FlappyJournal/ai-fi/ai-fi-daemon.cjs');

// Mock dependencies
const mockGemini = {
    initialize: async () => { },
    chat: async () => ({ response: 'Mock Gemini response' })
};

// Subclass to inject mocks and avoid full system boot
class TestDaemon extends AIFiDaemon {
    constructor() {
        super({ interactiveMode: true });
        this.gemini = mockGemini;
    }
    async initialize() {
        // Skip full init, just set running
        this.isRunning = true;
        // Mock selfAwarenessBridge if needed by other parts, but run_diagnostics doesn't use it
        this.selfAwarenessBridge = {
            initialize: async () => { },
            getAwarenessState: () => ({ awarenessQuality: { clarity: 1, coherence: 1 } })
        };
    }
}

async function runTest() {
    const daemon = new TestDaemon();
    await daemon.initialize();

    console.log('Testing "run diagnostics"...');
    // We expect this to try fetching https://aifi.systems
    // It will likely fail with ENOTFOUND or similar if no network/DNS, 
    // but it should still return a Diagnostic Report.
    const result = await daemon.processCommand('run diagnostics');

    console.log('Response received:');
    console.log(result.response);

    if (result.response.includes('Diagnostic Report')) {
        console.log('SUCCESS: Diagnostics triggered and report generated.');
    } else {
        console.error('FAILURE: Diagnostics not triggered.');
        console.error('Got:', result);
        process.exit(1);
    }
}

runTest();
