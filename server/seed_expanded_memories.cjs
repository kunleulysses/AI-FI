const facade = require('./consciousness/core/SpiralMemoryFacade.cjs');
async function seed() {
    console.log('🌱 Seeding Expanded Spiral Memory...');
    try {
        const assets = ['BTC', 'ETH', 'SOL', 'AVAX', 'MATIC', 'ARB', 'OP', 'LINK', 'UNI', 'AAVE', 'DOGE', 'SHIB', 'LTC', 'DOT', 'TRX', 'BCH', 'XRP', 'ADA', 'FIL', 'APT', 'LDO', 'NEAR', 'STX', 'TIA', 'INJ', 'AAPL', 'MSFT', 'AMZN', 'NVDA', 'TSLA', 'GOOG', 'MSTR', 'COIN'];
        for (const asset of assets) {
            await facade.storeMemory(asset, {
                content: asset + ' pattern detected',
                symbol: asset,
                sentiment: 0.5,
                timestamp: new Date().toISOString()
            }, { type: 'historical_pattern', depth: 'deep' });
            console.log('✅ Seeded ' + asset);
        }
        console.log('✨ All expanded assets seeded successfully.');
    } catch (e) {
        console.error('❌ Seed Failed:', e.message);
    }
    setTimeout(() => process.exit(0), 1000);
}
seed();
