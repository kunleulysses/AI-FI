const harvester = require('./ai-fi/services/AlphaHarvester.cjs');

console.log('🚀 Manually triggering Alpha Harvester...');

// Use the internal method directly to run once
harvester.harvestAlpha().then(() => {
    console.log('✅ Manual harvest execution finished.');
    // We allow the process to hang slightly to ensure logs flush or DB connections close if needed
    setTimeout(() => process.exit(0), 1000);
}).catch(err => {
    console.error('❌ Error during manual harvest:', err);
    process.exit(1);
});
