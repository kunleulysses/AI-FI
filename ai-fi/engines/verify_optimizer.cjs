const optimizer = require('/opt/featherweight/FlappyJournal/ai-fi/engines/UIUXOptimizer.cjs');

console.log('Initial Config:', optimizer.getConfig());

const mutated = optimizer.mutate('consciousness_shift');
console.log('Mutated Config:', mutated);

if (mutated.theme.fontFamily.includes('Courier')) {
    console.log('SUCCESS: Mutation applied correctly.');
} else {
    console.error('FAILURE: Mutation logic failed.');
    process.exit(1);
}
