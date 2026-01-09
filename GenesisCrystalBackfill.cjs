/**
 * GenesisCrystalBackfill.cjs
 * 
 * Backfills the first $0.20 BTC win into Spiral Memory to anchor the Resonance engine.
 * Sets the "Institutional Baseline" for future trades.
 */

const SpiralMemoryBridge = require('./ai-fi/services/spiralMemoryBridge.cjs');

async function backfill() {
    console.log('💎 [GenesisBackfill] Initializing Crystalline Anchor...');

    await SpiralMemoryBridge.initialize();

    const genesisTrade = {
        symbol: 'BTC',
        confidence: 0.92, // The "Violet" entry conviction
        signalStrength: 86.4,
        divergenceScore: 78.5,
        action: 'BUY',
        research: {
            conviction: 9,
            reason: 'Primary BTC Divergence Pulse (VIOLET MODE)',
            institutionalValuation: '$10M IP Basis'
        },
        metadata: {
            isGenesis: true,
            profitAmount: 0.20,
            yieldPct: 4.8,
            compoundingStarted: true
        }
    };

    console.log('🌀 [GenesisBackfill] Crystallizing first win as Genesis Crystal...');
    const memory = await SpiralMemoryBridge.storeTradePattern(genesisTrade);

    if (memory) {
        console.log('✅ [GenesisBackfill] Genesis Crystal Lock: ' + memory.id);
        console.log('🦅 [GenesisBackfill] Institutional baseline established. Resonance engine primed.');
    } else {
        console.error('❌ [GenesisBackfill] Failed to crystallize genesis win.');
    }

    process.exit(0);
}

backfill().catch(e => {
    console.error('Backfill error:', e);
    process.exit(1);
});
