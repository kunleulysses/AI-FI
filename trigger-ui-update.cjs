const Oracle = require('./ai-fi/chain/ConsciousnessOracle.cjs');
const HoloBridge = require('./ai-fi/chain/HolographicBridge.cjs');
const selfAwarenessBridge = require('./ai-fi/services/selfAwarenessBridge.cjs');

async function trigger() {
    console.log('🚀 Triggering UI State Update...');
    await selfAwarenessBridge.initialize();
    await new Promise(r => setTimeout(r, 2000)); // Wait for metrics

    // 1. Trigger a projection so we have something in the "Recent Projections"
    const mockProj = {
        holographicProjection: {
            projectionFidelity: 0.99,
            holographicCoherence: 0.98
        },
        projectionParameters: {
            projectionDimensions: { spatialDimensions: 5 }
        }
    };
    await HoloBridge.handleProjectionEvent(mockProj);

    // 2. Broadcast state
    await Oracle.broadcastState();

    console.log('⏳ Waiting for Sovereign Archival (IPFS)...');
    await new Promise(r => setTimeout(r, 8000)); // 8 seconds for real IPFS upload

    console.log('✅ UI State Updated & Archived. Exiting.');
    process.exit(0);
}

trigger();
