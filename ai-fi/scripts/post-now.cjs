/**
 * post-now.cjs
 * 
 * Manually trigger a forced Instagram pulse.
 */
const AifiInstagramEngine = require('../engines/AifiInstagramEngine.cjs');

async function trigger() {
    console.log('🚀 [PostNow] Manually triggering Instagram pulse...');
    try {
        await AifiInstagramEngine.initialize();
        const results = await AifiInstagramEngine.pulse({ force: true });
        console.log('✅ Pulse completed:', JSON.stringify(results, null, 2));
        process.exit(0);
    } catch (e) {
        console.error('❌ Pulse failed:', e.message);
        process.exit(1);
    }
}

trigger();
