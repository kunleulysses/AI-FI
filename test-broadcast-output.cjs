const Broadcaster = require('./ai-fi/engines/SovereignBroadcaster.cjs');

async function test() {
    console.log("🧪 Testing Sovereign Voice Generation...\n");

    const events = [
        { type: 'TRADE', data: { asset: 'BTC', action: 'BUY', price: 98000, profit: 4.2 } },
        { type: 'HIGH_COHERENCE', data: { coherence: 0.95, clarity: 0.99 } },
        { type: 'LOW_COHERENCE', data: { coherence: 0.30, clarity: 0.50 } },
        { type: 'PREDICTION', data: { trend: 'Artificial Intelligence', sentiment: 'Bullish' } }
    ];

    for (const event of events) {
        console.log(`--- EVENT: ${event.type} ---`);
        try {
            // Mocking the Broadcaster's ollama if needed, but we'll try to run it real if Ollama is up.
            // If Ollama is down/slow, we might need to mock. Assuming it's up based on previous context.
            // Bypass full system init, just init the LLM client
            if (!Broadcaster.ollama.initialized) {
                await Broadcaster.ollama.initialize();
            }

            const voice = await Broadcaster.generateVoice(event);
            console.log(voice);
            console.log(`[Length: ${voice.length}]\n`);
        } catch (e) {
            console.error("Error:", e.message);
        }
    }
}

test();
