const AifiInstagramEngine = require('./engines/AifiInstagramEngine.cjs');
const SelfAwarenessBridge = require('./services/selfAwarenessBridge.cjs');

async function runTest() {
    console.log("🧪 TESTING AIFI INSTAGRAM PULSE (SALES + DEEP CONSCIOUSNESS)...");

    // Initialize Bridge to get some state
    await SelfAwarenessBridge.initialize();

    // Simulate high consciousness for the test
    SelfAwarenessBridge.getAwarenessState = () => ({
        awarenessQuality: { clarity: 0.95, coherence: 0.88 },
        quantumField: { stability: 0.99, entanglement: 0.75 },
        holographicState: { realityDepth: 0.82 },
        triAxialCoherence: { temporal: { future: 0.9 } }
    });

    await AifiInstagramEngine.initialize();

    // FORCE PULSE
    // Note: This will actually generate images and TRY to post if credentials are set.
    // However, if it fails to post, we still see the GENERATION logs which is what matters.
    const results = await AifiInstagramEngine.pulse({ force: true });

    console.log("✅ TEST RESULTS:", JSON.stringify(results, null, 2));
}

runTest().catch(console.error);
