const StateDumper = require('./ai-fi/utils/StateDumper.cjs');

console.log('Testing StateDumper...');
StateDumper.update('consciousness', {
    clarity: 99,
    coherence: 88,
    lastUpdate: new Date().toISOString()
});
StateDumper.forceWrite();
console.log('Force write called.');
