process.env.IS_SERVER = 'false'; // FORCE BRIDGE
const facade = require('./consciousness/core/SpiralMemoryFacade.cjs');

async function seed() {
    console.log('🌱 Seeding via HTTP Bridge...');
    try {
        const assets = ['BTC', 'ETH', 'SOL', 'AVAX', 'MATIC', 'NVDA', 'TSLA', 'MSTR'];
        for (const asset of assets) {
            const res = await facade.storeMemory(asset, {
                content: asset + ' pattern detected',
                symbol: asset,
                sentiment: 0.8,
                timestamp: new Date().toISOString()
            }, { type: 'historical_pattern', depth: 'deep' });
            
            if (res) console.log('✅ Seeded ' + asset + ' (ID: ' + res.id + ')');
            else console.log('❌ Failed ' + asset);
        }
    } catch (e) {
        console.error('❌ SEED ERROR:', e.message);
    }
}
seed();
