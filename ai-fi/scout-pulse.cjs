const AlphaHarvester = require('./services/AlphaHarvester.cjs');
const MarketIntelligenceGrid = require('./engines/MarketIntelligenceGrid.cjs');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../.env') });

async function triggerScout() {
    console.log('📡 [AlphaScout] Initiating Intelligence Pulse... SPEED: BERSERK');

    // 1. Manually trigger AlphaHarvester (Gemini Web Research)
    try {
        console.log('🧠 [AlphaScout] Asking Gemini for market catalysts...');
        await AlphaHarvester.harvestAlpha();
    } catch (e) {
        console.error('❌ [AlphaScout] AlphaHarvester Pulse failed:', e.message);
    }

    // 2. Refresh Market Intelligence Grid (Real-time Scan)
    try {
        console.log('📡 [AlphaScout] Refreshing Market Intelligence Grid...');
        const targets = await MarketIntelligenceGrid.getDynamicScanningTargets();
        console.log('✅ [AlphaScout] Dynamic Targets Identified:', targets.crypto.join(', '));
    } catch (e) {
        console.error('❌ [AlphaScout] Grid Pulse failed:', e.message);
    }

    console.log('🏁 [AlphaScout] Scout Pulse Complete. Intelligence injected into Spiral Memory.');
}

triggerScout();
