
require('dotenv').config({ path: require('path').join(__dirname, 'ai-fi/.env') });
const { getClientRegistry } = require('./ai-fi/services/clientRegistry.cjs');
const AdaptiveStrategyOptimizer = require('./ai-fi/engines/AdaptiveStrategyOptimizer.cjs');

async function verifyStrategicPlan() {
    console.log('🧪 VERIFYING STRATEGIC PLAN GENERATION');
    console.log('--------------------------------------');

    // 1. Load Client Context
    const registry = getClientRegistry();
    await registry.initialize();
    await registry.setActiveClient('example_a_cannabis');

    // Fix: Use the async method to get full context
    const clientContext = await registry.getClientContext('example_a_cannabis');
    if (!clientContext) {
        throw new Error('Failed to load Example A Cannabis context');
    }
    console.log(`✅ Loaded Client: ${clientContext.client.name} (${clientContext.client.industry})`);
    console.log(`   Budget: ${clientContext.client.budget}`);

    // 2. Generate Plan
    console.log('\n🤖 Invoking Adaptive Strategy Optimizer...');
    const start = Date.now();
    const result = await AdaptiveStrategyOptimizer.generateStrategicPlan(clientContext, { consciousnessLevel: 0.8 });
    const duration = Date.now() - start;

    console.log(`\n✅ Plan Generated in ${duration}ms`);
    console.log('--------------------------------------');

    // 3. Inspect Output
    if (result.error) {
        console.error('❌ Generation Error:', result.error);
        process.exit(1);
    }

    console.log('🏗️  STRUCTURAL OPTIMIZATION (Golden Ratio):');
    console.log(JSON.stringify(result.structure, null, 2));

    console.log('\n📜 STRATEGIC NARRATIVE (LLM Synthesis):');
    if (result.strategy.rawText) {
        console.log('⚠️  Raw Text Fallback:');
        console.log(result.strategy.rawText);
    } else {
        console.log(`Title: ${result.strategy.title}`);
        console.log(`Confidence: ${result.strategy.confidence}`);
        console.log('\nPillars:');
        result.strategy.pillars.forEach((p, i) => {
            console.log(`${i + 1}. ${p.name}`);
            console.log(`   Action: ${p.description}`);
            console.log(`   Allocation: ${p.budget_allocation}`);
        });
    }

    // 4. Assertions
    const validStructure = result.structure.total > 0 && result.structure.recommendedCreative > 0;
    const validNarrative = result.strategy.pillars && result.strategy.pillars.length > 0;

    if (validStructure && validNarrative) {
        console.log('\n✨ SUCCESS: Fully functional strategic generation verified.');
    } else {
        console.error('\n❌ FAILURE: Output is missing required components.');
        process.exit(1);
    }
}

verifyStrategicPlan().catch(console.error);
