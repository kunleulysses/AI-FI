const AestheticSovereigntyEngine = require('../engines/AestheticSovereigntyEngine.cjs');

async function testEvolution() {
    console.log('🧪 Testing Aesthetic Sovereignty Evolution...');
    try {
        await AestheticSovereigntyEngine.runEvolutionCycle();
        console.log('🧪 Test Complete.');
    } catch (e) {
        console.error('🧪 Test Failed:', e);
    }
}

testEvolution();
