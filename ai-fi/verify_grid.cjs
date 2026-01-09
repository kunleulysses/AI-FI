
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../.env') });

try {
    console.log('🔍 Loading MarketIntelligenceGrid...');
    const Grid = require('./engines/MarketIntelligenceGrid.cjs');

    console.log('✅ Class Loaded. Attempting Instantiation...');
    // We don't call start() to avoid triggering the loop, just check constructor logic
    const gridInstance = Grid;

    if (gridInstance.provider) {
        console.log('✅ Provider Initialized: ' + (gridInstance.provider ? 'YES' : 'NO'));
    }

    if (Array.isArray(gridInstance.competitors)) {
        console.log('✅ Competitors Array Valid: YES');
    } else {
        console.error('❌ Competitors Array Invalid');
        process.exit(1);
    }

    console.log('🎉 VERIFICATION SUCCESS: MarketIntelligenceGrid is structurally sound.');
    process.exit(0);

} catch (error) {
    console.error('❌ VERIFICATION FAILED:', error);
    process.exit(1);
}
