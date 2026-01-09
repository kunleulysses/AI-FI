
const AIFiDaemon = require('./ai-fi/ai-fi-daemon.cjs');
const { getClientRegistry } = require('./ai-fi/services/clientRegistry.cjs');

async function simulateConversation() {
    console.log('🎭 SIMULATING 10-TURN CONVERSATION: CLIENT <-> AI-FI');
    console.log('----------------------------------------------------');

    // 1. Initialize System
    const daemon = new AIFiDaemon({ interactiveMode: true }); // Quiet-ish
    await daemon.initialize();

    // 2. Set Client Context
    await getClientRegistry().setActiveClient('example_a_cannabis');
    console.log('✅ Active Client: Example A Cannabis');

    // 3. Define the Script (Client Persona: CEO of Example A)
    const turns = [
        "Hello AI-Fi. We have a $1M budget for Q4. What's the most efficient way to scale our delivery logistics in LA?",
        "That sounds like a good start. Can we simulate the outcome of a hybrid fleet model?",
        "Okay, proceed with the simulation. What are the projected savings?",
        "How does this align with our sustainability goals?",
        "Finalize this plan."
    ];

    // 4. Run the Loop
    for (let i = 0; i < turns.length; i++) {
        const clientInput = turns[i];

        console.log(`\n👤 CLIENT [Turn ${i + 1}]: "${clientInput}"`);

        try {
            const start = Date.now();
            const result = await daemon.processCommand(clientInput);
            const duration = Date.now() - start;

            console.log(`\n🧠 AI-FI [${duration}ms]:`);
            console.log(result.response);

            if (result.consciousnessState) {
                console.log(`   [State: Clarity ${result.consciousnessState.clarity}, Coherence ${result.consciousnessState.coherence}]`);
            }
        } catch (e) {
            console.error('❌ Error processing turn:', e.message);
        }

        // Brief pause for realism
        await new Promise(r => setTimeout(r, 1000));
    }

    console.log('\n----------------------------------------------------');
    console.log('✅ SIMULATION COMPLETE');
    await daemon.shutdown();
}

simulateConversation().catch(console.error);
