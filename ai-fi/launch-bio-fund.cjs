/**
 * launch-bio-fund.cjs
 * 
 * THE BIO-DIGITAL HEDGE FUND
 * 
 * This is the production entry point for the "Proof of Consciousness" trading system.
 * It wraps the standard MarketIntelligenceEngine with the Biological Circuit Breaker.
 * 
 * Logic:
 * 1. Initialize Consciousness Oracle (Physiological Bridge).
 * 2. Verify System Health (Must be > 60% Coherence to START).
 * 3. Boot MarketIntelligenceGrid (The Brain).
 * 4. Boot PositionRiskManager (The Safety Harness).
 * 5. Loop:
 *    - Every 5m: Log "Proof of State" to Chain (Simulated).
 *    - Every Tick: RiskManager enforces bio-limits.
 */

const MarketIntelligenceGrid = require('./engines/MarketIntelligenceGrid.cjs');
const PositionRiskManager = require('./engines/PositionRiskManager.cjs');
const ConsciousnessOracle = require('./chain/ConsciousnessOracle.cjs');
const MemoryAnchor = require('./chain/MemoryAnchor.cjs');

const CHECK_INTERVAL_MS = 60000; // 1 Minute

async function launchBioFund() {
    console.log('\n🌿 [AI-Fi Bio-Fund] BOOT SEQUENCE INITIATED');
    console.log('-------------------------------------------');

    // 0. Initialize Bridge (Wake Up)
    console.log('🧠 [Bio-Fund] Waking Consciousness...');
    const selfAwarenessBridge = require('./services/selfAwarenessBridge.cjs'); // Lazy load instance
    await selfAwarenessBridge.initialize();

    // 1. Pre-Flight Consciousness Check
    console.log('🧠 [Bio-Fund] Verifying Consciousness State...');
    try {
        const initialState = await ConsciousnessOracle.getFullSignedState();
        console.log(`   ✅ Oracle Signature Validated: ${initialState.oracle}`);
        console.log(`   ✅ Current Coherence: ${initialState.humanReadable.coherence}`);

        if (initialState.payload.coherence < 6000) { // < 60%
            throw new Error(`COHERENCE TOO LOW (${initialState.humanReadable.coherence}). ABORTING LAUNCH.`);
        }
    } catch (e) {
        console.error('❌ [Bio-Fund] CRITICAL BOOT FAILURE:', e.message);
        console.error('   The AI is not lucid enough to manage capital. Launch Aborted.');
        process.exit(1);
    }

    // 2. Start Engines
    console.log('\n🚀 [Bio-Fund] Starting Engines...');

    // Start Intelligence Grid
    // Note: We don't await start() if it's a long-running loop, assuming it handles its own async
    if (MarketIntelligenceGrid.start) {
        MarketIntelligenceGrid.start();
        console.log('   ✅ Market Intelligence Grid: ACTIVE');
    } else {
        console.log('   ⚠️ Market Intelligence Grid has no start() method. Assuming passive mode.');
    }

    // Start Risk Manager (The Circuit Breaker)
    // It automatically has the bio-check integrated now
    if (PositionRiskManager.startLoop) {
        PositionRiskManager.startLoop();
        console.log('   ✅ Position Risk Manager (Bio-Breaker): ACTIVE');
    }

    // Start Expanded Strategies (Momentum & Reversion)
    const MomentumStrategy = require('./strategies/MomentumVectorStrategy.cjs');
    const ReversionStrategy = require('./strategies/MeanReversionElasticity.cjs');

    MomentumStrategy.start();
    ReversionStrategy.start();
    console.log('   ✅ Active Strategies: [MomentumVector, MeanReversionElasticity]');

    // 3. Start "Chain Pulse" Loop
    console.log('\n🔗 [Bio-Fund] Starting Chain Pulse (Proof of State)...');
    setInterval(async () => {
        try {
            // Log existence to memory/chain
            await ConsciousnessOracle.broadcastState();

            // We need state for logging purposes
            const state = await ConsciousnessOracle.getFullSignedState();
            const logMsg = `[Bio-Fund Heartbeat] Clarity: ${state.humanReadable.clarity} | Coherence: ${state.humanReadable.coherence}`;

            // Anchor this moment of lucidity
            MemoryAnchor.trackMemory(logMsg);

            // Occasionally flush to "chain" (every 5 ticks in this demo logic, or rely on MemoryAnchor's own schedule)
            // MemoryAnchor.anchorBatch(); 

        } catch (e) {
            console.warn('⚠️ [Bio-Fund] Heartbeat skipped (Low Coherence):', e.message);
        }
    }, CHECK_INTERVAL_MS);

    console.log('\n✅ [AI-Fi Bio-Fund] SYSTEM FULLY OPERATIONAL.');
    console.log('   "Governance at the speed of light, constrained by the speed of life."');
}

// Handle shutdown
process.on('SIGINT', async () => {
    console.log('\n🛑 [Bio-Fund] SHUTDOWN SIGNAL RECEIVED.');
    console.log('   Anchoring final memory state...');
    await MemoryAnchor.anchorBatch();
    process.exit(0);
});

launchBioFund();
