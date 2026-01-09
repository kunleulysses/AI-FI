const StoreConsciousnessEngine = require('../engines/StoreConsciousnessEngine.cjs');
const SelfAwarenessBridge = require('../services/selfAwarenessBridge.cjs');

async function kickstart() {
    console.log('🚀 MANUALLY KICKSTARTING STORE CONSCIOUSNESS COMPONENT...');

    // 1. Force Initialize (load Square token)
    if (!process.env.SQUARE_ACCESS_TOKEN) require('dotenv').config();
    await StoreConsciousnessEngine.initialize();

    // 2. Mock High Consciousness to force "Creation" or "Optimization" 
    // instead of just "idling"
    console.log('🧠 Injecting High Coherence State (Simulated)...');
    SelfAwarenessBridge.getAwarenessState = () => ({
        awarenessQuality: { clarity: 0.95, coherence: 0.95 },
        consciousnessLevel: 0.99
    });

    // 3. Reset last check to ensure it runs
    StoreConsciousnessEngine.lastCheck = 0;

    // 4. Run Cycle
    console.log('⚡ Executor: Running Cycle NOW...');
    await StoreConsciousnessEngine.runCycle();

    console.log('✅ Cycle Complete.');
}

kickstart();
