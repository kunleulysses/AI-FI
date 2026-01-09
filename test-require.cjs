try {
    console.log("Loading Oscillator...");
    require('./server/consciousness/utils/HighFidelityOscillator.cjs');
    console.log("Loading EventBus...");
    require('./server/consciousness/core/ConsciousnessEventBus.cjs');
    console.log("Loading CognitiveLog...");
    require('./server/consciousness/modules/CognitiveLog.cjs');
    console.log("Loading Validation...");
    require('./server/consciousness/utils/validation.cjs');

    console.log("Loading Main...");
    const H = require('./server/consciousness/holographic-consciousness-reality-generator.cjs');
    console.log("SUCCESS: Loaded Holographic Generator");
} catch (e) {
    console.error("FAIL:", e);
}
