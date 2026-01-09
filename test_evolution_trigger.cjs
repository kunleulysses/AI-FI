const EvolutionaryCodeMutator = require('./server/consciousness/evolution/EvolutionaryCodeMutator.cjs');
const mutator = new EvolutionaryCodeMutator();

(async () => {
    console.log('🧪 Testing Intelligent Mutation...');
    // Force low coherence to trigger mutation logic if it was gated (but I called mutate() directly)
    await mutator.mutate(); 
    console.log('✅ Mutation attempt finished.');
    console.log('Current Genotype:', mutator.genotype);
})();
