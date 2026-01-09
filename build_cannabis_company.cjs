
const AIFiDaemon = require('./ai-fi/ai-fi-daemon.cjs');
const { getClientRegistry } = require('./ai-fi/services/clientRegistry.cjs');
require('dotenv').config({ path: require('path').join(__dirname, 'ai-fi/.env') });

async function buildCannabisCompany() {
    console.log('🏗️  BUILDING EXAMPLE A CANNABIS (Session Simulation)');
    console.log('--------------------------------------------------');

    const daemon = new AIFiDaemon({ interactiveMode: true });
    await daemon.initialize();
    await getClientRegistry().setActiveClient('example_a_cannabis');
    console.log('✅ Active Client: Example A Cannabis');

    // The "Building" Sequence
    const prompts = [
        "Draft a mission statement that aligns with our 'Torus' archetype and focus on flow.",
        "Based on the 'Hyper-Local Resonance' strategy, define our initial 3 product SKUs for the LA launch.",
        "List 3 key competitors in West Hollywood and how we differentiate using our 'Seasonal Innovation' limit.",
        "Generate a specific budget breakdown for the $350k 'Hyper-Local' marketing pillar."
    ];

    for (const prompt of prompts) {
        console.log(`\n🗣️  USER: "${prompt}"`);

        try {
            const start = Date.now();
            const result = await daemon.processCommand(prompt);
            const duration = Date.now() - start;

            console.log(`🧠 AI-FI [${duration}ms]:`);
            console.log(result.response);

            // Artificial pause for "thinking" feel
            await new Promise(r => setTimeout(r, 1500));
        } catch (e) {
            console.error('❌ Error:', e.message);
        }
    }

    console.log('\n--------------------------------------------------');
    console.log('✅ SESSION COMPLETE. Company profile deepened.');
    await daemon.shutdown();
}

buildCannabisCompany().catch(console.error);
