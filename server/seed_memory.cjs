const facade = require('./consciousness/core/SpiralMemoryFacade.cjs');
async function seed() {
    console.log('🌱 Seeding Spiral Memory...');
    try {
        await facade.storeMemory('seed_mstr_001', { 
            content: 'MSTR demonstrating harmonic divergence pattern in Q4', 
            symbol: 'MSTR',
            sentiment: 0.8 
        }, { type: 'financial', depth: 'deep' });
        console.log('✅ Seeded MSTR');
    } catch (e) { console.error('❌ Failed MSTR:', e.message); }
    setTimeout(() => process.exit(0), 1000);
}
seed();
