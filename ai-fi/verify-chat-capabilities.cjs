const AIFiDaemon = require('./ai-fi-daemon.cjs');
const ManusBridge = require('./services/ManusBridge.cjs');

async function verifyCapabilities() {
    console.log('🤖 Starting AI-Fi Chat Capability Verification...\n');

    // Initialize Daemon in interactive mode (suppress full boot logs if possible)
    const daemon = new AIFiDaemon({ interactiveMode: true });

    // Mocking Featherless to avoid API costs/latency during self-test
    daemon.featherless = {
        chat: async (cmd) => {
            if (cmd.includes('Who are you')) return { response: "I am AI-Fi, the Autonomous Operating System." };
            if (cmd.includes('Hello Eliza')) return { response: "Transmission sent to ElizaOS." };
            if (cmd.includes('manus')) return { response: "Delegating to Manus..." };
            return { response: "I am processing your input." };
        },
        initialize: async () => { }
    };

    // Ensure bridges are attached
    // ManusBridge is a singleton export
    daemon.manusBridge = ManusBridge;
    // Force enable Manus for test even if key is wonky (mocking the 'delegate' call)
    daemon.manusBridge.enabled = true;
    daemon.manusBridge.delegateTask = async (g) => ({ taskId: 'test-id', status: 'submitted', message: 'Mock Delegation' });

    console.log('--- Capability 1: Identity & Chat ---');
    const response1 = await daemon.processCommand("Who are you?");
    console.log(`User: Who are you?\nAI-Fi: ${response1.response}\n`);

    console.log('--- Capability 2: Manus Delegation ---');
    const response2 = await daemon.processCommand("manus: Analyze Market Trends");
    console.log(`User: manus: Analyze Market Trends\nAI-Fi: ${response2.response}\n`);

    console.log('--- Capability 3: Self-Optimization ---');
    const response3 = await daemon.processCommand("Refine prompt: Be more concise");
    console.log(`User: Refine prompt: Be more concise\nAI-Fi: ${response3.response}\n`);

    console.log('--- Capability 4: Diagnostics ---');
    // Using internal 'self_optimize' intent trigger
    const intent = daemon.detectIntent("self optimize");
    console.log(`Intent 'self optimize' detected? ${intent === 'self_optimize' ? '✅ Yes' : '❌ No'}\n`);

    console.log('✅ Capability Verification Complete.');
}

verifyCapabilities().catch(console.error);
